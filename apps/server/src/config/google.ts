import env from "@/config/env.js";
import { UnauthorizedError } from "@/utils/AppError.js";
import { OAuth2Client } from "google-auth-library";

const googleClient = new OAuth2Client(
    env.GOOGLE_CLIENT_ID,
    env.GOOGLE_CLIENT_SECRET,
);

export const verifyGoogleCode = async (code: string) => {
    // Exchange authorization code for Google tokens.
    const { tokens } = await googleClient.getToken({
        code,
        redirect_uri: env.FrontEnd_URL,
    });

    if (!tokens.id_token) {
        throw new UnauthorizedError("Google authentication failed.");
    }

    const ticket = await googleClient.verifyIdToken({
        idToken: tokens.id_token,
        audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload || !payload.sub || !payload.email)
        throw new Error("Invalid Google account information.");

    if (!payload.email_verified)
        throw new Error("Google email is not verified.");

    return {
        googleId: payload.sub,
        email: payload.email.trim().toLowerCase(),
        name: payload.name,
        picture: payload.picture,
        isGmail: payload.email.split("@")[1] === "gmail.com",
    };
};

export default googleClient;
