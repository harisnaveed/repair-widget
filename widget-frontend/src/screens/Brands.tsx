import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
// import { brands } from "../data";
import { BrandIcon } from "../icons";
import type { BrandItem, RepairData } from "../types";

interface BrandsProps {
  repairData: RepairData;
  onBrandSelect: (brand: string) => void;
  setCurrentStep: (step: number) => void;
}

function Brands({ repairData, onBrandSelect, setCurrentStep }: BrandsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const filteredBrands = brands.filter((brand) =>
    brand.title.toLowerCase().includes(searchQuery.trim().toLowerCase()),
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

      {filteredBrands.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No brands found matching &ldquo;{searchQuery}&rdquo;.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {filteredBrands.map((brand) => {
            const isSelected = repairData.brand === brand.title;
            return (
              <Card
                key={brand.id}
                className={isSelected ? "select" : ""}
                icon={<BrandIcon size={28} />}
                title={brand.title}
                onClick={() => onBrandSelect(brand.title)}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Brands;
