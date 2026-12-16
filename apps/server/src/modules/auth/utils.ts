import { sendEmail } from "@/config/resend.js";
import AuthService from "@/modules/auth/service.js";
import { IUser } from "@packages/types/auth.js";
import crypto from "node:crypto";

const escapeHtml = (value: string) =>
    value.replace(
        /[&<>"']/g,
        (char) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            })[char]!,
    );

const emailCheck = async (email: string) => {
    try {
        const response = await fetch(
            "https://api.ffraud.com/public/email/check",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email }),
            },
        );
        const { is_disposable } = await response.json();
        return is_disposable;
    } catch (error) {
        return false;
    }
};

const sendEmailVerificationEmail = async (user: IUser) => {
    // 1. Generate a new email verification token
    const token = crypto.randomBytes(64).toString("base64url");

    // 2. Hash the token
    const tokenHash = AuthService.HashToken(token);

    // 3. Save the token hash in the database
    await AuthService.CreateAuthChallenge({
        userID: user.id!,
        tokenHash: tokenHash,
        purpose: "EMAIL_VERIFICATION",
    });

    // 4. Email content and link
    const verificationLink = `${process.env.FRONTEND_URL}/auth/verify-email?token=${token}`;
    const safeFullName = escapeHtml(user.fullName ?? "User");
    const emailContent = `<!doctype html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="x-apple-disable-message-reformatting" />
        <title>Verify your NexNotes email</title>
    </head>

    <body
        style="
            margin: 0;
            padding: 0;
            background-color: #f2f0ff;
            font-family: Arial, Helvetica, sans-serif;
        "
    >
        <!-- Pre-header -->
        <div
            style="
                display: none;
                font-size: 1px;
                color: #f2f0ff;
                line-height: 1px;
                max-height: 0;
                max-width: 0;
                opacity: 0;
                overflow: hidden;
            "
        >
            Verify your email address to get started with NexNotes.
        </div>

        <table
            role="presentation"
            width="100%"
            cellpadding="0"
            cellspacing="0"
            border="0"
            style="background-color: #f2f0ff; padding: 40px 15px"
        >
            <tr>
                <td align="center">
                    <!-- Email Container -->
                    <table
                        role="presentation"
                        width="100%"
                        cellpadding="0"
                        cellspacing="0"
                        border="0"
                        style="
                            max-width: 520px;
                            background-color: #ffffff;
                            border-radius: 48px;
                            overflow: hidden;
                        "
                    >
                        <!-- Header -->
                        <tr>
                            <td align="center" style="padding: 36px 30px 24px">
                                <div
                                    style="
                                        font-size: 32px;
                                        font-weight: 700;
                                        letter-spacing: -1px;
                                        color: #5d2bff;
                                    "
                                >
                                    Nex<span style="color: #000000">Notes</span>
                                </div>
                                <p
                                    style="
                                        margin: 8px 0 0;
                                        color: #6b7280;
                                        font-size: 13px;
                                    "
                                >
                                    Your thoughts. Organized.
                                </p>
                            </td>
                        </tr>

                        <!-- Main Content -->
                        <tr>
                            <td style="padding: 10px 38px 38px">
                                <h1
                                    style="
                                        margin: 0 0 16px;
                                        color: #111827;
                                        font-size: 24px;
                                        line-height: 1.3;
                                        text-align: center;
                                    "
                                >
                                    Verify your email address
                                </h1>

                                <p
                                    style="
                                        margin: 0 0 16px;
                                        color: #4b5563;
                                        font-size: 15px;
                                        line-height: 1.7;
                                    "
                                >
                                    Hi ${safeFullName},
                                </p>

                                <p
                                    style="
                                        margin: 0 0 25px;
                                        color: #4b5563;
                                        font-size: 15px;
                                        line-height: 1.7;
                                    "
                                >
                                    Welcome to
                                    <strong style="color: #111827"
                                        >NexNotes!</strong
                                    >
                                    We're glad you're here. Please verify your
                                    email address to activate your account and
                                    get started.
                                </p>

                                <!-- Verification Button -->
                                <table
                                    role="presentation"
                                    cellpadding="0"
                                    cellspacing="0"
                                    border="0"
                                    align="center"
                                    style="margin: 0 auto 25px"
                                >
                                    <tr>
                                        <td
                                            align="center"
                                            bgcolor="#5d2bff"
                                            style="border-radius: 48px"
                                        >
                                            <a
                                                href="${verificationLink}"
                                                target="_blank"
                                                style="
                                                    display: inline-block;
                                                    padding: 15px 32px;
                                                    color: #ffffff;
                                                    font-size: 15px;
                                                    font-weight: 700;
                                                    text-decoration: none;
                                                    border-radius: 48px;
                                                "
                                            >
                                                Verify Email Address
                                            </a>
                                        </td>
                                    </tr>
                                </table>

                                <p
                                    style="
                                        margin: 0 0 10px;
                                        color: #6b7280;
                                        font-size: 13px;
                                        line-height: 1.6;
                                        text-align: center;
                                    "
                                >
                                    This verification link expires in
                                    <strong>24 hours</strong>.
                                </p>

                                <p
                                    style="
                                        margin: 25px 0 8px;
                                        color: #6b7280;
                                        font-size: 13px;
                                        line-height: 1.6;
                                    "
                                >
                                    Having trouble with the button? Copy and
                                    paste this link into your browser:
                                </p>

                                <p
                                    style="
                                        margin: 0;
                                        padding: 16px;
                                        background-color: #f2f0ff;
                                        border-radius: 24px;
                                        color: #5d2bff;
                                        font-size: 12px;
                                        line-height: 1.6;
                                        word-break: break-all;
                                    "
                                >
                                    <a
                                        href="${verificationLink}"
                                        target="_blank"
                                        style="
                                            color: #5d2bff;
                                            text-decoration: none;
                                        "
                                    >
                                        ${verificationLink}
                                    </a>
                                </p>

                                <p
                                    style="
                                        margin: 24px 0 0;
                                        color: #6b7280;
                                        font-size: 13px;
                                        line-height: 1.6;
                                    "
                                >
                                    If you didn't create a NexNotes account, you
                                    can safely ignore this email.
                                </p>
                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td
                                align="center"
                                style="
                                    padding: 24px 30px;
                                    background-color: #ffffff;
                                    border-top: 1px solid #e5e7eb;
                                "
                            >
                                <p
                                    style="
                                        margin: 0 0 8px;
                                        color: #6b7280;
                                        font-size: 12px;
                                    "
                                >
                                    Made for your ideas, powered by NexNotes.
                                </p>

                                <p
                                    style="
                                        margin: 0;
                                        color: #9ca3af;
                                        font-size: 11px;
                                    "
                                >
                                    &copy; 2026 NexNotes. All rights reserved.
                                </p>
                            </td>
                        </tr>
                    </table>

                    <!-- Outside Footer -->
                    <p
                        style="
                            margin: 20px 0 0;
                            color: #9ca3af;
                            font-size: 11px;
                            text-align: center;
                            line-height: 1.5;
                        "
                    >
                        This is an automated message. Please do not reply to
                        this email.
                    </p>
                </td>
            </tr>
        </table>
    </body>
</html>
`;

    // 5. Send the email
    try {
        await sendEmail({
            to: user.email,
            subject: "Verify Your Email",
            html: emailContent,
        });
    } catch (error) {
        console.error(
            `Error sending email verification email with user_id: ${user.id}\n`,
            error,
        );
    }
};

const sendPasswordResetEmail = async (user: IUser) => {
    // 1. Generate a new email verification token
    const token = crypto.randomBytes(64).toString("base64url");

    // 2. Hash the token
    const tokenHash = AuthService.HashToken(token);

    // 3. Save the token hash in the database
    await AuthService.CreateAuthChallenge({
        userID: user.id!,
        tokenHash: tokenHash,
        purpose: "PASSWORD_RESET",
    });

    // 4. Email content and link
    const resetLink = `${process.env.FRONTEND_URL}/auth/reset-password?token=${token}`;
    const safeFullName = escapeHtml(user.fullName ?? "User");
    const emailContent = `<!doctype html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="x-apple-disable-message-reformatting" />
        <title>Password Reset Link</title>
    </head>

    <body
        style="
            margin: 0;
            padding: 0;
            background-color: #f2f0ff;
            font-family: Arial, Helvetica, sans-serif;
        "
    >
        <!-- Pre-header -->
        <div
            style="
                display: none;
                font-size: 1px;
                color: #f2f0ff;
                line-height: 1px;
                max-height: 0;
                max-width: 0;
                opacity: 0;
                overflow: hidden;
            "
        >
            A link to reset your password and set a new password securely.
        </div>

        <table
            role="presentation"
            width="100%"
            cellpadding="0"
            cellspacing="0"
            border="0"
            style="background-color: #f2f0ff; padding: 40px 15px"
        >
            <tr>
                <td align="center">
                    <!-- Email Container -->
                    <table
                        role="presentation"
                        width="100%"
                        cellpadding="0"
                        cellspacing="0"
                        border="0"
                        style="
                            max-width: 520px;
                            background-color: #ffffff;
                            border-radius: 48px;
                            overflow: hidden;
                        "
                    >
                        <!-- Header -->
                        <tr>
                            <td align="center" style="padding: 36px 30px 24px">
                                <div
                                    style="
                                        font-size: 32px;
                                        font-weight: 700;
                                        letter-spacing: -1px;
                                        color: #5d2bff;
                                    "
                                >
                                    Nex<span style="color: #000000">Notes</span>
                                </div>
                                <p
                                    style="
                                        margin: 8px 0 0;
                                        color: #6b7280;
                                        font-size: 13px;
                                    "
                                >
                                    Your thoughts. Organized.
                                </p>
                            </td>
                        </tr>

                        <!-- Main Content -->
                        <tr>
                            <td style="padding: 10px 38px 38px">
                                <h1
                                    style="
                                        margin: 0 0 16px;
                                        color: #111827;
                                        font-size: 24px;
                                        line-height: 1.3;
                                        text-align: center;
                                    "
                                >
                                    Password Reset
                                </h1>

                                <p
                                    style="
                                        margin: 0 0 16px;
                                        color: #4b5563;
                                        font-size: 15px;
                                        line-height: 1.7;
                                    "
                                >
                                    Hi ${safeFullName},
                                </p>

                                <p
                                    style="
                                        margin: 0 0 25px;
                                        color: #4b5563;
                                        font-size: 15px;
                                        line-height: 1.7;
                                    "
                                >
                                    A password reset was requested for your 
                                    <strong style="color: #111827"
                                        >NexNotes</strong
                                    >
                                    account. If you didn't request this password reset, you can safely ignore this email. Your current password will remain unchanged.
                                </p>

                                <!-- Verification Button -->
                                <table
                                    role="presentation"
                                    cellpadding="0"
                                    cellspacing="0"
                                    border="0"
                                    align="center"
                                    style="margin: 0 auto 25px"
                                >
                                    <tr>
                                        <td
                                            align="center"
                                            bgcolor="#5d2bff"
                                            style="border-radius: 48px"
                                        >
                                            <a
                                                href="${resetLink}"
                                                target="_blank"
                                                style="
                                                    display: inline-block;
                                                    padding: 15px 32px;
                                                    color: #ffffff;
                                                    font-size: 15px;
                                                    font-weight: 700;
                                                    text-decoration: none;
                                                    border-radius: 48px;
                                                "
                                            >
                                                Reset Password
                                            </a>
                                        </td>
                                    </tr>
                                </table>

                                <p
                                    style="
                                        margin: 0 0 10px;
                                        color: #6b7280;
                                        font-size: 13px;
                                        line-height: 1.6;
                                        text-align: center;
                                    "
                                >
                                    This password reset link expires in
                                    <strong>15 minutes</strong>.
                                </p>

                                <p
                                    style="
                                        margin: 25px 0 8px;
                                        color: #6b7280;
                                        font-size: 13px;
                                        line-height: 1.6;
                                    "
                                >
                                    Having trouble with the button? Copy and
                                    paste this link into your browser:
                                </p>

                                <p
                                    style="
                                        margin: 0;
                                        padding: 16px;
                                        background-color: #f2f0ff;
                                        border-radius: 24px;
                                        color: #5d2bff;
                                        font-size: 12px;
                                        line-height: 1.6;
                                        word-break: break-all;
                                    "
                                >
                                    <a
                                        href="${resetLink}"
                                        target="_blank"
                                        style="
                                            color: #5d2bff;
                                            text-decoration: none;
                                        "
                                    >
                                        ${resetLink}
                                    </a>
                                </p>

                                <p
                                    style="
                                        margin: 24px 0 0;
                                        color: #6b7280;
                                        font-size: 13px;
                                        line-height: 1.6;
                                    "
                                >
                                    After successfully resetting your password, you'll be signed out of all your devices and will need to sign in again.
                                </p>
                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td
                                align="center"
                                style="
                                    padding: 24px 30px;
                                    background-color: #ffffff;
                                    border-top: 1px solid #e5e7eb;
                                "
                            >
                                <p
                                    style="
                                        margin: 0 0 8px;
                                        color: #6b7280;
                                        font-size: 12px;
                                    "
                                >
                                    Made for your ideas, powered by NexNotes.
                                </p>

                                <p
                                    style="
                                        margin: 0;
                                        color: #9ca3af;
                                        font-size: 11px;
                                    "
                                >
                                    &copy; 2026 NexNotes. All rights reserved.
                                </p>
                            </td>
                        </tr>
                    </table>

                    <!-- Outside Footer -->
                    <p
                        style="
                            margin: 20px 0 0;
                            color: #9ca3af;
                            font-size: 11px;
                            text-align: center;
                            line-height: 1.5;
                        "
                    >
                        This is an automated message. Please do not reply to
                        this email.
                    </p>
                </td>
            </tr>
        </table>
    </body>
</html>
`;

    // 5. Send the email
    try {
        await sendEmail({
            to: user.email,
            subject: "Password Reset",
            html: emailContent,
        });
    } catch (error) {
        console.error(
            `Error sending password reset email with user_id: ${user.id}\n`,
            error,
        );
    }
};

const AuthUtils = {
    emailCheck,
    sendEmailVerificationEmail,
    sendPasswordResetEmail,
};

export default AuthUtils;
