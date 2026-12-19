import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { phoneSchema, otpSchema } from "../../Validators/LoginSchema";

import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import { Link } from "react-router-dom";

export default function LoginPage() {

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitSuccessful },
  } = useForm({
    defaultValues: {
      phone: "",
    },
    resolver: zodResolver(phoneSchema),
  });

  // اتصال به API ارسال کد تأیید
  const handleSendOtp = async ({ phone }) => {
    try {
      // TODO: await authService.sendOtp(phone);

      setPhone(phone);
      setStep("otp");
    } catch (error) {
      console.error("خطا در ارسال کد:", error);
    }
  };

  // اتصال به API تأیید کد
  const handleVerifyOtp = async ({ otp }) => {
    try {
      // TODO: await authService.verifyOtp({ phone, otp });

      console.log({ phone, otp });
    } catch (error) {
      console.error("خطا در تأیید کد:", error);
    }
  };
  const sendform = (data) => {
    console.log(data);
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-8"
    >
      <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-200/60 grid grid-cols-1 lg:grid-cols-2">
        {/* بخش فرم */}
        <section className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14">
          {/* لوگو */}
          <Link
            to="/"
            className="flex items-center justify-center mx-auto mb-12 gap-3 w-fit"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white font-black text-xl">
              <BuildRoundedIcon />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900">همراه خودرو</h1>
              <p className="text-xs text-slate-400">همراه مطمئن خودروی شما</p>
            </div>
          </Link>

          <div className="mb-8">
            <h2 className="mb-3 font-bold text-[28px] text-center text-slate-900">
              ورود به حساب کاربری
            </h2>

            <p className="text-sm leading-7 text-slate-500">
              برای استفاده از خدمات همراه خودرو شماره موبایل خود را وارد کنید
            </p>
          </div>

          <form onSubmit={handleSubmit(sendform)} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                شماره موبایل
              </label>

              <div
                className={`flex h-14 items-center overflow-hidden rounded-xl border  bg-white transition ${errors.phone ? "border-red-500" : "border-slate-200"}`}
              >
                <input
                  {...register("phone")}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="09123456789"
                  maxLength={11}
                  className="h-full min-w-0 flex-1 px-4 text-left text-sm outline-none placeholder:text-slate-300 "
                  dir="ltr"
                />

                <span className="border-r px-4 text-sm text-slate-500">
                  +98
                </span>
              </div>

              {errors.phone && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="flex h-14 w-full items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              دریافت کد تأیید
            </button>
          </form>

          <p className="mt-7 text-center text-xs leading-6 text-slate-400">
            با ورود به کارآپ، با{" "}
            <Link to="/terms" className="text-blue-600 hover:underline">
              قوانین و مقررات
            </Link>{" "}
            و حریم خصوصی موافقت می ‌کنید
          </p>

          {/* <>
              <button
                type="button"
                onClick={handleBack}
                className="mb-8 w-fit text-sm text-slate-500 hover:text-blue-600"
              >
                ← تغییر شماره موبایل
              </button>

              <div className="mb-8">
                <h2 className="mb-3 text-2xl font-extrabold text-slate-900">
                  کد تأیید را وارد کنید
                </h2>

                <p className="text-sm leading-7 text-slate-500">
                  کد ارسال‌شده به شماره
                  <span className="mx-1 font-bold text-slate-800" dir="ltr">
                    {phone}
                  </span>
                  را وارد کنید.
                </p>
              </div>

              <form
                onSubmit={otpForm.handleSubmit(handleVerifyOtp)}
                className="space-y-5"
              >
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    کد تأیید ۶ رقمی
                  </label>

                  <input
                    {...otpForm.register("otp")}
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    placeholder="------"
                    dir="ltr"
                    className="h-14 w-full rounded-xl border border-slate-200 px-4 text-center text-xl tracking-[0.5em] outline-none transition"
                  />

                  {otpForm.errors.otp && (
                    <p className="mt-2 text-xs text-red-500">
                      {otpForm.errors.otp.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={otpForm.isSubmitting}
                  className="flex h-14 w-full items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
                >
                  ورود به حساب کاربری
                </button>

                <button
                  type="button"
                  onClick={() => {
                    // TODO: اتصال به API ارسال مجدد کد
                  }}
                  className="w-full py-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  ارسال مجدد کد
                </button>
              </form>
            </> */}

          <div className="mt-10 border-t border-slate-100 pt-6 text-center">
            <p className="text-xs text-slate-400">
              نیاز به راهنمایی دارید؟
              <Link to="/contact" className="mr-1 font-semibold text-blue-600">
                تماس با پشتیبانی
              </Link>
            </p>
          </div>
        </section>

        {/* بخش تصویری دسکتاپ */}
        <section className="relative hidden min-h-162 overflow-hidden bg-slate-900 lg:flex lg:items-center lg:justify-center">
          <div className="absolute inset-0 bg-linear-to-br from-blue-600 via-blue-800 to-slate-950" />

          <div className="absolute -left-24 -top-20 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-28 -right-20 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative z-10 max-w-md px-10 text-white">
            <h2 className="mb-5 text-4xl font-black leading-normal">
              مراقبت از خودرو،
              <br />
              ساده‌تر از همیشه
            </h2>

            <p className="mb-10 text-sm leading-8 text-blue-100">
              از سرویس دوره‌ای و تعمیرات گرفته تا امداد خودرو، تمام خدمات مورد
              نیاز خودروی شما در کارآپ فراهم است.
            </p>

            <div className="space-y-4">
              {[
                "رزرو آسان خدمات خودرو",
                "دسترسی سریع به امداد خودرو",
                "پیگیری درخواست‌ها",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs">
                    ✓
                  </span>
                  <span className="text-sm text-white/90">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
