"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, AlertCircle, Phone } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";
import { track } from "@/lib/analytics";

const schema = z.object({
  name: z.string().min(1, "Please enter your name").max(120),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .max(40)
    .regex(/^[0-9\s().+\-]+$/, "Use digits, spaces, and ( ) + -"),
  email: z
    .string()
    .email("Enter a valid email")
    .max(160)
    .optional()
    .or(z.literal("")),
  location: z.string().max(160).optional().or(z.literal("")),
  service: z.string().min(1, "Pick a service"),
  message: z.string().max(2000).optional().or(z.literal("")),
  // honeypot — must stay empty
  website: z.string().max(0).optional().or(z.literal("")),
});

type FormData = z.infer<typeof schema>;

const SERVICE_OPTIONS = [
  { value: "", label: "Select a service…" },
  { value: "ac-repair", label: "AC Repair" },
  { value: "ac-install", label: "AC Install / Replacement" },
  { value: "heating", label: "Heating / Furnace" },
  { value: "commercial-hvac", label: "Commercial HVAC" },
  { value: "refrigeration", label: "Commercial Refrigeration" },
  { value: "mini-split", label: "Mini Split / Ductless" },
  { value: "duct-cleaning", label: "Duct Cleaning / Air Quality" },
  { value: "maintenance", label: "Tune-Up / Maintenance" },
  { value: "other", label: "Something else" },
];

export function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const onSubmit = async (data: FormData) => {
    if (data.website) return; // honeypot tripped
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      track("form_submit_contact", { service: data.service });
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border-2 border-fire-500 bg-fire-500/[0.06] p-8 text-center"
      >
        <CheckCircle2
          className="mx-auto h-12 w-12 text-fire-600"
          aria-hidden="true"
        />
        <h3 className="mt-4 font-display text-2xl font-bold text-ink">
          Thanks — we&apos;ve got it.
        </h3>
        <p className="mt-3 text-graphite">
          {/* [PLACEHOLDER: confirm callback window with Adam] */}
          We&apos;ll call you back within one business hour during normal hours.
          Need it sooner?
        </p>
        <a
          href={`tel:${BUSINESS.phoneRaw}`}
          className="mt-4 inline-flex items-center gap-2 text-base font-semibold text-fire-700 hover:text-fire-600"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call us directly at {BUSINESS.phone}
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-bone/60 md:p-8"
    >
      {/* honeypot — visually hidden, must stay empty */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website-honeypot">Leave this empty</label>
        <input
          id="website-honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <Input
        label="Name"
        type="text"
        autoComplete="name"
        required
        error={errors.name?.message}
        {...register("name")}
      />
      <Input
        label="Phone"
        type="tel"
        autoComplete="tel"
        required
        hint="We'll call back at this number"
        error={errors.phone?.message}
        {...register("phone")}
      />
      <Input
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <Input
        label="Address or ZIP"
        type="text"
        autoComplete="postal-code"
        hint="Helps us route the closest technician"
        error={errors.location?.message}
        {...register("location")}
      />
      <Input
        as="select"
        label="Service needed"
        required
        options={SERVICE_OPTIONS}
        error={errors.service?.message}
        {...register("service")}
      />
      <Input
        as="textarea"
        label="Tell us what's going on"
        rows={4}
        error={errors.message?.message}
        {...register("message")}
      />

      <Button
        type="submit"
        variant="fire"
        size="lg"
        fullWidth
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending…" : "Request My Quote"}
      </Button>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-fire-700 bg-fire-500/[0.06] p-4 text-sm text-fire-700"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>
            Something went wrong sending your message. Please call us directly at{" "}
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="font-semibold underline"
            >
              {BUSINESS.phone}
            </a>
            .
          </p>
        </div>
      )}

      <p className="text-xs leading-relaxed text-muted">
        By submitting, you agree to be contacted about your service request. We don&apos;t
        share your info. See our{" "}
        <a href="/privacy" className="underline hover:text-fire-700">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
