import { useState } from "react";
import ProgressStepBar from "./ProgressStepBar";
import { IssuesIcon } from "../icons";

interface HeaderProps {
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export function Header({ currentStep, onStepClick }: HeaderProps) {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <div className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3.5 sm:px-6 lg:flex-nowrap lg:px-8">
        {/* Left: Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/25">
            <IssuesIcon size={18} />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            RepairWidget
          </span>
        </div>

        {/* Center: Progress Step Bar */}
        <div className="order-last w-full border-t border-slate-100 pt-2.5 lg:order-none lg:w-auto lg:flex-1 lg:border-t-0 lg:pt-0">
          <ProgressStepBar
            currentStep={currentStep}
            onStepClick={onStepClick}
          />
        </div>

        {/* Right: Need help? */}
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setShowHelp((prev) => !prev)}
            className="cursor-pointer rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Need help?
          </button>

          {showHelp && (
            <div
              role="dialog"
              aria-label="Help information"
              className="absolute right-0 top-full z-40 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-lg"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                Repair Support
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Select your device, brand, model, and issue to request a free
                repair estimate. Need assistance? Call{" "}
                <span className="font-semibold text-slate-900">
                  +1 (555) 000-0000
                </span>
                .
              </p>
              <button
                type="button"
                onClick={() => setShowHelp(false)}
                className="mt-2.5 text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
