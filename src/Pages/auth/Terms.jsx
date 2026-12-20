import { Link } from "react-router-dom";

import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import GavelRoundedIcon from "@mui/icons-material/GavelRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import SupportAgentRoundedIcon from "@mui/icons-material/SupportAgentRounded";

import { termsSections } from "../../Data/TermsData";
import TermsSection from "../../Components/Terms/TermsSection";

export default function Terms() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
              <BuildRoundedIcon />
            </div>

            <div>
              <h1 className="font-black text-slate-900">همراه خودرو</h1>
              <p className="text-[11px] text-slate-400">
                همراه مطمئن خودروی شما
              </p>
            </div>
          </div>

          {/* Back Button */}
          <Link
            to="/Signin"
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs  text-slate-600 "
          >
            بازگشت به صفحه ورود
            <ArrowBackRoundedIcon sx={{ fontSize: 16 }} />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-blue-600">
        <div className="absolute -bottom-36 right-10 h-80 w-80 rounded-full bg-white/5" />
        <div className=" relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex items-center justify-strat gap-5">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
              <GavelRoundedIcon sx={{ fontSize: 30 }} />
            </div>
            <p className="mb-3 text-sm font-semibold text-blue-100">
              همراه خودرو | قوانین استفاده
            </p>
          </div>

          <h1 className="mb-4 text-3xl font-black leading-relaxed text-white sm:text-4xl">
            قوانین و مقررات استفاده از خدمات
          </h1>

          <p className="max-w-300 text-sm leading-8 text-blue-100 sm:text-base">
            برای تجربه بهتر، مطمئن‌ تر و شفاف‌ تر در استفاده از خدمات همراه
            خودرو، لطفاً پیش از ثبت نام، قوانین و مقررات زیر را مطالعه کنید
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs text-blue-100">
            <span className="rounded-lg bg-white/10 px-3 py-2">
              آخرین به‌روزرسانی : ۲۰ آذر ۱۴۰۵
            </span>

            <span className="rounded-lg bg-white/10 px-3 py-2">
              مطالعه برای پیش ثبت نام
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[270px_1fr] lg:py-14">
        {/* Sidebar */}
        <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-5 shadow-sm lg:sticky lg:top-24">
          <h3 className="mb-4 text-sm font-bold text-slate-800">
            فهرست قوانین و مقررات
          </h3>

          <nav className="space-y-1">
            {termsSections.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-xs text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <span className="text-[11px] text-slate-300">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {section.title}
              </a>
            ))}
          </nav>

          {/* Support Box */}
          <Link
            to="/contact"
            className="flex items-center justify-center mt-5 rounded-xl bg-blue-50 p-4 gap-2"
          >
            <SupportAgentRoundedIcon className="mb-2 text-blue-600" />
            <p className="text-xs font-semibold text-blue-600 ">
              ارتباط با پشتیبانی
            </p>
          </Link>
        </aside>

        {/* Terms Content */}
        <div className="min-w-0 space-y-5">
          {/* Introduction */}
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <VerifiedUserRoundedIcon className="text-blue-600" />

              <h2 className="text-lg font-bold text-slate-800">
                مقدمه و شرایط استفاده
              </h2>
            </div>

            <p className="text-sm leading-8 text-slate-600">
              به سامانه همراه خودرو خوش آمدید. استفاده از وب‌سایت، اپلیکیشن و
              خدمات این سامانه به معنای آگاهی از شرایط و مقررات آن است. این
              مقررات با هدف ایجاد شفافیت در رابطه میان کاربران و مجموعه همراه
              خودرو تدوین شده است. ثبت سفارش و استفاده از خدمات به منزله پذیرش
              شرایط مربوط به آن خواهد بود.
            </p>
          </section>

          {/* Dynamic Terms Sections */}
          {termsSections.map((section, index) => (
            <TermsSection key={section.id} section={section} index={index} />
          ))}

          {/* Acceptance Notice */}
          <section className="rounded-2xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <VerifiedUserRoundedIcon className="mt-1 shrink-0 text-blue-600" />

              <div>
                <h3 className="mb-2 font-bold text-slate-800">
                  تأیید و پذیرش قوانین
                </h3>

                <p className="text-sm leading-8 text-slate-600">
                  با ثبت سفارش و استفاده از خدمات همراه خودرو، اعلام می‌کنید که
                  مفاد و شرایط مرتبط با خدمت انتخابی را مطالعه کرده‌اید. در صورت
                  وجود سؤال، پیش از ثبت سفارش با پشتیبانی تماس بگیرید.
                </p>
              </div>
            </div>
          </section>
          <Link
            to="/Signup"
            className="mt-6 flex h-12 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            ورود به صفحه ثبت نام
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-7 text-center sm:flex-row sm:px-6">
          <p className="text-xs text-slate-400">
            © تمامی حقوق این سامانه متعلق به همراه خودرو است.
          </p>

          <Link
            to="/"
            className="text-xs font-semibold text-blue-600 hover:underline"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </footer>
    </main>
  );
}
