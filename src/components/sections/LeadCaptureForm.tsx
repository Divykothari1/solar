"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Loader2,
  Lock,
  PhoneCall,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { leadFormSchema, LeadFormSchemaType } from "@/lib/validations";
import { submitLead } from "@/services/leadService";
import { useCalculatorContext } from "@/context/CalculatorContext";
import { formatINR } from "@/lib/solarMath";
import { SITE_CONFIG } from "@/data/solarData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LeadCaptureForm() {
  const { lockedEstimate, clearLockedEstimate } = useCalculatorContext();
  const [submitting, setSubmitting] = useState(false);
  const [serverResponse, setServerResponse] = useState<{
    success: boolean;
    referenceId?: string;
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<LeadFormSchemaType>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      propertyType: "residential",
      monthlyBill: 6500,
      city: "Vadodara",
    },
  });

  useEffect(() => {
    if (lockedEstimate) {
      setValue("propertyType", lockedEstimate.input.propertyType);
      setValue("monthlyBill", lockedEstimate.input.monthlyBill);
      setValue("city", lockedEstimate.input.city);
      setServerResponse(null);
    }
  }, [lockedEstimate, setValue]);

  const onSubmit = async (data: LeadFormSchemaType) => {
    setSubmitting(true);
    setServerResponse(null);

    const response = await submitLead({
      ...data,
      calculatorSnapshot: lockedEstimate?.result,
      source: lockedEstimate ? "calculator_lock" : "direct_form",
      submittedAt: new Date().toISOString(),
    });

    setSubmitting(false);
    setServerResponse(response);

    if (response.success) {
      reset();
      clearLockedEstimate();
    }
  };

  return (
    <section
      id="lead-form"
      aria-labelledby="lead-form-heading"
      className="bg-white py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 items-start">
          {/* Left Persuasion Column */}
          <div className="lg:col-span-5 min-w-0 space-y-5">
            <span className="inline-block rounded-full bg-solar-amber/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-solar-navy">
              Free Site Review &amp; Consultation
            </span>
            <h2
              id="lead-form-heading"
              className="font-heading text-3xl font-extrabold text-solar-navy sm:text-4xl"
            >
              Book Your Free Site Survey &amp; Custom Proposal
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Get a site-specific roof assessment, proposed panel layout,
              component list, and clear quotation from RAAMESHT SOLAR ENERGY.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-eco-emerald shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-solar-navy text-sm">
                    Clear, Transparent Scope
                  </p>
                  <p className="text-xs text-slate-500">
                    Every component, capacity, and documentation step explained
                    in simple language.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <PhoneCall className="h-5 w-5 text-eco-emerald shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-solar-navy text-sm">
                    Direct Vadodara Team Support
                  </p>
                  <p className="text-xs text-slate-500">
                    Speak directly with our local solar coordination team.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-surface p-4 sm:p-8 shadow-sm">
            {lockedEstimate && (
              <div className="mb-5 flex items-start justify-between gap-2.5 rounded-xl border border-eco-emerald/30 bg-eco-emerald/10 px-3.5 py-3 text-xs sm:text-sm">
                <div className="flex items-start gap-2 text-solar-navy min-w-0">
                  <Lock className="h-4 w-4 text-eco-emerald-dark shrink-0 mt-0.5" />
                  <span className="break-words">
                    <strong>
                      {lockedEstimate.result.recommendedKw} kW Estimate Locked
                    </strong>{" "}
                    — Est.{" "}
                    {formatINR(lockedEstimate.result.monthlySavings)}/mo savings
                    attached.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={clearLockedEstimate}
                  aria-label="Clear locked estimate"
                  className="text-slate-500 hover:text-solar-navy shrink-0 p-0.5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {serverResponse?.success ? (
              <div className="rounded-2xl bg-white border border-eco-emerald/30 p-6 sm:p-8 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-eco-emerald/15 text-eco-emerald-dark">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-heading text-2xl font-extrabold text-solar-navy">
                  Site Survey Request Confirmed!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  {serverResponse.message}
                </p>
                {serverResponse.referenceId && (
                  <p className="inline-block rounded-lg bg-slate-100 px-4 py-2 text-xs font-mono font-bold text-solar-navy">
                    Booking Ref: {serverResponse.referenceId}
                  </p>
                )}
                <div className="pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setServerResponse(null)}
                  >
                    Submit Another Request
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-4 sm:space-y-5 w-full min-w-0"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label
                      htmlFor="lead-name"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <Input
                      id="lead-name"
                      placeholder="e.g. Rajesh Patel"
                      className="h-10 w-full max-w-full bg-white"
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="lead-phone"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                    >
                      10-Digit Mobile Number *
                    </label>
                    <Input
                      id="lead-phone"
                      type="tel"
                      placeholder="e.g. 9876543210"
                      className="h-10 w-full max-w-full bg-white"
                      {...register("phone")}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label
                      htmlFor="lead-email"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <Input
                      id="lead-email"
                      type="email"
                      placeholder="you@company.com"
                      className="h-10 w-full max-w-full bg-white"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="lead-city"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                    >
                      City *
                    </label>
                    <select
                      id="lead-city"
                      {...register("city")}
                      className="flex h-10 w-full max-w-full min-w-0 rounded-md border border-input bg-white px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {SITE_CONFIG.serviceCities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    {errors.city && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.city.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label
                      htmlFor="lead-property"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                    >
                      Property Type *
                    </label>
                    <select
                      id="lead-property"
                      {...register("propertyType")}
                      className="flex h-10 w-full max-w-full min-w-0 rounded-md border border-input bg-white px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="residential">Residential Home</option>
                      <option value="commercial">Commercial Building</option>
                      <option value="industrial">
                        Industrial Factory / Shed
                      </option>
                    </select>
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="lead-bill"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                    >
                      Avg. Monthly Bill (₹) *
                    </label>
                    <Input
                      id="lead-bill"
                      type="number"
                      className="h-10 w-full max-w-full bg-white"
                      {...register("monthlyBill", { valueAsNumber: true })}
                    />
                    {errors.monthlyBill && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.monthlyBill.message}
                      </p>
                    )}
                  </div>
                </div>

                {serverResponse && !serverResponse.success && (
                  <p className="rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-700">
                    {serverResponse.message}
                  </p>
                )}

                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full h-auto min-h-12 py-3 px-4 whitespace-normal text-center bg-solar-amber text-solar-navy font-extrabold hover:bg-solar-amber-hover rounded-xl text-sm sm:text-base cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin shrink-0" />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4 shrink-0" />
                      Book Free Site Survey &amp; Get Quote
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}