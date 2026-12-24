import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";

import { FaCar, FaPalette, FaFileAlt } from "react-icons/fa";
import { PiEngineFill } from "react-icons/pi";
import { FaArrowLeft } from "react-icons/fa6";

import FormInput from "../../Components/vehicles/FormInput";
import SectionHeading from "../../Components/vehicles/SectionHeading";
import PlateInput from "../../Components/vehicles/PlateInput";

import {
  vehicleTypes,
  vehicleCompanies,
  vehicleModels,
  fuelTypes,
  transmissionTypes,
} from "../../Data/vehicleOptions";

import { vehicleSchema } from "../../Validators/VehicleSchema";
import { createVehicle } from "../../Services/vehicleService";

export default function AddVehiclePage() {
  const navigate = useNavigate();

  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm({
    resolver: zodResolver(vehicleSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      type: "",
      brand: "",
      model: "",
      trim: "",
      year: "",
      color: "",
      fuel: "",
      transmission: "",
      plate: {
        region: "",
        letter: "",
        number: "",
      },
      chassisNumber: "",
      mileage: "",
    },
  });

  const onSubmit = (data) => {
    console.log("FORM SUBMITTED:", data);
  };

  const onInvalid = (errors) => {
    console.log("VALIDATION ERRORS:", errors);
  };
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50 px-3 py-4 sm:px-5 lg:px-7"
    >
      <div className=" mx-auto w-full max-w-[1600px]">
        {/* Main Card */}
        <div className="sm:hidden py-4 flex items-center justify-end">
          <button
            type="submit"
            className="  flex items-center justify-center border border-blue-400 gap-2 rounded-lg py-2 px-8 text-sm font-bold text-blue-400 "
          >
            بازگشت
            <FaArrowLeft />
          </button>
        </div>
        <div className=" rounded-2xl border border-slate-100 bg-white shadow-lg shadow-slate-200/50">
          {/* Header */}
          <header className="border-b border-slate-100 px-5 py-4 sm:px-7">
            <div className="flex items-center justify-center gap-3">
              <div>
                <h1 className="text-[22px] text-center font-bold text-blue-800 sm:text-xl">
                  ثبت مشخصات خودرو
                </h1>

                <p className="mt-1 text-xs leading-5 text-blue-500 sm:text-sm">
                  استفاده ی راحت و سریع از خدمات ، متناسب با اطلاعات خودروی شما
                </p>
              </div>
            </div>
          </header>
          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-6 px-5 py-6 sm:px-7"
          >
            {/* Main Information - Two Columns */}
            <div className="grid grid-cols-1 sm:flex justify-evenly gap-6 lg:grid-cols-2 lg:gap-8">
              {/* Section 1: Basic Information */}
              <section className="min-w-0 space-y-4">
                <SectionHeading
                  icon={PiEngineFill}
                  title="مشخصات اصلی خودرو"
                  description="اطلاعات پایه خودروی خود را وارد کنید"
                />

                <div className="flex flex-col gap-3 sm:grid-cols-2">
                  <FormInput
                    name="brand"
                    register={register}
                    error={errors.brand}
                    placeholder="شرکت سازنده"
                    options={vehicleCompanies}
                  />

                  <FormInput
                    name="type"
                    register={register}
                    error={errors.type}
                    placeholder="نوع خودرو"
                    options={vehicleTypes}
                  />

                  <FormInput
                    name="model"
                    register={register}
                    error={errors.model}
                    placeholder="مدل خودرو"
                  />

                  <FormInput
                    name="year"
                    register={register}
                    error={errors.year}
                    placeholder="سال ساخت"
                  />

                  <FormInput
                    name="trim"
                    register={register}
                    error={errors.trim}
                    placeholder="تیپ خودرو"
                  />
                </div>
              </section>

              {/* Section 2: Technical Information */}
              <div className=" flex flex-col gap-20">
                <section className="min-w-0 space-y-4">
                  <SectionHeading
                    icon={FaPalette}
                    title="مشخصات ظاهری و فنی"
                    description="رنگ و مشخصات فنی خودرو را وارد کنید"
                  />

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <FormInput
                      name="color"
                      register={register}
                      error={errors.color}
                      placeholder="رنگ خودرو"
                    />

                    <FormInput
                      name="fuel"
                      register={register}
                      error={errors.fuel}
                      placeholder="نوع سوخت"
                      options={fuelTypes}
                    />

                    <FormInput
                      name="transmission"
                      register={register}
                      error={errors.transmission}
                      placeholder="نوع گیربکس"
                      options={transmissionTypes}
                    />

                    <FormInput
                      name="mileage"
                      register={register}
                      error={errors.mileage}
                      placeholder="کارکرد خودرو (کیلومتر)"
                    />
                  </div>
                </section>
                <section className="space-y-4">
                  <SectionHeading
                    icon={FaFileAlt}
                    title="اطلاعات شناسایی خودرو"
                    description="اطلاعات تکمیلی خودرو"
                  />

                  {/* Section 3: Identification */}
                  <div className="grid grid-cols-1 lg:flex items-center justify-center gap-4 lg:grid-cols-2">
                    <PlateInput register={register} errors={errors} />

                    <FormInput
                      name="chassisNumber"
                      register={register}
                      error={errors.chassisNumber}
                      placeholder="شماره شاسی خودرو"
                      hint="اختیاری"
                    />
                  </div>
                </section>
              </div>
            </div>

            {/* Submit Error */}
            {submitError && (
              <div
                role="alert"
                className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600"
              >
                {submitError}
              </div>
            )}

            {/* Footer */}
            <footer className=" border-t border-slate-200 mt-25 p-5">
              <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="submit"
                  className=" h-11 w-full items-center justify-center rounded-lg bg-blue-600 px-8 text-sm font-bold text-white shadow-md hover:cursor-pointer sm:w-auto"
                >
                  ثبت مشخصات خودرو
                </button>
              </div>
            </footer>
          </form>
        </div>
      </div>
    </div>
  );
}
