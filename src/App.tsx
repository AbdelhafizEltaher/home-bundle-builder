import { useEffect, useMemo, useState } from "react";
import bundleData, { getStepProducts } from "@data/bundleData";
import { AccordionStep } from "@components/AccordionStep";
import { ReviewPanel } from "@components/ReviewPanel";
import type { ActiveVariantMap, QuantityMap } from "@interfaces/types";
import {
  buildInitialActiveVariants,
  buildInitialQuantities,
  calculateTotals,
  setQuantity,
} from "@utils/cart";
import { loadConfiguration, saveConfiguration } from "@utils/storage";

function getInitialState() {
  const saved = loadConfiguration();

  if (saved) {
    return saved;
  }

  return {
    quantities: buildInitialQuantities(bundleData),
    activeVariants: buildInitialActiveVariants(bundleData),
    openStepId: bundleData.steps[0].id,
  };
}

function App() {
  const initialState = useMemo(() => getInitialState(), []);

  const [quantities, setQuantities] = useState<QuantityMap>(
    initialState.quantities,
  );
  const [activeVariants, setActiveVariants] = useState<ActiveVariantMap>(
    initialState.activeVariants,
  );
  const [openStepId, setOpenStepId] = useState(initialState.openStepId);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [checkoutMessage, setCheckoutMessage] = useState<string | null>(null);

  const totals = useMemo(
    () => calculateTotals(bundleData, quantities),
    [quantities],
  );

  useEffect(() => {
    if (saveMessage) {
      const timer = window.setTimeout(() => setSaveMessage(null), 3000);
      return () => window.clearTimeout(timer);
    }
  }, [saveMessage]);

  useEffect(() => {
    if (checkoutMessage) {
      const timer = window.setTimeout(() => setCheckoutMessage(null), 3000);
      return () => window.clearTimeout(timer);
    }
  }, [checkoutMessage]);

  const handleToggleStep = (stepId: string) => {
    setOpenStepId((current) => (current === stepId ? "" : stepId));
  };

  const handleNextStep = (currentStepId: string) => {
    const currentIndex = bundleData.steps.findIndex(
      (step) => step.id === currentStepId,
    );
    const nextStep = bundleData.steps[currentIndex + 1];
    if (nextStep) {
      setOpenStepId(nextStep.id);
    }
  };

  const handleSelectVariant = (productId: string, variantId: string) => {
    setActiveVariants((current) => ({
      ...current,
      [productId]: variantId,
    }));
  };

  const handleQuantityChange = (key: string, nextQuantity: number) => {
    const { productId } = key.includes(":")
      ? { productId: key.split(":")[0] }
      : { productId: key };

    const product = bundleData.products.find((entry) => entry.id === productId);
    const minQty = product?.required ? 1 : 0;

    setQuantities((current) =>
      setQuantity(current, key, Math.max(nextQuantity, minQty)),
    );
  };

  const handleSave = () => {
    saveConfiguration({
      quantities,
      activeVariants,
      openStepId,
    });
    setSaveMessage(
      "Your system has been saved. Reload the page to see it restored.",
    );
  };

  const handleCheckout = () => {
    setCheckoutMessage("Checkout is a placeholder in this prototype.");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="grid w-full grid-cols-1 items-start gap-5 px-0 py-5 pb-8 transition-[padding,gap] duration-300 ease-in-out md:gap-6 md:px-10 md:py-8 md:pb-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:px-20 xl:grid-cols-1 xl:px-[120px]">
        <section>
          <header className="mb-2">
            <h1 className="text-[1.625rem] font-bold tracking-tight text-gray-900 min-[821px]:text-[2rem]">
            Let’s get started!
            </h1>
          </header>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
            {bundleData.steps.map((step, index) => (
              <AccordionStep
                key={step.id}
                step={step}
                products={getStepProducts(step.id)}
                isOpen={openStepId === step.id}
                quantities={quantities}
                activeVariants={activeVariants}
                onToggle={() => handleToggleStep(step.id)}
                onNext={() => handleNextStep(step.id)}
                onSelectVariant={handleSelectVariant}
                onQuantityChange={handleQuantityChange}
                isLastStep={index === bundleData.steps.length - 1}
              />
            ))}
          </div>
        </section>

        <ReviewPanel
          lineItems={totals.lineItems}
          subtotal={totals.subtotal}
          compareAtTotal={totals.compareAtTotal}
          savings={totals.savings}
          onQuantityChange={handleQuantityChange}
          onCheckout={handleCheckout}
          onSave={handleSave}
          saveMessage={saveMessage}
        />
      </main>

      {checkoutMessage ? (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-gray-900 px-[18px] py-3 text-sm text-white shadow-panel">
          {checkoutMessage}
        </div>
      ) : null}
    </div>
  );
}

export default App;
