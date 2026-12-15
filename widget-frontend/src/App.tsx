import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import "./App.css";
import Header from "./components/Header";
import Brands from "./screens/Brands";
import Devices from "./screens/Devices";
import Models from "./screens/Models";
import Issues from "./screens/Issues";
import SidebarCart from "./components/SidebarCart";
import Detail from "./screens/Detail";
import { submitLeadRequest } from "./services/lead.service";
import type { ContactDetails, RepairData, DeviceItem, BrandItem, ModelItem, IssueItem } from "./types";

function App() {
  const [repairData, setRepairData] = useState<RepairData>({
    deviceId: null,
    device: null,
    brandId: null,
    brand: null,
    modelId: null,
    model: null,
    issues: [],
  });

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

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
        brandId: null,
        brand: null,
        modelId: null,
        model: null,
        issues: [],
      };
    });
  };


  const handleBrandSelect = (brand: BrandItem) => {
    setRepairData((prev) => {
      const isSame = prev.brandId === brand._id;
      return {
        ...prev,
        brandId: isSame ? null : brand._id,
        brand: isSame ? null : brand.name,
        modelId: null,
        model: null,
        issues: [],
      };
    });
  };

  const handleModelSelect = (model: ModelItem) => {
    setRepairData((prev) => {
      const isSame = prev.modelId === model._id;
      return {
        ...prev,
        modelId: isSame ? null : model._id,
        model: isSame ? null : model.name,
        issues: [],
      };
    });
  };

  const handleIssuesSelect = (issue: IssueItem) => {
    setRepairData((prev) => {
      const alreadySelected = prev.issues.includes(issue.name);
      return {
        ...prev,
        issues: alreadySelected
          ? prev.issues.filter((item) => item !== issue.name)
          : [...prev.issues, issue.name],
      };
    });
  };

  const handleRemoveItem = (key: string) => {
    if (key === "device") {
      setRepairData({
        deviceId: null,
        device: null,
        brandId: null,
        brand: null,
        modelId: null,
        model: null,
        issues: []
      });
      handleSetCurrentStep(1);
    } else if (key === "brand") {
      setRepairData((prev) => ({
        ...prev,
        brandId: null,
        brand: null,
        modelId: null,
        model: null,
        issues: []
      }));
      handleSetCurrentStep(2);
    } else if (key === "model") {
      setRepairData((prev) => ({
        ...prev,
        modelId: null,
        model: null,
        issues: []
      }));
      handleSetCurrentStep(3);
    } else if (key === "issues") {
      setRepairData((prev) => ({
        ...prev,
        issues: []
      }));
      handleSetCurrentStep(4);
    }
  };

  const handleDetailsChange = (field: keyof ContactDetails, value: string) => {
    setDetails((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const leadMutation = useMutation({
    mutationFn: async (payload: Parameters<typeof submitLeadRequest>[0]) => {
      const minDelay = new Promise((resolve) => setTimeout(resolve, 2000));
      const [apiResult] = await Promise.allSettled([
        submitLeadRequest(payload),
        minDelay,
      ]);

      if (apiResult.status === "rejected") {
        throw apiResult.reason;
      }

      return apiResult.value;
    },
    onSuccess: () => {
      setIsSubmitted(true);
      setSubmitError(null);
    },
    onError: (err) => {
      setSubmitError(
        err instanceof Error ? err.message : "Failed to submit repair request.",
      );
    },
    onSettled: () => {
      setIsSubmitting(false);
    },
  });

  const handleAddAnother = () => {
    setRepairData({
      deviceId: null,
      device: null,
      brandId: null,
      brand: null,
      modelId: null,
      model: null,
      issues: [],
    });
    setDetails({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    });
    setIsSubmitted(false);
    setSubmitError(null);
    setCurrentStep(1);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const orderPayload = {
      ...repairData,
      ...details,
    };

    leadMutation.mutate(orderPayload);
  };

  return (
    <div className="min-h-screen bg-[#f4f6fa] text-slate-900 flex flex-col">
      {(isSubmitting || isSubmitted) && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-sm"
        >
          <div className="flex w-full max-w-sm flex-col items-center rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-xl">
            {isSubmitting ? (
              <>
                <div
                  className="h-11 w-11 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600"
                  aria-hidden="true"
                />
                <h2 className="mt-4 text-base font-semibold text-slate-900">
                  Processing Your Request
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Please wait while we submit your repair request...
                </p>
              </>
            ) : (
              <>
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600"
                  aria-hidden="true"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h2 className="mt-4 text-lg font-semibold text-slate-900">
                  Request Submitted!
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Thank you, {details.firstName}. We&apos;ve received your repair
                  request and sent a confirmation to your email.
                </p>
                <button
                  type="button"
                  onClick={handleAddAnother}
                  className="mt-5 w-full cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                >
                  Add Another
                </button>
              </>
            )}
          </div>
        </div>
      )}
      {submitError && (
        <div
          role="alert"
          className="fixed bottom-4 right-4 z-50 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 shadow-lg"
        >
          {submitError}
        </div>
      )}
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
