import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { createContactSubmission, getContactSubmissions, updateContactSubmissionStatus } from "./db";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Contact form endpoints
  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(2).max(255),
          email: z.string().email(),
          phone: z.string().max(20).optional(),
          company: z.string().max(255).optional(),
          service: z.string().min(1).max(255),
          message: z.string().min(10).max(5000),
        })
      )
      .mutation(async ({ input }) => {
        const result = await createContactSubmission({
          name: input.name,
          email: input.email,
          phone: input.phone || null,
          company: input.company || null,
          service: input.service,
          message: input.message,
        });
        return { success: true, message: "Thank you for your inquiry. We will contact you soon." };
      }),
    
    // Admin: Get all submissions
    list: protectedProcedure
      .input(
        z.object({
          limit: z.number().default(50),
          offset: z.number().default(0),
        })
      )
      .query(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") throw new Error("Unauthorized");
        return await getContactSubmissions(input.limit, input.offset);
      }),
    
    // Admin: Update submission status
    updateStatus: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["new", "read", "responded", "archived"]),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") throw new Error("Unauthorized");
        await updateContactSubmissionStatus(input.id, input.status);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
