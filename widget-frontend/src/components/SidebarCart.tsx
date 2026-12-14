import "./SidebarCart.css";
import {
  BackArrow,
  BrandIcon,
  CrossIcon,
  DeviceIcon,
  ForwardArrow,
  IssuesIcon,
  ModelIcon,
  PlusIcon,
  QuoteIcon,
} from "../icons";
import type { RepairData } from "../types";

interface SidebarCartProps {
  repairData: RepairData;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  removeItem: (key: string) => void;
}

export function SidebarCart({
  repairData,
  currentStep,
  setCurrentStep,
  removeItem,
}: SidebarCartProps) {
  const isDisabled =
    (currentStep === 1 && !repairData.device) ||
    (currentStep === 2 && !repairData.brand) ||
    (currentStep === 3 && !repairData.model) ||
    (currentStep === 4 && repairData.issues.length === 0);

  const nextButtonLabels: Record<number, string> = {
    1: "Next: Choose Brand",
    2: "Next: Choose Model",
    3: "Next: Choose Issues",
    4: "Next: Enter Details",
  };

  const stepTips: Record<number, string> = {
    1: "Select your device category first so we can show compatible brands and models.",
    2: "Choose your device manufacturer to narrow down exact models.",
    3: "Select your exact model for the most accurate repair options.",
    4: "You can select more than one issue, such as a cracked screen and a battery replacement.",
    5: "Review your selections above and submit your details for a fast repair quote.",
  };

  const selectionItems = [
    {
      key: "device",
      label: "Device type",
      value: repairData.device,
      icon: <DeviceIcon size={18} />,
      step: 1,
    },
    {
      key: "brand",
      label: "Brand",
      value: repairData.brand,
      icon: <BrandIcon size={18} />,
      step: 2,
    },
    {
      key: "model",
      label: "Model",
      value: repairData.model,
      icon: <ModelIcon size={18} />,
      step: 3,
    },
    {
      key: "issues",
      label: "Issue",
      value: repairData.issues.length > 0 ? repairData.issues.join(", ") : null,
      icon: <IssuesIcon size={18} />,
      step: 4,
    },
    {
      key: "details",
      label: "Details",
      value: currentStep === 5 ? "Entering contact details" : null,
      icon: <QuoteIcon size={18} />,
      step: 5,
    },
  ];

  const selectedCount = [
    repairData.device,
    repairData.brand,
    repairData.model,
    repairData.issues.length > 0 ? "issues" : null,
  ].filter(Boolean).length;

  const filledItems = selectionItems.filter((item) => Boolean(item.value));

  // Show the immediate next unselected step with the dashed "+" icon box
  const nextPendingItem = selectionItems.find(
    (item) => !item.value && item.step <= currentStep + 1,
  );

  return (
    <aside
      aria-label="Repair selection cart"
      className="flex h-full flex-col justify-between bg-white p-5 sm:p-6 lg:p-7"
    >
      <div>
        {/* Header */}
        <div className="flex items-center gap-2.5">
          <h2 className="m-0 text-lg font-bold tracking-tight text-slate-900">
            Your repair
          </h2>
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-blue-600 px-1.5 text-xs font-bold text-white">
            {selectedCount}
          </span>
        </div>
        <p className="mt-1 text-xs text-slate-400">
          Your selections appear here as you go.
        </p>

        {/* Selections & "Choose in the next step" list */}
        <div className="mt-5 divide-y divide-slate-100 border-t border-slate-100">
          {filledItems.map((item) => (
            <div
              key={item.key}
              className="flex items-start justify-between gap-3 py-3.5"
            >
              <div className="flex min-w-0 items-start gap-3">
                <div
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600"
                  aria-hidden="true"
                >
                  {item.icon}
                </div>

                <div className="min-w-0">
                  <span className="block text-xs font-medium text-slate-400">
                    {item.label}
                  </span>

                  {item.step === 4 ? (
                    <ul className="mt-1 space-y-1 p-0 list-none">
                      {repairData.issues.map((issue) => (
                        <li
                          key={issue}
                          className="flex items-start gap-2 text-xs font-semibold leading-snug text-slate-900"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                            aria-hidden="true"
                          />
                          <span>{issue}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="mt-0.5 block truncate text-sm font-semibold text-slate-900">
                      {item.value}
                    </span>
                  )}
                </div>
              </div>

              {item.key !== "details" && (
                <button
                  type="button"
                  onClick={() => removeItem(item.key)}
                  aria-label={`Remove ${item.label.toLowerCase()}`}
                  className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                >
                  <CrossIcon size={15} />
                </button>
              )}
            </div>
          ))}

          {nextPendingItem && (
            <div className="flex items-center gap-3 py-3.5">
              <div
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-dashed border-slate-300 text-slate-400"
                aria-hidden="true"
              >
                <PlusIcon size={16} />
              </div>

              <div className="min-w-0">
                <span className="block text-xs font-medium text-slate-400">
                  {nextPendingItem.label}
                </span>
                <span className="mt-0.5 block text-sm font-medium text-slate-700">
                  {nextPendingItem.step <= currentStep
                    ? `Select ${nextPendingItem.label.toLowerCase()} from the list`
                    : "Choose in the next step"}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Tip & Navigation Buttons */}
      <div className="mt-6 space-y-3 pt-4">
        <div className="rounded-xl bg-slate-100/90 px-3.5 py-3 text-xs leading-relaxed text-slate-500">
          {stepTips[currentStep]}
        </div>

        {currentStep !== 5 && (
          <button
            type="button"
            disabled={isDisabled}
            onClick={() => setCurrentStep(Math.min(currentStep + 1, 5))}
            className="sidebar-cart-next-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300/80 disabled:text-white disabled:shadow-none"
          >
            <span>{nextButtonLabels[currentStep] ?? "Next Step"}</span>
            <ForwardArrow size={16} />
          </button>
        )}

        {currentStep > 1 && (
          <button
            type="button"
            onClick={() => setCurrentStep(Math.max(currentStep - 1, 1))}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            <BackArrow size={15} />
            <span>Back</span>
          </button>
        )}
      </div>
    </aside>
  );
}

export default SidebarCart;
