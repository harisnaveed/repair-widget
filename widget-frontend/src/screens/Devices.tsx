import { useState } from "react";
import { devices } from "../data";
import { DeviceCategoryIcon } from "../icons";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
import type { RepairData } from "../types";

interface DevicesProps {
  repairData: RepairData;
  onDeviceSelect: (device: string) => void;
}

function Devices({ repairData, onDeviceSelect }: DevicesProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const filteredDevices = devices.filter((device) =>
    device.title.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  return (
    <section aria-label="Select device category" className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
          Which device needs repair?
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Select your device category below to get started.
        </p>
      </div>

      <SearchBar
        placeholder="Search devices, e.g. Smartphone"
        value={searchQuery}
        onSearch={setSearchQuery}
      />

      {/* 4. Show empty message or render filteredDevices */}
      {filteredDevices.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No devices found matching &ldquo;{searchQuery}&rdquo;.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {filteredDevices.map((device) => {
            const isSelected = repairData.device === device.title;
            return (
              <Card
                key={device.id}
                className={isSelected ? "select" : ""}
                icon={<DeviceCategoryIcon title={device.title} size={32} />}
                title={device.title}
                onClick={() => onDeviceSelect(device.title)}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Devices;
