import env from "@/config/env.js";
import resend from "@/config/resend.js";
import { AppError } from "@/utils/AppError.js";

interface Email {
    to: string;
    subject: string;
    html: string;
}

export const sendEmail = async ({ to, subject, html }: Email) => {
    const { data, error } = await resend.emails.send({
        from: env.EMAIL_FROM,
        to,
        subject,
        html,
    });

    if (error)
        throw new AppError(
            "An error occurred while sending the email.",
            error.message,
            error.statusCode ?? 500,
        );

    return data;
};
