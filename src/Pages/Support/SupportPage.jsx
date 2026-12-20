import {
  FiHeadphones,
  FiPhoneCall,
  FiMail,
  FiClock,
  FiMessageCircle,
  FiArrowRight,
  FiArrowLeft,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import Logo from "../../Components/Logo";

export default function SupportPage() {
  const supportPhone = "02112345678";
  const supportEmail = "support@example.com";

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-8"
    >
      <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-200/60">
        {/* Header */}
        <div className="relative overflow-hidden bg-blue-600 px-6 py-10 sm:px-12">
          <div className="absolute -left-12 -top-16 h-48 w-48 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 right-1/3 h-40 w-40 rounded-full bg-white/10" />

          <div className="relative ">
            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className=" w-full flex flex-col items-center justify-center">
                <Logo />
                <span className="text-xs font-medium text-blue-100 mt-5">
                  مرکز ارتباط با مشتریان
                </span>

                <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                  همراه شما در مسیر خدمات بهتر
                </h1>

                <p className="mt-3 max-w-lg text-center text-sm leading-7 text-blue-100">
                  برای دریافت راهنمایی، پیگیری درخواست‌ها و رفع مشکلات، تیم
                  پشتیبانی همراه خودرو در کنار شماست.
                </p>
              </div>

              <div className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-white/15 sm:flex">
                <FiHeadphones size={48} className="text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-9 sm:px-12 sm:py-10">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800">
              راه‌های ارتباطی
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              از طریق یکی از روش‌های زیر با ما در ارتباط باشید.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            {/* Phone */}
            <div className="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-200 hover:shadow-md">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FiPhoneCall size={23} />
              </div>

              <h3 className="font-bold text-slate-800">تماس تلفنی</h3>

              <p className="mt-2 min-h-10 text-xs leading-6 text-slate-500">
                برای ارتباط مستقیم با کارشناسان پشتیبانی تماس بگیرید.
              </p>

              <a
                href={`tel:${supportPhone}`}
                dir="ltr"
                className="mt-5 flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 text-xs font-bold text-white transition hover:bg-blue-700"
              >
                <FiPhoneCall size={16} />
                تماس با پشتیبانی
              </a>
            </div>

            {/* Email */}
            <div className="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-200 hover:shadow-md">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <FiMail size={23} />
              </div>

              <h3 className="font-bold text-slate-800">ایمیل پشتیبانی</h3>

              <p className="mt-2 min-h-10 text-xs leading-6 text-slate-500">
                سؤالات و پیشنهادهای خود را از طریق ایمیل ارسال کنید.
              </p>

              <a
                href={`mailto:${supportEmail}`}
                className="mt-5 flex h-11 items-center justify-center rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                ارسال ایمیل
              </a>
            </div>

            {/* Ticket */}
            <div className="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-200 hover:shadow-md">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <FiMessageCircle size={23} />
              </div>

              <h3 className="font-bold text-slate-800">ثبت درخواست</h3>

              <p className="mt-2 min-h-10 text-xs leading-6 text-slate-500">
                مشکل خود را ثبت کنید تا کارشناسان آن را بررسی کنند.
              </p>

              <Link
                to="/support/ticket"
                className="mt-5 flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                ثبت تیکت
                <FiArrowLeft size={16} />
              </Link>
            </div>
          </div>

          {/* Office Phone */}
          <div className="mt-5 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-gradient-to-l from-blue-50 to-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                <FiPhoneCall size={27} />
              </div>

              <div>
                <span className="text-xs font-medium text-blue-600">
                  ارتباط با دفتر مرکزی
                </span>

                <h3 className="mt-2 text-lg font-bold text-slate-800">
                  تلفن ثابت دفتر همراه خودرو
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-500">
                  برای ارتباط با دفتر مرکزی می‌توانید با شماره زیر تماس بگیرید.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 sm:items-end">
              <span
                dir="ltr"
                className="text-[28px] font-bold tracking-wider text-slate-800"
              >
                021-6244400
              </span>
            </div>
          </div>

          {/* Working Hours */}
          <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                <FiClock size={22} />
              </div>

              <div className="mx-auto">
                <h3 className="text-sm font-bold text-slate-800">
                  ساعات پاسخگویی پشتیبانی
                </h3>
                <p className="mt-1 text-xs text-slate-500">شنبه تا پنجشنبه</p>
              </div>
            </div>
            <span className="text-center text-sm font-bold text-slate-700">
              8 صبح الی 8 شب
            </span>
          </div>

          {/* Footer */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row">
            <p className="text-xs text-slate-400">
              همراه خودرو؛ همیشه در کنار شما
            </p>

            <Link
              to="/Signin"
              className="flex items-center gap-2 text-xs font-semibold text-blue-600 transition hover:text-blue-700"
            >
              <FiArrowRight size={16} />
              بازگشت به صفحه ورود
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
