import { z } from "zod";
import { publicProcedure, router } from "./trpc";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export const contactRouter = router({
  send: publicProcedure
    .input(
      z.object({
        name: z.string(),
        email: z.string().email(),
        message: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const { name, email, message } = input;

      await resend.emails.send({
        from: "Spacemindra Contact <onboarding@resend.dev>",
        to: "mohammedgamie9@gmail.com",
        subject: "New Contact Form Message",
        html: `
          <h2>New Contact Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong> ${message}</p>
        `,
      });

      return { success: true };
    }),
});
