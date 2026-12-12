if (!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID)
    throw new Error("Google Client ID does not exists in .env");
if (!process.env.NEXT_PUBLIC_BACKEND_URL)
    throw new Error("Back-End URL does not exists in .env");
if (!process.env.NEXT_PUBLIC_FRONTEND_URL)
    throw new Error("Frontend-End URL does not exists in .env");
if (!process.env.NEXT_PUBLIC_X_SECRET_HEADER)
    throw new Error("Secret Header does not exists in .env");
if (!process.env.NEXT_PUBLIC_API_TIMEOUT) 
    throw new Error("API Timeout does not exists in .env");

const env = {
    Google_Client_ID: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
    BackEnd_URL: process.env.NEXT_PUBLIC_BACKEND_URL,
    Frontend_URL: process.env.NEXT_PUBLIC_FRONTEND_URL,
    Security_Header: process.env.NEXT_PUBLIC_X_SECRET_HEADER,
    API_Timeout: Number(process.env.NEXT_PUBLIC_API_TIMEOUT || 10000),
};

export default env;
