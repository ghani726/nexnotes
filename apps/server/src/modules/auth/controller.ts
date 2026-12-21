import type { Request, Response } from "express";
import type { IRequest } from "@/types/request.js";
import { runTransaction } from "@/config/db.js";
import {
    BadRequestError,
    ServerError,
    UnauthorizedError,
    UnprocessableEntityError,
} from "@/utils/AppError.js";
import AuthService from "@/modules/auth/service.js";
import AuthUtils from "@/modules/auth/utils.js";
import crypto from "node:crypto";
import { verifyGoogleCode } from "@/config/google.js";

interface IBody {
    fullName: string;
    email: string;
    userName: string;
    password: string;
    remember?: boolean;
}

const Register = async (req: Request, res: Response) => {
    const { fullName, email, userName, password } = req.body as IBody;

    // 1. Validate the email using external API
    const isDisposable = await AuthUtils.emailCheck(email);
    if (isDisposable)
        throw new UnprocessableEntityError(
            "Disposable email addresses are not allowed.",
        );

    // 2. Check if any user exists in DB with given "userName" or "email", if found, it would automatically return error in response
    await AuthService.userCheck({ userName, email });

    // 3. Hash the password
    const hashedPassword = await AuthService.HashPassword(password);

    // 4. Create a new user
    const user = await AuthService.CreateUser({
        fullName: fullName,
        email: email,
        userName: userName,
        password: hashedPassword,
        avatarSource: "AUTO",
    });

    // 5. Send email verification email
    await AuthUtils.sendEmailVerificationEmail(user);

    // 6. Send response
    return res.status(201).json({
        success: true,
        message: "Account created successfully.",
    });
};

const Login = async (req: IRequest, res: Response) => {
    const { email, userName, password, remember } = req.body as IBody;

    // 1. Validate the email using external API
    const isDisposable = await AuthUtils.emailCheck(email);
    if (isDisposable)
        throw new UnprocessableEntityError(
            "Disposable email addresses are not allowed.",
        );

    // 2. Check if any user exists in DB with given "userName" or "email", if found, it would automatically return error in response
    const user = await AuthService.userCheck({
        userName,
        email,
        isLogin: true,
    });

    // 3. Check if password is correct
    const isPasswordCorrect = await AuthService.ComparePasswordHash(
        password,
        user?.password ?? "",
    );

    // 4. If password is not correct, return error
    if (!isPasswordCorrect)
        throw new UnauthorizedError(
            "Invalid details. Please provide correct ones.",
        );

    // 5. If email is not verified, run this block
    if (!user?.emailVerified) {
        // 5.1 Delete any existing email verification challenges for the user
        await AuthService.DeleteAuthChallenges(user!.id, "EMAIL_VERIFICATION");

        // 5.2 Send a new email verification email
        await AuthUtils.sendEmailVerificationEmail(user!);

        // 5.3 Return error to the user
        throw new UnauthorizedError(
            "Your email is not verified. Please check your inbox for the verification email link to verify your email.",
            "EMAIL_NOT_VERIFIED",
        );
    }

    // 6. Create a new session for the user
    const token = crypto.randomBytes(64).toString("hex");
    const tokenHash = AuthService.HashToken(token);
    const session = await AuthService.CreateSession({
        userID: user!.id,
        token: tokenHash,
        isPermanent: remember ?? false,
        deviceInfo: req.deviceInfo,
    });
    const sessionToken = `${session.id}.${token}`;

    // 7. Delete all the auth challenges of PASSWORD_RESET
    await AuthService.DeleteAuthChallenges(user.id, "PASSWORD_RESET");

    // 8. Set the token in the cookie
    res.cookie("__Host-nn_session", sessionToken, {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
        ...(remember && { maxAge: 30 * 24 * 60 * 60 * 1000 }),
    });

    // 9. Send response
    return res.status(200).json({
        success: true,
        message: "Signed in successfully.",
    });
};

const Logout = async (req: IRequest, res: Response) => {
    const { type, sessionID } = req.body as {
        type: "all" | "specific" | "current";
        sessionID?: string;
    };

    // 1. If type is 'all' delete all sessions.
    if (type === "all") await AuthService.DeleteSessions(req.user.id!);
    // 2. If type is 'specific', delete the session
    else if (type === "specific")
        await AuthService.DeleteSession(req.user.id!, sessionID!);
    // 3. If type is current, delete the session + remove the cookie
    else {
        // 3.1 Delete the session
        await AuthService.DeleteSession(req.user.id!, req.sessionID);

        // 3.2 Clear the cookie
        res.clearCookie("__Host-nn_session", {
            httpOnly: true,
            secure: true,
            sameSite: "lax",
            path: "/",
        });
    }

    // 4. Send response
    return res.status(200).json({
        success: true,
        message: `Signed out successfully${type === "all" ? " from all devices" : ""}.`,
    });
};

const Auth_Me = (req: IRequest, res: Response) => {
    // 1. Get User from middleware
    const user = req.user;

    // 2. Send response
    res.setHeader("Cache-Control", "private, no-store"); // Prevent caching of sensitive user data
    return res.status(200).json({
        success: true,
        message: "Authenticated successfully.",
        data: {
            user: {
                fullName: user.fullName,
                email: user.email,
                userName: user.userName,
                avatarUrl: user.avatarUrl,
                avatarSource: user.avatarSource,
            },
        },
    });
};

const ForgotPassword = async (req: Request, res: Response) => {
    const { email } = req.body as { email: string };

    // 1. Validate the email using external API
    const isDisposable = await AuthUtils.emailCheck(email);
    if (isDisposable)
        throw new UnprocessableEntityError(
            "Disposable email addresses are not allowed.",
        );

    // 2. Find the user
    const user = await AuthService.FindUser({ email });

    // 3. If user was found, then send the password reset email
    if (user) {
        // 3.1 Find existing password challenges for the user
        const oldChallenges = await AuthService.FindAuthChallenges(
            user!.id,
            "PASSWORD_RESET",
        );

        // 3.2 If existing challenges were found, then check if any of them is still valid(not expired yet)
        let activeChallengeExists = false;
        if (oldChallenges) {
            const now = new Date().getTime();
            for (let i = 0; i < oldChallenges.length; i++) {
                const createdAt = new Date(oldChallenges[i].createdAt);
                // If challenge exists then mark the boolean true and exit the loop
                if (createdAt.getTime() + 15 * 60 * 1000 > now) {
                    activeChallengeExists = true;
                    break;
                }
            }
        }

        // 3.3 If no active challenge exists, send a new password reset link to user's email
        if (!activeChallengeExists)
            await AuthUtils.sendPasswordResetEmail(user!);
    }

    return res.status(200).json({
        success: true,
        message:
            "If an account exists with this email address, a password reset link will be sent shortly.",
    });
};

const VerifyEmail = async (req: Request, res: Response) => {
    const { token } = req.body as { token: string };

    // 1. Validate the token format
    const TOKEN_REGEX = /^[A-Za-z0-9_-]{86}$/;
    if (!TOKEN_REGEX.test(token))
        throw new UnauthorizedError("Invalid verification token.");

    // 2. Hash the token
    const tokenHash = AuthService.HashToken(token);

    // 3. Find the challenge with the tokenHash
    const authChallenge = await AuthService.FindAuthChallenge(tokenHash);

    // 4. If no challenge is found, return error
    if (!authChallenge)
        throw new UnauthorizedError(
            "Invalid or expired link. Please request a new one by logging in.",
            "The provided token does not match any existing auth challenge.",
        );

    // 5. If the challenge is found, check if it is expired (older than 24 hours)
    const challengeCreatedAt = new Date(authChallenge.createdAt);
    const now = new Date();
    const diffInHours =
        (now.getTime() - challengeCreatedAt.getTime()) / 1000 / 60 / 60;

    // 6. If the challenge is expired, return error
    if (diffInHours > 24) {
        // 6.1 Delete the challenge
        await AuthService.DeleteAuthChallenge(
            authChallenge.userID,
            authChallenge.id,
        );

        // 6.2 Throw error
        throw new UnauthorizedError(
            "Link has been expired. Please request a new one by logging in.",
            "The provided token has expired.",
        );
    }

    // 7. Find the user associated with the challenge
    const user = await AuthService.FindUser({ id: authChallenge.userID });

    // 8. If no user found, throw error
    if (!user)
        throw new UnauthorizedError(
            "Invalid or expired link. Please request a new one by logging in.",
            "The user associated with the provided token does not exist.",
        );

    await runTransaction(async (tx) => {
        // 9. Update the user's emailVerified field to the current date
        await AuthService.UpdateUser(
            user.id,
            {
                emailVerified: new Date(),
            },
            tx,
        );

        // 10. Delete the auth challenge
        await AuthService.DeleteAuthChallenge(user.id, authChallenge.id, tx);
    });

    // 11. Send response
    return res.status(201).json({
        success: true,
        message: "Email verified successfully.",
    });
};

const ResetPassword = async (req: Request, res: Response) => {
    const { token } = req.query;

    // 1. Hash the token
    const tokenHash = AuthService.HashToken(String(token));

    // 2. Find the challenge with the tokenHash
    const authChallenge = await AuthService.FindAuthChallenge(tokenHash);

    // 3. If no challenge is found, return error
    if (!authChallenge)
        throw new UnauthorizedError(
            "Invalid or expired link. Please request a new one.",
            "The provided token does not match any existing auth challenge.",
        );

    // 4. If the challenge is found, check if it is expired (older than 15 minutes)
    const challengeCreatedAt = new Date(authChallenge.createdAt);
    const now = new Date();
    const diffInMinutes =
        (now.getTime() - challengeCreatedAt.getTime()) / 1000 / 60;

    // 5. If the challenge is expired, return error
    if (diffInMinutes > 15)
        throw new UnauthorizedError(
            "Link has been expired. Please request a new one.",
            "The provided token has expired.",
        );

    // 6. Find the user associated with the challenge
    const user = await AuthService.FindUser({ id: authChallenge.userID });

    // 7. If user is not found, throw error
    if (!user)
        throw new UnauthorizedError(
            "Invalid or expired link. Please request a new one.",
            "The user associated with the provided token does not exist.",
        );

    // 8. If req is GET, return here
    if (req.method === "GET")
        return res.status(200).json({
            success: true,
            message: "Password reset link is valid.",
        });

    // 9. Hash the password
    const { password } = req.body as { password: string };
    const passwordHash = await AuthService.HashPassword(password);

    await runTransaction(async (tx) => {
        // 10. Update the user's password
        await AuthService.UpdateUser(
            user.id,
            {
                password: passwordHash,
            },
            tx,
        );

        // 11. Delete all the auth challenges of PASSWORD_RESET
        await AuthService.DeleteAuthChallenges(user.id, "PASSWORD_RESET", tx);

        // 12. Delete all sessions
        await AuthService.DeleteSessions(user.id);

        // 13. If user's email address is not verified yet, then set it to current date as it has already proved owner ship of email.
        if (!user.emailVerified)
            await AuthService.UpdateUser(user.id, {
                emailVerified: new Date(),
            });
    });

    // 14. Send response
    return res.status(201).json({
        success: true,
        message: "Password reset successful.",
    });
};

const Google = async (req: IRequest, res: Response) => {
    const { code } = req.body as { code: string };

    // 1. If no code was provided, throw error
    if (typeof code !== "string" || !code)
        throw new BadRequestError("Invalid Google authorization code.");

    // 2. Verify request came through our expected popup flow.
    if (req.get("X-Requested-With") !== "XmlHttpRequest") {
        throw new BadRequestError("Invalid Google authentication request.");
    }

    // 3. Get the user's data from Google
    const result = await verifyGoogleCode(code);

    // 4. Find userAccount in our db with googleID
    const userAccount = await AuthService.FindUserAccount(
        result.googleId,
        "GOOGLE",
    );

    // 5. Store userID
    let userID = userAccount?.userID ?? "";

    // 6. If no userAccount was found, run this block
    if (!userAccount) {
        // 6.1 Find the user by email from result
        const user = await AuthService.FindUser({ email: result.email });

        // 6.2. If user account was found, then run this block
        if (user) {
            // 6.2.1 If our user's email is verified and result's email is a gmail, link the google account to user and update the user's avatarUrl if possible
            userID = user.id;
            if (user.emailVerified && result.isGmail) {
                // 6.2.1.1 Create the user account
                await AuthService.CreateUserAccount({
                    userID: userID,
                    providerAccountId: result.googleId,
                    provider: "GOOGLE",
                });

                // 6.2.1.2 If user's avatarSource is 'AUTO', then set new avatarUrl.
                if (user.avatarSource === "AUTO")
                    await AuthService.UpdateUser(user.id, {
                        avatarUrl: result.picture ?? "",
                        avatarSource: "PROVIDER",
                    });
            }

            // 6.2.2 Else throw error
            else
                throw new UnprocessableEntityError(
                    "You already have an account with this email. Sign in with your existing method to link Google.",
                );
        }

        // 6.3. If no user was found, just create one
        else {
            await runTransaction(async (tx) => {
                // 6.3.1 Create a new user
                const newUser = await AuthService.CreateUser(
                    {
                        fullName: result.name ?? "",
                        email: result.email,
                        emailVerified: new Date(),
                        avatarUrl: result.picture ?? "",
                        avatarSource: "PROVIDER",
                    },
                    tx,
                );

                // 6.3.2 Set its userId
                userID = newUser.id;

                // 6.3.3 Link his google account
                await AuthService.CreateUserAccount(
                    {
                        userID: userID,
                        providerAccountId: result.googleId,
                        provider: "GOOGLE",
                    },
                    tx,
                );
            });
        }
    }

    // 7. If the userAccount was found, then update its email and avatar url, if possible
    else {
        // 7.1 Find the user by the 'userAccount's userID.
        const user = await AuthService.FindUser({ id: userAccount.userID });

        // 7.2 If no user was found, throw error
        if (!user)
            throw new ServerError(
                "Something went wrong while signing you in. Please try again later.",
            );

        // 7.3 If the current email does not match user's email, run this block
        if (result.email !== user?.email) {
            // 7.3.1 Find the user with the new email
            const otherUser = await AuthService.FindUser({
                email: result.email,
            });

            // 7.3.2 If no user was found with result's email, then update the user's email with result's email
            if (!otherUser)
                await AuthService.UpdateUser(user.id, {
                    email: result.email,
                });
        }

        // 7.4 If user's avatar source is 'PROVIDER', then run this block.
        if (user.avatarSource === "PROVIDER") {
            // 7.4.1 Find all user's userAccounts
            const userAccounts = await AuthService.FindUserAccounts(user.id);

            // 7.4.2 Store the oldest(smallest as number) date and its id, initialize as current's created date and its id.
            let oldestDate = new Date(userAccount.createdAt).getTime();
            let oldestID = userAccount.id;

            // 7.4.3 Loop over the userAccounts to find the oldest one
            userAccounts.forEach((e) => {
                // 7.4.3.1 Get the date of the current userAccount(e)
                const currentDate = new Date(e.createdAt).getTime();

                // 7.4.3.2 If the 'currentDate' is less than 'oldestDate', then update it
                if (currentDate < oldestDate) {
                    oldestDate = currentDate;
                    oldestID = e.id;
                }
            });

            // 7.4.4 Find the oldest account
            const oldestAccount =
                userAccounts.find((e) => e.id === oldestID) ?? userAccount;

            // 7.4.5 If oldestAccount's provider is Google, then update the user's avatarUrl with new one
            if (oldestAccount.provider === "GOOGLE" && result.picture)
                await AuthService.UpdateUser(user.id, {
                    avatarUrl: result.picture,
                });
        }

        // 7.5 If user's avatarSource is 'AUTO', then set new avatarUrl
        else if (user.avatarSource === "AUTO")
            await AuthService.UpdateUser(user.id, {
                avatarUrl: result.picture ?? "",
                avatarSource: "PROVIDER",
            });
    }

    // 8. Create a new session for the user
    const token = crypto.randomBytes(64).toString("hex");
    const tokenHash = AuthService.HashToken(token);
    const session = await AuthService.CreateSession({
        userID: userID,
        token: tokenHash,
        isPermanent: true,
        deviceInfo: req.deviceInfo,
    });
    const sessionToken = `${session.id}.${token}`;

    // 9. Set the token in the cookie
    res.cookie("__Host-nn_session", sessionToken, {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
        maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    // 10. Send response
    return res.status(200).json({
        success: true,
        message: "Signed in successfully.",
    });
};

const AuthController = {
    Register,
    Login,
    Logout,
    VerifyEmail,
    ForgotPassword,
    ResetPassword,
    Auth_Me,
    Google,
};

export default AuthController;
