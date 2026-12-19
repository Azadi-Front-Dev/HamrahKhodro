import { z } from "zod";

export const phoneSchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
});

export const otpSchema = z.object({
  otp: z.string().regex(/^\d{6}$/, "کد تأیید باید ۶ رقم باشد"),
});