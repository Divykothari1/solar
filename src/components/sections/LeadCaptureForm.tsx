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
      city: "Ahmedabad",
    },
  });

  // Auto-populate form when user clicks "Lock In This Estimate" in Calculator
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
      className="bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Persuasion Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block rounded-full bg-solar-amber/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-solar-navy">
              Free Engineering Consultation
            </span>
            <h2
              id="lead-form-heading"
              className="font-heading text-3xl font-extrabold text-solar-navy sm:text-4xl"
            >
              Book Your Free 3D Site Survey &amp; Custom Quote
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Get an exact roof shadow report, Tier-1 equipment bill of
              materials, and confirmed subsidy eligibility—with zero obligation.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-eco-emerald shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-solar-navy text-sm">
                    100% Transparent Pricing
                  </p>
                  <p className="text-xs text-slate-500">
                    No hidden DISCOM or liaisoning charges.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <PhoneCall className="h-5 w-5 text-eco-emerald shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-solar-navy text-sm">
                    2-Hour Engineer Callback
                  </p>
                  <p className="text-xs text-slate-500">
                    Talk directly to a solar design engineer, not a call center.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-surface p-6 sm:p-8 shadow-sm">
            {/* Locked Estimate Banner */}
            {lockedEstimate && (
              <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-eco-emerald/30 bg-eco-emerald/10 px-4 py-3 text-sm">
                <div className="flex items-center gap-2.5 text-solar-navy">
                  <Lock className="h-4 w-4 text-eco-emerald-dark shrink-0" />
                  <span>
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
                  className="text-slate-500 hover:text-solar-navy"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {serverResponse?.success ? (
              <div className="rounded-2xl bg-white border border-eco-emerald/30 p-8 text-center space-y-4">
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
                className="space-y-5"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <Input
                      id="lead-name"
                      placeholder="e.g. Rajesh Patel"
                      className="bg-white"
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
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
                      className="bg-white"
                      {...register("phone")}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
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
                      className="bg-white"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-city"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                    >
                      City *
                    </label>
                    <select
                      id="lead-city"
                      {...register("city")}
                      className="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lead-property"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                    >
                      Property Type *
                    </label>
                    <select
                      id="lead-property"
                      {...register("propertyType")}
                      className="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="residential">Residential Home</option>
                      <option value="commercial">Commercial Building</option>
                      <option value="industrial">Industrial Factory / Shed</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-bill"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                    >
                      Avg. Monthly Bill (₹) *
                    </label>
                    <Input
                      id="lead-bill"
                      type="number"
                      className="bg-white"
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
                  className="w-full bg-solar-amber text-solar-navy font-extrabold hover:bg-solar-amber-hover h-12 rounded-xl text-base"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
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