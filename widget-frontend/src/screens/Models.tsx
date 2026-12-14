import { useState } from "react";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
import { ModelIcon } from "../icons";
import { useModels } from "../hooks/useModels";
import type { ModelItem, RepairData } from "../types";

interface ModelsProps {
  repairData: RepairData;
  onModelSelect: (model: ModelItem) => void;
  setCurrentStep: (step: number) => void;
}

function Models({ repairData, onModelSelect, setCurrentStep }: ModelsProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: models = [],
    isLoading,
    error,
    refetch,
  } = useModels(repairData.deviceId, repairData.brandId);

  const afterSearchModels = models.filter((model) =>
    model.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  const contextLabel = [repairData.device, repairData.brand]
    .filter(Boolean)
    .join(" - ");

  return (
    <section aria-label="Select a model" className="space-y-5">
      <div>
        <button
          type="button"
          onClick={() => setCurrentStep(2)}
          className="mb-2 inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
        >
          <span aria-hidden="true">‹</span>
          <span>Back to Brands</span>
        </button>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
          Which model do you have?
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Select your specific device model below.
        </p>
      </div>

      <SearchBar
        placeholder="Search models, e.g. iPhone 15"
        contextLabel={contextLabel || null}
        value={searchQuery}
        onSearch={setSearchQuery}
      />

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-37 animate-pulse rounded-2xl border border-slate-200 bg-white/70"
            />
          ))}
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50/70 p-6 text-center"
        >
          <p className="text-sm font-semibold text-red-700">
            {error instanceof Error ? error.message : "Something went wrong"}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-3 cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      ) : models.length === 0 ? (
        <div
          className="flex flex-col items-center rounded-2xl border border-dashed border-blue-200 bg-white px-6 py-10 text-center shadow-xs"
          role="status"
        >
          <span
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600"
            aria-hidden="true"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </span>
          <h3 className="mt-3 text-base font-semibold text-slate-900">
            No Models Found
          </h3>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            We couldn&apos;t find any models for{" "}
            <strong className="text-slate-700">
              {repairData.brand ?? "this brand"}
            </strong>{" "}
            <strong className="text-slate-700">
              {repairData.device ?? "device"}
            </strong>
            .
          </p>
          <button
            type="button"
            onClick={() => setCurrentStep(2)}
            className="mt-4 cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Choose Another Brand
          </button>
        </div>
      ) : afterSearchModels.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No models found matching &ldquo;{searchQuery}&rdquo;.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {afterSearchModels.map((model) => {
            const isSelected = repairData.model === model.name;
            return (
              <Card
                key={model._id}
                className={isSelected ? "select" : ""}
                icon={<ModelIcon size={28} />}
                title={model.name}
                onClick={() => onModelSelect(model)}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Models;
