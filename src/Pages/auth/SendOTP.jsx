import { useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { otpSchema } from "../../Validators/LoginSchema";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import { useLocation, useNavigate, Link } from "react-router-dom";
import SectionForm from "../../Components/auth/login/SectionForm";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";

const OTP_LENGTH = 6;
const RESEND_TIME = 120;

export default function SendOTP() {
  const [timer, setTimer] = useState(RESEND_TIME);
  const [apiError, setApiError] = useState("");

  const location = useLocation();
  const previousPage = location.state?.from || "/Signin";
  const phone = location.state?.phone || "";
  const navigate = useNavigate();
  const inputRefs = useRef([]);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      otp: "",
    },
    resolver: zodResolver(otpSchema),
    mode: "onChange",
  });

  useEffect(() => {
    if (timer <= 0) return;

    const timeout = setTimeout(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [timer]);

  // Focus first input
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleOtpChange = (index, value, currentOtp) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    const digits = currentOtp.split("");
    digits[index] = digit;

    const newOtp = digits.join("").slice(0, OTP_LENGTH);

    setValue("otp", newOtp, {
      shouldValidate: true,
      shouldDirty: true,
    });

    setApiError("");

    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();

    const pastedOtp = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    setValue("otp", pastedOtp, {
      shouldValidate: true,
      shouldDirty: true,
    });

    setApiError("");

    const nextIndex = Math.min(pastedOtp.length, OTP_LENGTH - 1);

    inputRefs.current[nextIndex]?.focus();
  };

  const handleKeyDown = (event, index, otp) => {
    if (event.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }

    if (event.key === "ArrowLeft" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    if (event.key === "ArrowRight" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = async ({ otp }) => {
    setApiError("");

    try {
      // TODO: Connect to API
      // await authService.verifyOtp({ phone, otp });

      console.log({ phone, otp });
    } catch (error) {
      setApiError(error?.message || "کد وارد شده صحیح نیست.");

      setValue("otp", "");
      inputRefs.current[0]?.focus();
    }
  };

  const handleResendOtp = async () => {
    if (timer > 0) return;

    try {
      // TODO: await authService.sendOtp(phone);

      setValue("otp", "");
      setTimer(RESEND_TIME);
      setApiError("");
      inputRefs.current[0]?.focus();
    } catch (error) {
      setApiError(error?.message || "ارسال مجدد کد با خطا مواجه شد.");
    }
  };

  const formatTimer = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds,
    ).padStart(2, "0")}`;
  };

  const maskPhone = (value) => {
    if (!value) return "";

    return `${value.slice(0, 4)} *** ${value.slice(-4)}`;
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-8"
    >
      <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-200/60 grid grid-cols-1 lg:grid-cols-2">
        {/* Form Section */}
        <section className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14">
          {/* Logo */}
          <div className="flex items-center justify-center mx-auto mb-12 gap-3 w-fit">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white font-black text-xl">
              <BuildRoundedIcon />
            </div>

            <div>
              <h1 className="text-xl font-black text-slate-900">همراه خودرو</h1>

              <p className="text-xs text-slate-400">همراه مطمئن خودروی شما</p>
            </div>
          </div>

          {/* Heading */}
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-[26px] font-bold text-slate-900">
              وارد کردن کد تایید
            </h2>

            <p className="text-sm leading-7 text-slate-500">
              کد تأیید ارسال‌ شده به شماره موبایل را وارد کنید
            </p>
          </div>

          {/* Edeit Phone Number */}
          <div className="flex  items-center justify-between">
            <Link
              to={previousPage}
              className="flex items-center gap-1 text-[12px] font-semibold text-blue-600 hover:text-blue-700 my-4"
            >
              <EditRoundedIcon sx={{ fontSize: 15 }} />
              ویرایش شماره
            </Link>
          </div>

          {/* OTP Form */}
          <form onSubmit={handleSubmit(handleVerifyOtp)} className="space-y-6">
            <Controller
              name="otp"
              control={control}
              render={({ field }) => (
                <div>
                  <div dir="ltr" className="flex justify-center gap-2 sm:gap-3">
                    {Array.from({ length: OTP_LENGTH }).map((_, index) => (
                      <input
                        key={index}
                        ref={(element) => {
                          inputRefs.current[index] = element;
                        }}
                        type="text"
                        inputMode="numeric"
                        autoComplete={index === 0 ? "one-time-code" : "off"}
                        maxLength={1}
                        value={field.value[index] || ""}
                        onChange={(event) =>
                          handleOtpChange(
                            index,
                            event.target.value,
                            field.value,
                          )
                        }
                        onKeyDown={(event) =>
                          handleKeyDown(event, index, field.value)
                        }
                        onPaste={handlePaste}
                        className={`h-14 w-11 sm:w-12 rounded-xl border  bg-white text-center text-xl font-bold text-slate-800 outline-none transition ${errors.otp ? "border-red-500" : "border-slate-200"}`}
                      />
                    ))}
                  </div>

                  {errors.otp && (
                    <p className="mt-3 text-center text-xs text-red-500">
                      {errors.otp.message}
                    </p>
                  )}
                </div>
              )}
            />

            {/* API Error */}
            {apiError && (
              <p className="text-center text-sm text-red-500">{apiError}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              برسی کد
            </button>
          </form>

          {/* Resend OTP */}
          <div className="mt-7 text-center">
            {timer > 0 ? (
              <p className="text-sm text-slate-400">
                ارسال مجدد کد تا
                <span dir="ltr" className="mx-1 font-bold text-blue-600">
                  {formatTimer(timer)}
                </span>
                دیگر
              </p>
            ) : (
              <button
                type="button"
                onClick={handleResendOtp}
                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                ارسال مجدد کد تأیید
              </button>
            )}
          </div>

          {/* Support */}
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
