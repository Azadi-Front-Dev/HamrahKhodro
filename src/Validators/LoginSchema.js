import { z } from "zod";

export const phoneSchema = z.object({
  phone: z
    .string()
    .min(1, "وارد کردن  شماره موبایل الزامی است!")
    .trim()
    .regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
});

export const otpSchema = z.object({
  otp: z
    .string()
    .min(1, "وارد کردن کد تایید الزامی است!")
    .length(6, "کد تأیید باید ۶ رقم باشد")
    .regex(/^\d{6}$/, "کد تأیید فقط باید شامل اعداد باشد."),
});
