import { z } from "zod";

//  شماره همراه
const phoneValidator = z
  .string()
  .trim()
  .regex(/^09\d{9}$/, "شماره موبایل معتبر نیست");

// کد ملی
const nationalCodeValidator = z
  .string()
  .trim()
  .regex(/^\d{10}$/, "کد ملی معتبر نیست!");

// اطلاعات شخصی
export const personalInfoSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "وارد کردن نام الزامی  است!")
    .max(50, "نام بیش از حد طولانی است!"),

  lastName: z
    .string()
    .trim()
    .min(1, "وارد کردن نام خانوادگی الزامی  است!")
    .max(70, "نام خانوادگی بیش از حد طولانی است!"),

  nationalCode: nationalCodeValidator,
  phone: phoneValidator,
});

// اطلاعات خودرو
export const vehicleSchema = z.object({
  brand: z.string().max(40).optional(),
  model: z.string().max(50).optional(),
  plate: z.string().max(20).optional(),
});
