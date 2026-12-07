import { useState, type FormEvent } from "react";
import "./App.css";
import Header from "./components/Header";
import Brands from "./screens/Brands";
import Devices from "./screens/Devices";
import Models from "./screens/Models";
import Issues from "./screens/Issues";
import SidebarCart from "./components/SidebarCart";
import Detail from "./screens/Detail";
import type { ContactDetails, RepairData, DeviceItem } from "./types";

function App() {
  const [repairData, setRepairData] = useState<RepairData>({
    deviceId: null,
    device: null,
    brand: null,
    model: null,
    issues: [],
  });

  const [currentStep, setCurrentStep] = useState<number>(1);

  const [details, setDetails] = useState<ContactDetails>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSetCurrentStep = (step: number) => {
    setCurrentStep(step);
  };

  const handleDeviceSelect = (device: DeviceItem) => {
  setRepairData((prev) => {
    const isSame = prev.deviceId === device._id;
    return {
      ...prev,
      deviceId: isSame ? null : device._id,
      device: isSame ? null : device.name,
      brand: null,
      model: null,
      issues: [],
    };
  });
};

  const handleBrandSelect = (brand: string) => {
    setRepairData((prev) => ({
      ...prev,
      brand: prev.brand === brand ? null : brand,
      model: null,
      issues: [],
    }));
  };

  const handleModelSelect = (model: string) => {
    setRepairData((prev) => ({
      ...prev,
      model: prev.model === model ? null : model,
      issues: [],
    }));
  };

  const handleIssuesSelect = (issue: string) => {
    setRepairData((prev) => {
      const alreadySelected = prev.issues.includes(issue);
      return {
        ...prev,
        issues: alreadySelected
          ? prev.issues.filter((item) => item !== issue)
          : [...prev.issues, issue],
      };
    });
  };

  const handleRemoveItem = (key: string) => {
    if (key === "device") {
      setRepairData({ deviceId: null, device: null, brand: null, model: null, issues: [] });
      handleSetCurrentStep(1);
    } else if (key === "brand") {
      setRepairData((prev) => ({
        ...prev,
        brand: null,
        model: null,
        issues: [],
      }));
      handleSetCurrentStep(2);
    } else if (key === "model") {
      setRepairData((prev) => ({ ...prev, model: null, issues: [] }));
      handleSetCurrentStep(3);
    } else if (key === "issues") {
      setRepairData((prev) => ({ ...prev, issues: [] }));
      handleSetCurrentStep(4);
    }
  };

  const handleDetailsChange = (field: keyof ContactDetails, value: string) => {
    setDetails((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const orderPayload = {
      ...repairData,
      ...details,
    };

    console.log("Submitted Order:", orderPayload);
    // call api here
  };

  return (
    <div className="min-h-screen bg-[#f4f6fa] text-slate-900 flex flex-col">
      <Header
        currentStep={currentStep}
        onStepClick={(step) => {
          if (step < currentStep) {
            handleSetCurrentStep(step);
          }
        }}
      />

      <div className="app-split-shell flex w-full flex-1 flex-col lg:flex-row">
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {currentStep === 1 && (
            <Devices
              repairData={repairData}
              onDeviceSelect={handleDeviceSelect}
            />
          )}

          {currentStep === 2 && (
            <Brands
              repairData={repairData}
              onBrandSelect={handleBrandSelect}
              setCurrentStep={handleSetCurrentStep}
            />
          )}

          {currentStep === 3 && (
            <Models
              repairData={repairData}
              onModelSelect={handleModelSelect}
              setCurrentStep={handleSetCurrentStep}
            />
          )}

          {currentStep === 4 && (
            <Issues
              repairData={repairData}
              onIssuesSelect={handleIssuesSelect}
              setCurrentStep={handleSetCurrentStep}
            />
          )}

          {currentStep === 5 && (
            <Detail
              details={details}
              onDetailsChange={handleDetailsChange}
              onSubmit={handleSubmit}
              setCurrentStep={handleSetCurrentStep}
            />
          )}
        </main>

        <div className="w-full shrink-0 border-t border-slate-200 bg-white lg:w-90 lg:border-t-0 lg:border-l xl:w-100">
          <div className="lg:sticky lg:top-16.25 lg:h-[calc(100vh-65px)] lg:overflow-y-auto">
            <SidebarCart
              repairData={repairData}
              currentStep={currentStep}
              setCurrentStep={handleSetCurrentStep}
              removeItem={handleRemoveItem}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
