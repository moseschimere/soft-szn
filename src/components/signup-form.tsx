"use client";

import { useState, useEffect } from "react";
import { z } from "zod";
import PhoneInput, {
  isValidPhoneNumber,
  type Country,
} from "react-phone-number-input";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { AGE_RANGES, INSTAGRAM_URL, TIKTOK_URL } from "@/lib/constants";

const signupSchema = z.object({
  full_name: z.string().trim().min(1, "Full name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  city: z.string().trim().max(100).optional().or(z.literal("")),
  telephone: z.string().optional().or(z.literal("")),
  age_range: z.string().min(1, "Please select your age range"),
});

type SignupData = z.infer<typeof signupSchema>;

const INPUT_CLASS =
  "w-full px-4 py-3.5 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all duration-200";

export function SignupForm() {
  const [formData, setFormData] = useState<SignupData>({
    full_name: "",
    email: "",
    city: "",
    telephone: "",
    age_range: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof SignupData, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [detectedCountry, setDetectedCountry] = useState<Country | undefined>(
    undefined,
  );

  useEffect(() => {
    fetch("https://ip2c.org/s")
      .then((res) => res.text())
      .then((data) => {
        const parts = data.split(";");
        if (parts[0] === "1" && parts[1]?.length === 2) {
          setDetectedCountry(parts[1] as Country);
        }
      })
      .catch(() => {});
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof SignupData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    const result = signupSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof SignupData, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof SignupData;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    if (formData.telephone && !isValidPhoneNumber(formData.telephone)) {
      setErrors((prev) => ({
        ...prev,
        telephone: "Please enter a valid phone number for the selected country.",
      }));
      return;
    }

    setLoading(true);
    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        full_name: result.data.full_name,
        email: result.data.email,
        city: result.data.city || undefined,
        telephone: result.data.telephone || undefined,
        age_range: result.data.age_range,
      }),
    });

    setLoading(false);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      setSubmitError(err?.error || "Something went wrong. Please try again.");
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-8 space-y-4">
        <CheckCircle2 className="w-12 h-12 text-primary mx-auto" />
        <h3 className="text-xl font-semibold">You&apos;re on the list</h3>
        <p className="text-muted-foreground">
          See you in Malta. We&apos;ll be in touch soon. ☀️
        </p>
        <div className="flex flex-col items-center gap-2 mt-2">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline underline-offset-4"
          >
            Follow @softszncollective on Instagram
          </a>
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline underline-offset-4"
          >
            Follow @softszncollective on TikTok
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="full_name"
            className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2"
          >
            Full Name *
          </label>
          <input
            id="full_name"
            type="text"
            name="full_name"
            placeholder="e.g. John Smith"
            value={formData.full_name}
            onChange={handleChange}
            aria-required="true"
            className={INPUT_CLASS}
          />
          {errors.full_name && (
            <p className="text-destructive text-xs mt-1.5">
              {errors.full_name}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2"
          >
            Email *
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            aria-required="true"
            className={INPUT_CLASS}
          />
          {errors.email && (
            <p className="text-destructive text-xs mt-1.5">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="city"
            className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2"
          >
            City
          </label>
          <input
            id="city"
            type="text"
            name="city"
            placeholder="Where are you based?"
            value={formData.city}
            onChange={handleChange}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
            Phone
          </label>
          <PhoneInput
            international
            defaultCountry={detectedCountry}
            flagComponent={() => null}
            countrySelectProps={{ unicodeFlags: false }}
            internationalIcon={() => null}
            value={formData.telephone}
            onChange={(value) => {
              setFormData((prev) => ({ ...prev, telephone: value || "" }));
              if (errors.telephone) {
                setErrors((prev) => ({ ...prev, telephone: undefined }));
              }
            }}
            className={`phone-input-custom ${INPUT_CLASS}`}
            inputMode="tel"
          />
          {errors.telephone && (
            <p className="text-destructive text-xs mt-1.5">
              {errors.telephone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
        <div>
          <label
            htmlFor="age_range"
            className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2"
          >
            Age Range *{" "}
            <span className="normal-case tracking-normal text-muted-foreground/60">
              (events are 23+)
            </span>
          </label>
          <select
            id="age_range"
            name="age_range"
            value={formData.age_range}
            onChange={handleChange}
            aria-required="true"
            className={INPUT_CLASS}
          >
            <option value="" disabled>
              Select
            </option>
            {AGE_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.age_range && (
            <p className="text-destructive text-xs mt-1.5">
              {errors.age_range}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 transition-all duration-200 disabled:opacity-60 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Get Early Access
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {submitError && (
        <p className="text-destructive text-sm text-center">{submitError}</p>
      )}
    </form>
  );
}
