import { env } from "@/env";
import { Resend } from "resend";
import { sendViaSequenzy } from "@/server/sequenzy";

// Create a new instance of Resend
export const resend = new Resend(env.RESEND_API_KEY);

export async function sendTransactionalEmail(params: {
    from: string;
    to: string;
    subject: string;
    html: string;
    text?: string;
    tags?: { name: string; value: string }[];
}) {
    if (env.EMAIL_PROVIDER === "sequenzy") {
        if (!env.SEQUENZY_API_KEY) {
            throw new Error(
                "SEQUENZY_API_KEY is required when EMAIL_PROVIDER=sequenzy",
            );
        }
        return sendViaSequenzy({
            apiKey: env.SEQUENZY_API_KEY,
            from: params.from,
            to: params.to,
            subject: params.subject,
            html: params.html,
        });
    }
    return resend.emails.send(params);
}
