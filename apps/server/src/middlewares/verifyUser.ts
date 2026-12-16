import type { NextFunction, Response } from "express";
import type { IRequest } from "@/types/request.js";
import { UnauthorizedError } from "@/utils/AppError.js";
import AuthService from "@/modules/auth/service.js";
import crypto from "node:crypto";

const VerifyUser = async (req: IRequest, res: Response, next: NextFunction) => {
    const sessionToken = req.cookies["__Host-nn_session"] as string | undefined;
    const isAuthMeRequest =
        req.method === "GET" &&
        req.originalUrl.split("?")[0] === "/api/v1/auth/me";

    // 1. If no token is provided, throw error
    if (
        !sessionToken ||
        typeof sessionToken !== "string" ||
        !sessionToken.includes(".")
    )
        throw new UnauthorizedError(
            "Session expired.",
            "No valid session token was found in the request.",
        );
    const parts = sessionToken.split(".");

    if (parts.length !== 2) throw new UnauthorizedError("Session expired.");

    const [sessionID, token] = parts;

    const uuidRegex =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const hexRegex = /^[0-9a-fA-F]+$/;

    // 2. If the sessionID or token is invalid, throw error
    if (
        !uuidRegex.test(sessionID) ||
        !hexRegex.test(token) ||
        token.length !== 128
    )
        throw new UnauthorizedError(
            "Session expired.",
            "The session is invalid.",
        );

    // 3. Find the session in DB
    const session = await AuthService.FindSession(sessionID);

    // 4. If no session is found, return error
    if (!session)
        throw new UnauthorizedError(
            "Session expired.",
            "No valid session was found in the database.",
        );

    // 5. Compare the token hash
    const tokenHash = AuthService.HashToken(token);
    if (tokenHash !== session.token)
        throw new UnauthorizedError(
            "Session expired.",
            "The provided token does not match the stored token hash.",
        );

    // 6. Check if the session is expired
    const DAY = 24 * 60 * 60 * 1000;

    const now = Date.now();
    const createdAt = new Date(session.createdAt).getTime();
    const lastRotatedAt = new Date(session.updatedAt).getTime();
    if (
        session.isPermanent &&
        (now >= createdAt + 30 * DAY || now >= lastRotatedAt + 7 * DAY)
    )
        throw new UnauthorizedError("Session expired.");
    else if (!session.isPermanent && now >= createdAt + DAY)
        throw new UnauthorizedError("Session expired.");

    // 7. Find user associated with the session
    const user = await AuthService.FindUser({ id: session.userID });
    if (!user)
        throw new UnauthorizedError(
            "Your account no longer exists.",
            "The user associated with the session does not exist.",
        );

    // 8. Rotate if eligible, except on the initial /auth/me request
    if (!isAuthMeRequest && session.isPermanent && now >= lastRotatedAt + DAY) {
        // 8.1 Update the session
        const newToken = crypto.randomBytes(64).toString("hex");
        const newTokenHash = AuthService.HashToken(newToken);
        await AuthService.UpdateSession({
            userID: user!.id,
            sessionID: sessionID,
            token: newTokenHash,
        });
        const newSessionToken = `${session.id}.${newToken}`;

        // 8.2. Set the newToken in the cookie
        res.cookie("__Host-nn_session", newSessionToken, {
            httpOnly: true,
            secure: true,
            sameSite: "lax",
            path: "/",
            maxAge: 30 * 24 * 60 * 60 * 1000,
        });
    }

    // 9. Append user to the request object
    req.user = user;
    req.sessionID = sessionID;

    // 10. Go forward
    next();
};

export default VerifyUser;
