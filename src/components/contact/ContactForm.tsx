"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, ExternalLink } from "lucide-react";
import { serviceOptions } from "@/data/services";
import {
  buildWhatsAppUrl,
  formatContactInquiryMessage,
} from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  service: serviceOptions[0],
  message: "",
};

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const digits = values.phone.replace(/[^\d]/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone or WhatsApp number.";
  } else if (digits.length < 7) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.service.trim()) {
    errors.service = "Please select a service.";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message =
      "Please share brief project details (at least 10 characters).";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleChange = (field: keyof FormState, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedNotice) {
      setSubmittedNotice(false);
      setPreparedUrl(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedNotice(false);
      setPreparedUrl(null);
      return;
    }

    const formattedMessage = formatContactInquiryMessage(values);
    const whatsappUrl = buildWhatsAppUrl(formattedMessage);

    setPreparedUrl(whatsappUrl);
    setSubmittedNotice(true);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const inputBase =
    "mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-400 transition-colors focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/50";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-navy"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`${inputBase} ${
              errors.name ? "border-red-500" : "border-border"
            }`}
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-navy"
          >
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`${inputBase} ${
              errors.email ? "border-red-500" : "border-border"
            }`}
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-navy"
          >
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+977 98XXXXXXXX"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            className={`${inputBase} ${
              errors.phone ? "border-red-500" : "border-border"
            }`}
          />
          {errors.phone ? (
            <p
              id="contact-phone-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-semibold text-navy"
          >
            Service Interested In <span className="text-red-600">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            value={values.service}
            onChange={(e) => handleChange("service", e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={
              errors.service ? "contact-service-error" : undefined
            }
            className={`${inputBase} ${
              errors.service ? "border-red-500" : "border-border"
            }`}
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p
              id="contact-service-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.service}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-navy"
        >
          Project Details / Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="Tell us briefly about your business, website goals, or questions..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          className={`${inputBase} resize-y ${
            errors.message ? "border-red-500" : "border-border"
          }`}
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {errors.message}
          </p>
        ) : null}
      </div>

      <p className="rounded-xl border border-border bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
        Submitting this form prepares a prefilled inquiry message in WhatsApp.
        Your details are not stored on any server—you can review and manually
        send the message inside WhatsApp.
      </p>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm shadow-whatsapp/25 transition-all duration-200 hover:bg-whatsapp-hover active:scale-[0.99] cursor-pointer"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span>Continue to WhatsApp</span>
      </button>

      {submittedNotice && preparedUrl ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-teal/30 bg-teal-soft/60 p-4 text-sm text-navy"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-teal"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">
                Your WhatsApp inquiry message is ready.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-body">
                WhatsApp has been opened in a new tab with your message
                prefilled. Please review and send it manually to complete your
                inquiry. If the tab was blocked by your browser, use the link
                below:
              </p>
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-teal underline underline-offset-4 hover:text-navy"
              >
                <span>Open prefilled WhatsApp message</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </form>
  );
}
