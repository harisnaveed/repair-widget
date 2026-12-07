import { useEffect, useState } from "react";
// import { devices } from "../data";
import { DeviceCategoryIcon } from "../icons";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
import type { DeviceItem, RepairData } from "../types";

interface DevicesProps {
  repairData: RepairData;
  onDeviceSelect: (device: DeviceItem) => void;
}

function Devices({ repairData, onDeviceSelect }: DevicesProps) {
  const [devices, setDevices] = useState<DeviceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const loadDevices = async () => {
      try {
        const baseUrl = import.meta.env.VITE_API_URL;

        // Temporary delay to inspect the loading skeleton
        // await new Promise((resolve) => setTimeout(resolve, 5000));

        const response = await fetch(`${baseUrl}/devices`);

        // fetch() does not throw on 404/500 errors, so check response.ok manually
        if (!response.ok) {
          throw new Error(
            `Failed to fetch devices (Status: ${response.status})`,
          );
        }

        const result = await response.json();
        setDevices(result.data ?? []);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setIsLoading(false);
      }
    };

    loadDevices();
  }, [retryCount]);

  const handleRetry = () => {
    setIsLoading(true);
    setError(null);
    setRetryCount((prev) => prev + 1);
  };

  // Filter using device.name (from MongoDB)
  const filteredDevices = devices.filter((device) =>
    device.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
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
          <p className="text-sm font-semibold text-red-700">{error}</p>
          <button
            type="button"
            onClick={handleRetry}
            className="mt-3 cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      ) : filteredDevices.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          {searchQuery
            ? `No devices found matching "${searchQuery}".`
            : "No active devices found."}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {filteredDevices.map((device) => {
            const isSelected = repairData.deviceId === device._id;
            return (
              <Card
                key={device._id}
                className={isSelected ? "select" : ""}
                icon={<DeviceCategoryIcon title={device.name} size={32} />}
                title={device.name}
                onClick={() => onDeviceSelect(device)}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Devices;
