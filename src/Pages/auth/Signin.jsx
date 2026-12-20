import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import SectionForm from "../../Components/auth/login/SectionForm";
import { phoneSchema, otpSchema } from "../../Validators/LoginSchema";
import Logo from "../../Components/Logo";

export default function LoginPage() {
  const navigate = useNavigate();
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
    navigate("/verify", {
      state: {
        from: location.pathname,
      },
    });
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
          <Logo />

          <div className="my-8">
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
            <p className=" flex items-center justify-center flex-wrap mt-7 text-center text-xs leading-6 text-slate-400 gap-1">
              ورود و ثبت نام در همراه خودرو به منزله پذیرش
              <Link to="/terms" className="text-blue-600 hover:underline ">
                قوانین و مقررات
              </Link>
              این سامانه است
            </p>

            {errors.acceptTerms && (
              <p className="mt-1 text-xs text-red-500">
                {errors.acceptTerms.message}
              </p>
            )}

            <button
              type="submit"
              className="flex h-14 w-full items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              دریافت کد تأیید
            </button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              حساب کاربری ندارید؟
              <Link
                to="/signup"
                className="mr-1 font-semibold text-blue-600 hover:underline"
              >
                ثبت‌ نام کنید
              </Link>
            </p>
          </div>

          <div className="mt-10 border-t border-slate-100 pt-6 text-center">
            <p className="text-xs text-slate-400">
              نیاز به راهنمایی دارید؟
              <Link to="/contact" className="mr-1 font-semibold text-blue-600">
                تماس با پشتیبانی
              </Link>
            </p>
          </div>
        </section>

        {/* Desktop Image Section */}
        <SectionForm />
      </div>
    </main>
  );
}
