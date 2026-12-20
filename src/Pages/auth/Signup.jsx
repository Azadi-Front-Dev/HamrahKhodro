import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";

import SectionForm from "../../Components/auth/login/SectionForm";
import { personalInfoSchema } from "../../Validators/RegisterSchema";
import Logo from "../../Components/Logo";

export default function Signup() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      nationalCode: "",
      phone: "",
      acceptTerms: false,
    },
    resolver: zodResolver(personalInfoSchema),
  });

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
              ایجاد حساب کاربری
            </h2>

            <p className="text-sm leading-7 text-slate-500">
              برای استفاده از خدمات همراه خودرو اطلاعات خود را وارد کنید
            </p>
          </div>

          <form onSubmit={handleSubmit(sendform)} className="space-y-5">
            {/* نام و نام خانوادگی */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  نام
                </label>

                <input
                  {...register("firstName")}
                  type="text"
                  autoComplete="given-name"
                  placeholder="نام"
                  className={`h-14 w-full rounded-xl border bg-white px-4 text-sm outline-none transition placeholder:text-slate-300 ${
                    errors.firstName ? "border-red-500" : "border-slate-200"
                  }`}
                />

                {errors.firstName && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  نام خانوادگی
                </label>

                <input
                  {...register("lastName")}
                  type="text"
                  autoComplete="family-name"
                  placeholder="نام خانوادگی"
                  className={`h-14 w-full rounded-xl border bg-white px-4 text-sm outline-none transition placeholder:text-slate-300 ${
                    errors.lastName ? "border-red-500" : "border-slate-200"
                  }`}
                />

                {errors.lastName && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            {/* کد ملی */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                کد ملی
              </label>

              <input
                {...register("nationalCode")}
                type="text"
                inputMode="numeric"
                placeholder="کد ملی ۱۰ رقمی"
                maxLength={10}
                dir="ltr"
                className={`h-14 w-full rounded-xl border bg-white px-4 text-left text-sm outline-none transition placeholder:text-slate-300 ${
                  errors.nationalCode ? "border-red-500" : "border-slate-200"
                }`}
              />

              {errors.nationalCode && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.nationalCode.message}
                </p>
              )}
            </div>

            {/* شماره موبایل */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                شماره موبایل
              </label>

              <div
                className={`flex h-14 items-center overflow-hidden rounded-xl border bg-white transition ${
                  errors.phone ? "border-red-500" : "border-slate-200"
                }`}
              >
                <input
                  {...register("phone")}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="09123456789"
                  maxLength={11}
                  className="h-full min-w-0 flex-1 px-4 text-left text-sm outline-none placeholder:text-slate-300"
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
            {/* قوانین */}
            <p className="flex items-center justify-center flex-wrap mt-7 text-center text-xs leading-6 text-slate-400 gap-1">
              ثبت‌نام در همراه خودرو به منزله پذیرش
              <Link to="/terms" className="text-blue-600 hover:underline">
                قوانین و مقررات
              </Link>
              این سامانه است
            </p>

            {/* دکمه ثبت نام */}
            <button
              type="submit"
              className="flex h-14 w-full items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              ثبت‌ نام و دریافت کد تأیید
            </button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              حساب کاربری دارید؟
              <Link
                to="/signin"
                className="mr-1 font-semibold text-blue-600 hover:underline"
              >
                وارد شوید
              </Link>
            </p>
          </div>

          {/* پشتیبانی */}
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
