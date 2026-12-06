"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  Lock,
  MessageCircle,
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
import { Input } from "@/components/ui/input";
import { FadeInUp, MotionButton } from "@/components/ui/MotionPrimitives";

export function LeadCaptureForm() {
  const { lockedEstimate, clearLockedEstimate } = useCalculatorContext();
  const [submitting, setSubmitting] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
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
    }
  }, [lockedEstimate, setValue]);

  const activeServerResponse = lockedEstimate ? null : serverResponse;
  const activeWhatsappUrl = lockedEstimate ? null : whatsappUrl;

  const onSubmit = async (data: LeadFormSchemaType) => {
    setSubmitting(true);
    setServerResponse(null);
    setWhatsappUrl(null);

    const response = await submitLead({
      ...data,
      calculatorSnapshot: lockedEstimate?.result,
      source: lockedEstimate ? "calculator_lock" : "direct_form",
      submittedAt: new Date().toISOString(),
    });

    setSubmitting(false);
    setServerResponse(response);

    if (response.success) {
      const waMessage = [
        `Hello ${SITE_CONFIG.brandName},`,
        `I just submitted a solar site survey request on your website:`,
        ``,
        `Name: ${data.name}`,
        `Phone: ${data.phone}`,
        `City: ${data.city}`,
        `Property Type: ${data.propertyType}`,
        `Monthly Bill: ₹${data.monthlyBill}`,
        response.referenceId ? `Booking Ref: ${response.referenceId}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        waMessage
      )}`;

      setWhatsappUrl(url);
      window.open(url, "_blank", "noopener,noreferrer");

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
          <FadeInUp className="lg:col-span-5 min-w-0 space-y-5">
            <span className="inline-block rounded-full bg-solar-amber/20 border border-solar-amber/30 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-solar-navy">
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
              <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-surface p-3.5 transition-colors hover:border-eco-emerald/35">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-eco-emerald/15 text-eco-emerald">
                  <ShieldCheck className="h-5 w-5" />
                </div>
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
              <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-surface p-3.5 transition-colors hover:border-solar-amber/40">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-solar-amber/15 text-solar-amber-hover">
                  <PhoneCall className="h-5 w-5" />
                </div>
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
          </FadeInUp>

          {/* Right Form Card */}
          <FadeInUp
            delay={0.08}
            className="lg:col-span-7 w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200/90 bg-surface p-4 sm:p-8 shadow-md shadow-slate-200/40"
          >
            {lockedEstimate && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 flex items-start justify-between gap-2.5 rounded-xl border border-eco-emerald/30 bg-eco-emerald/10 px-3.5 py-3 text-xs sm:text-sm"
              >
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
                  className="text-slate-500 hover:text-solar-navy shrink-0 p-0.5 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            )}

            {activeServerResponse?.success && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-eco-emerald/40 bg-eco-emerald/10 p-4"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-eco-emerald-dark shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-solar-navy">
                    <p className="font-bold">
                      Request Confirmed!{" "}
                      {activeServerResponse.referenceId && (
                        <span className="font-mono font-semibold text-slate-700">
                          ({activeServerResponse.referenceId})
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-slate-600">
                      Saved successfully. You can submit another enquiry below
                      anytime.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {activeWhatsappUrl && (
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      href={activeWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-solar-shimmer inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#1ebe5d] transition-colors shadow-xs"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Open WhatsApp
                    </motion.a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setServerResponse(null);
                      setWhatsappUrl(null);
                    }}
                    aria-label="Dismiss confirmation"
                    className="text-slate-500 hover:text-solar-navy p-1 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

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

              {activeServerResponse && !activeServerResponse.success && (
                <p className="rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-700">
                  {activeServerResponse.message}
                </p>
              )}

              <MotionButton
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center min-h-12.5 py-3 px-4 whitespace-normal text-center bg-gradient-to-r from-solar-amber via-amber-400 to-solar-amber text-solar-navy font-extrabold hover:from-amber-400 hover:to-solar-amber rounded-xl text-sm sm:text-base shadow-lg shadow-solar-amber/25 cursor-pointer disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin shrink-0" />
                    Submitting Request...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    Book Free Site Survey &amp; Get Quote
                  </>
                )}
              </MotionButton>
            </form>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
