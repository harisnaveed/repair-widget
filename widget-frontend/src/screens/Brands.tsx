import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
// import { brands } from "../data";
import { BrandIcon } from "../icons";
import { apiFetch } from "../services/api";
import type { BrandItem, RepairData } from "../types";

interface BrandsProps {
  repairData: RepairData;
  onBrandSelect: (brand: string) => void;
  setCurrentStep: (step: number) => void;
}

interface BrandsResponse {
  success: boolean;
  count: number;
  data: BrandItem[];
}

function Brands({ repairData, onBrandSelect, setCurrentStep }: BrandsProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: brands = [],
    isPending,
    isError,
    error,
    refetch,
  } = useQuery<BrandItem[]>({
    // Cache is keyed per deviceId!
    queryKey: ["brands", repairData.deviceId],

    // Fetch using your apiFetch helper and return the array (.data)
    queryFn: async () => {
      const res: BrandsResponse = await apiFetch(
        `/brands/${repairData.deviceId}`,
      );
      return res.data ?? [];
    },

    // Only run this query if a deviceId is actually selected
    enabled: Boolean(repairData.deviceId),
  });

  const filteredBrands = brands.filter((brand) =>
    brand.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );
  return (
    <section aria-label="Select a brand" className="space-y-5">
      <div>
        <button
          type="button"
          onClick={() => setCurrentStep(1)}
          className="mb-2 inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
        >
          <span aria-hidden="true">‹</span>
          <span>Back to Devices</span>
        </button>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
          Which brand is your {repairData.device ?? "device"}?
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Choose the manufacturer of your device below.
        </p>
      </div>

      <SearchBar
        placeholder="Search brands, e.g. Apple"
        contextLabel={repairData.device}
        value={searchQuery}
        onSearch={setSearchQuery}
      />

      {isPending ? (
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-37 animate-pulse rounded-2xl border border-slate-200 bg-white/70"
            />
          ))}
        </div>
      ) : isError ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50/70 p-6 text-center"
        >
          <p className="text-sm font-semibold text-red-700">
            {error instanceof Error ? error.message : "Failed to load brands"}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-3 cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      ) : filteredBrands.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          {searchQuery
            ? `No brands found matching "${searchQuery}".`
            : `No brands available for ${repairData.device ?? "this device"}.`}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {filteredBrands.map((brand) => {
            const isSelected = repairData.brand === brand.name;
            return (
              <Card
                key={brand._id}
                className={isSelected ? "select" : ""}
                icon={<BrandIcon size={28} />}
                title={brand.name}
                onClick={() => onBrandSelect(brand.name)}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Brands;
