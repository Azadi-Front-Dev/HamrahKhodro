import React from "react";

const SectionForm = () => {
  const auth = [
    "احراز هویت امن و سریع",
    "حفاظت از اطلاعات حساب کاربری",
    "دسترسی آسان به خدمات خودرو",
  ];
  return (
    <section className="relative hidden min-h-162 overflow-hidden bg-slate-900 lg:flex lg:items-center lg:justify-center">
      <div className="absolute inset-0 bg-linear-to-br from-blue-600 via-blue-800 to-slate-950" />

      <div className="absolute -left-24 -top-20 h-80 w-80 rounded-full border border-white/10" />

      <div className="absolute -bottom-28 -right-20 h-96 w-96 rounded-full border border-white/10" />

      <div className="relative z-10 max-w-md px-10 text-white">
        <h2 className="mb-5 text-[30px] font-black leading-normal">
          دسترسی امن ، سریع و راحت
        </h2>

        <p className="mb-10 text-sm leading-8 text-blue-100">
          برای حفظ امنیت اطلاعات شما، ورود به حساب کاربری از طریق کد تأیید انجام
          می‌شود
        </p>

        <div className="space-y-4">
          {auth.map((item) => (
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
  );
};

export default SectionForm;
