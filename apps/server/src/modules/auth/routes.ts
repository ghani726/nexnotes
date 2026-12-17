import { RequestHandler, Router } from "express";
import AC from "@/modules/auth/controller.js";
import AM from "@/modules/auth/middleware.js";
import VerifyUser from "@/middlewares/verifyUser.js";

const AuthRoutes = Router();

AuthRoutes.post("/register", AM.Register, AC.Register);
AuthRoutes.post("/login", AM.Login, AC.Login as unknown as RequestHandler);
AuthRoutes.post("/google", AC.Google as unknown as RequestHandler);
AuthRoutes.post("/verify-email", AC.VerifyEmail);
AuthRoutes.post("/forgot-password", AM.ForgotPassword, AC.ForgotPassword);
AuthRoutes.post("/reset-password", AM.ResetPassword, AC.ResetPassword);
AuthRoutes.get("/reset-password", AM.ResetPassword, AC.ResetPassword);
AuthRoutes.use(VerifyUser as unknown as RequestHandler);
AuthRoutes.get("/me", AC.Auth_Me as unknown as RequestHandler);
AuthRoutes.post("/logout", AC.Logout as unknown as RequestHandler);
AuthRoutes.post("/logout/all", AC.LogoutAll as unknown as RequestHandler);

export default AuthRoutes;
