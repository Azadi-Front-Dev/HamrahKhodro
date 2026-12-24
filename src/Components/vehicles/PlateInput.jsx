function PlateInput({ register, errors }) {
  const inputClass = `
    h-12 w-full  rounded-lg border border-slate-200 bg-white text-center text-lg font-bold text-slate-800 outline-none `;

  return (
    <div className="min-w-0 max-w-100">
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        شماره پلاک خودرو
      </label>

      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2">
        <input
          {...register("plate.region")}
          placeholder="۸۵"
          maxLength={2}
          inputMode="numeric"
          className={`${inputClass} flex-1`}
          aria-label="دو رقم سمت راست پلاک"
        />

        <input
          {...register("plate.letter")}
          placeholder="د"
          maxLength={3}
          className={`${inputClass} flex-1`}
          aria-label="حرف پلاک"
        />

        <input
          {...register("plate.number")}
          placeholder="۳۵۶"
          maxLength={3}
          inputMode="numeric"
          className={`${inputClass} flex-[1.4]`}
          aria-label="سه رقم پلاک"
        />

        <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg border border-slate-300 bg-white">
          <span className="text-[9px] font-bold text-blue-700">IR</span>
          <span className="text-base font-extrabold text-slate-800">۱۳</span>
        </div>
      </div>

      {errors?.plate && (
        <p className="mt-2 text-xs text-red-500">
          {errors.plate.region?.message ||
            errors.plate.letter?.message ||
            errors.plate.number?.message}
        </p>
      )}
    </div>
  );
}

export default PlateInput;
