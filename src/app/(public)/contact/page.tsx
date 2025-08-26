"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { useState } from "react";

type ContactForm = {
  name: string;
  phone: string;
  message: string;
  _gotcha?: string; // honeypot
};

const FORMSPREE_ENDPOINT = `https://formspree.io/f/xwpneadp`;

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>();
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  const onSubmit = async (data: ContactForm) => {
    setStatus("idle");
    if (!FORMSPREE_ENDPOINT) {
      console.error("Missing NEXT_PUBLIC_FORMSPREE_FORM_ID");
      setStatus("error");
      return;
    }

    // If honeypot filled → likely bot; silently succeed
    if (data._gotcha) {
      setStatus("ok");
      reset();
      return;
    }

    try {
      const res = await fetch("https://formspree.io/f/xwpneadp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          message: data.message,
          _subject: "Falano News: New Contact Submission",
          _language: "ne", // Nepali hint
        }),
      });

      if (res.ok) {
        setStatus("ok");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="mx-auto w-[80%] px-4">
      <section className="max-w-3xl">
        <h1 className="text-3xl font-bold md:text-4xl">सम्पर्क</h1>

        {/* Contact Info */}
        <div className="mt-8 grid gap-6 rounded-xl border p-6 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              ठेगाना
            </h2>
            <p className="mt-2 text-neutral-800">नयाँबजार–९, पोखरा, नेपाल</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              फोन नम्बर
            </h2>
            <p className="mt-2">
              <a
                href="tel:+9779856021253"
                className="font-medium text-blue-600 hover:underline"
              >
                9856021253
              </a>
              <span className="block text-sm text-neutral-600">
                जानकारीका लागि सम्पर्क गर्नुहोस्।
              </span>
            </p>
          </div>

          <div className="sm:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              सामाजिक सञ्जाल
            </h2>
            <div className="mt-3 flex gap-3">
              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded border px-3 py-2 text-sm hover:bg-neutral-50"
              >
                फेसबुक
              </a>
              <a
                href="https://www.youtube.com/@falanonews8135"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded border px-3 py-2 text-sm hover:bg-neutral-50"
              >
                युट्युब
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form (Formspree) */}
        <div className="mt-10 rounded-xl border p-6">
          <h2 className="text-lg font-semibold">हामीलाई म्यासेज पठाउनुहोस्।</h2>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-6 space-y-5"
            noValidate
          >
            {/* Honeypot (hidden) */}
            <input
              type="text"
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
              className="hidden"
              {...register("_gotcha")}
            />

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-neutral-700">
                नाम
              </label>
              <input
                type="text"
                {...register("name", { required: "नाम आवश्यक छ" })}
                className="mt-1 w-full rounded border px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="तपाईँको नाम"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-neutral-700">
                फोन
              </label>
              <input
                type="tel"
                {...register("phone", {
                  required: "फोन नम्बर आवश्यक छ",
                  pattern: {
                    value: /^[0-9]+$/,
                    message: "मान्य फोन नम्बर दिनुहोस्",
                  },
                })}
                className="mt-1 w-full rounded border px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="९८५६०२१२५३"
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.phone.message}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-neutral-700">
                तपाईंको समस्या / सन्देश
              </label>
              <textarea
                rows={4}
                {...register("message", { required: "सन्देश आवश्यक छ" })}
                className="mt-1 w-full resize-y rounded border px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="तपाईंको सन्देश यहाँ लेख्नुहोस्…"
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
            >
              {isSubmitting ? "पठाउँदै..." : "पठाउनुहोस् "}
            </button>

            {status === "ok" && (
              <p className="mt-2 text-sm text-green-600">
                धन्यवाद! तपाईंको सन्देश प्राप्त भयो।
              </p>
            )}
            {status === "error" && (
              <p className="mt-2 text-sm text-red-600">
                क्षमा गर्नुहोस्—सन्देश पठाउन सकेनौं। पछि फेरि प्रयास गर्नुहोस्।
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
