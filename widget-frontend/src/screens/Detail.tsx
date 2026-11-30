import type { FormEvent } from "react";
import "./Detail.css";
import { ForwardArrow } from "../icons";
import type { ContactDetails } from "../types";

interface DetailProps {
  details: ContactDetails;
  onDetailsChange: (field: keyof ContactDetails, value: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  setCurrentStep?: (step: number) => void;
}

export function Detail({
  details,
  onDetailsChange,
  onSubmit,
  setCurrentStep,
}: DetailProps) {
  const isDisabled =
    !details.firstName.trim() ||
    !details.lastName.trim() ||
    !details.email.trim() ||
    !details.phone.trim();

  return (
    <section aria-label="Contact details" className="space-y-5">
      <div>
        {setCurrentStep && (
          <button
            type="button"
            onClick={() => setCurrentStep(4)}
            className="mb-2 inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
          >
            <span aria-hidden="true">‹</span>
            <span>Back to Issues</span>
          </button>
        )}

        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
          Your Details
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Enter your contact information to complete your repair request.
        </p>
      </div>

      <form
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
        onSubmit={onSubmit}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <div className="flex flex-col gap-1.5">
            <label
              className="text-xs font-semibold text-slate-700"
              htmlFor="firstName"
            >
              First Name *
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              className="detail-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 hover:border-slate-300"
              placeholder="John"
              value={details.firstName}
              onChange={(e) => onDetailsChange("firstName", e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              className="text-xs font-semibold text-slate-700"
              htmlFor="lastName"
            >
              Last Name *
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              className="detail-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 hover:border-slate-300"
              placeholder="Doe"
              value={details.lastName}
              onChange={(e) => onDetailsChange("lastName", e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              className="text-xs font-semibold text-slate-700"
              htmlFor="email"
            >
              Email *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="detail-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 hover:border-slate-300"
              placeholder="john@example.com"
              value={details.email}
              onChange={(e) => onDetailsChange("email", e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              className="text-xs font-semibold text-slate-700"
              htmlFor="phone"
            >
              Phone *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              className="detail-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 hover:border-slate-300"
              placeholder="+1 (555) 000-0000"
              value={details.phone}
              onChange={(e) => onDetailsChange("phone", e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label
              className="text-xs font-semibold text-slate-700"
              htmlFor="message"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="detail-input min-h-[110px] w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 hover:border-slate-300"
              placeholder="Add any extra notes or details about your device..."
              value={details.message}
              onChange={(e) => onDetailsChange("message", e.target.value)}
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={isDisabled}
            className="detail-submit-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none sm:w-auto"
          >
            <span>Submit Request</span>
            <span className="detail-submit-arrow inline-flex">
              <ForwardArrow size={16} />
            </span>
          </button>
        </div>
      </form>
    </section>
  );
}

export default Detail;
