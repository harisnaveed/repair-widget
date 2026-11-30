import "./ProgressStepBar.css";
import { CheckIcon } from "../icons";

interface ProgressStepBarProps {
  currentStep: number;
  onStepClick?: (step: number) => void;
}

const steps = [
  { number: 1, label: "Device" },
  { number: 2, label: "Brand" },
  { number: 3, label: "Model" },
  { number: 4, label: "Issue" },
  { number: 5, label: "Details" },
];

function ProgressStepBar({ currentStep, onStepClick }: ProgressStepBarProps) {
  function getStatus(stepNumber: number) {
    if (stepNumber < currentStep) return "done";
    if (stepNumber === currentStep) return "currently";
    return "upcoming";
  }

  return (
    <nav aria-label="Repair progress" className="w-full">
      <ol className="flex items-center justify-center gap-1.5 sm:gap-2.5 md:gap-3">
        {steps.map((step, index) => {
          const status = getStatus(step.number);
          const isDone = status === "done";
          const isCurrent = status === "currently";
          const isClickable = isDone && Boolean(onStepClick);

          return (
            <li key={step.number} className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3">
              <button
                type="button"
                onClick={() => isClickable && onStepClick?.(step.number)}
                disabled={!isClickable}
                className={`group flex items-center gap-1.5 sm:gap-2 rounded-lg py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isClickable ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <span
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all ${
                    isDone
                      ? "bg-blue-600 text-white shadow-xs group-hover:bg-blue-700"
                      : isCurrent
                        ? "progress-step-circle-active border-2 border-blue-600 bg-white text-blue-600"
                        : "bg-slate-200/80 text-slate-500"
                  }`}
                >
                  {isDone ? <CheckIcon size={13} /> : step.number}
                </span>

                <span
                  className={`text-xs sm:text-sm whitespace-nowrap transition-colors ${
                    isCurrent
                      ? "inline font-semibold text-blue-600"
                      : isDone
                        ? "hidden md:inline font-medium text-slate-800 group-hover:text-blue-600"
                        : "hidden md:inline font-medium text-slate-500"
                  }`}
                >
                  {step.label}
                </span>
              </button>

              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`h-[1.5px] w-4 sm:w-7 md:w-9 rounded-full transition-colors ${
                    isDone ? "bg-blue-600" : "bg-slate-200"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default ProgressStepBar;
