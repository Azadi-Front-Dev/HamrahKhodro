import { z } from "zod";

const requiredString = (message) => z.string().trim().min(1, message);

export const vehicleSchema = z.object({
  // Vehicle Basic Information
  type: requiredString("نوع خودرو را انتخاب کنید")
    .max(30, "نوع خودرو نمی‌تواند بیشتر از ۳۰ کاراکتر باشد")
    .regex(/^[\p{L}\s]+$/u, "نوع خودرو فقط باید شامل حروف باشد"),

  brand: requiredString("برند خودرو را انتخاب کنید")
    .max(20, "نام برند بیش از حد طولانی است")
    .regex(/^[\p{L}\s]+$/u, "نام برند فقط باید شامل حروف باشد"),

  model: requiredString("مدل خودرو را انتخاب کنید")
    .max(20, "نام مدل بیش از حد طولانی است")
    .regex(/^[\p{L}\s]+$/u, "مدل خودرو فقط باید شامل حروف باشد"),

  trim: z.string().trim().max(30, "تیپ خودرو معتبر نیست").optional(),

  year: z
    .string()
    .trim()
    .max(4, "سال ساخت را به صورت یک عدد چهار رقمی وارد کنید"),

  // Technical Information
  color: requiredString("رنگ خودرو را انتخاب کنید").max(
    15,
    "رنگ خودرو معتبر نیست",
  ),

  fuel: requiredString("نوع سوخت را انتخاب کنید").max(
    10,
    "نوع سوخت نامعتبر است",
  ),

  transmission: requiredString("نوع گیربکس را انتخاب کنید").max(
    20,
    "نوع گیربکس نامعتبر است",
  ),

  mileage: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^\d+$/.test(value),
      "کارکرد باید فقط شامل عدد باشد",
    )
    .refine(
      (value) => value === "" || Number.isSafeInteger(Number(value)),
      "مقدار کارکرد معتبر نیست",
    ),

  // Plate Information
  plate: z.object({
    region: requiredString("منطقه پلاک را انتخاب کنید"),
    letter: requiredString("حرف پلاک را انتخاب کنید"),
    number: requiredString("شماره پلاک را وارد کنید")
      .regex(/^\d+$/, "شماره پلاک باید عددی باشد")
      .max(3, "شماره پلاک حداکثر سه رقم است"),
  }),

  // Optional Information
  chassisNumber: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^[A-Za-z0-9]+$/.test(value),
      "شماره شاسی فقط باید شامل حروف انگلیسی و اعداد باشد",
    )
    .refine(
      (value) => value === "" || value.length === 17,
      "شماره شاسی باید ۱۷ کاراکتر باشد",
    )
    .optional(),
});