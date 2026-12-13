import env from "@/config/env.js";
import { Resend } from "resend";
import { AppError } from "@/utils/AppError.js";

interface Email {
    to: string;
    subject: string;
    html: string;
}

const resend = new Resend(env.RESEND_API_KEY);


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

export default resend;
