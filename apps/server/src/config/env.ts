import dotenv from "dotenv";

dotenv.config();

if (!process.env.DATABASE_URL)
    throw new Error("Database URL does not exists in .env");
if (!process.env.FRONTEND_URL)
    throw new Error("Front-End URL does not exists in .env");
if (!process.env.RESEND_API_KEY)
    throw new Error("Resend API key does not exists in .env");
if (!process.env.EMAIL_FROM)
    throw new Error("'Email From' does not exists in .env");
if (!process.env.GOOGLE_CLIENT_ID)
    throw new Error("Google Client ID does not exists in .env");
if (!process.env.GOOGLE_CLIENT_SECRET)
    throw new Error("Google Client Secret does not exists in .env");
if (!process.env.X_SECRET_HEADER)
    throw new Error("Secret Header does not exists in .env");

const env = {
    Database_Connection_String: process.env.DATABASE_URL,
    FrontEnd_URL: process.env.FRONTEND_URL,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    EMAIL_FROM: process.env.EMAIL_FROM,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    Security_Header: process.env.X_SECRET_HEADER,
    PORT: process.env.PORT ? Number(process.env.PORT) : 7260,
};

export default env;
