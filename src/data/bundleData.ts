import rawData from "@data/bundleData.json";
import type { BundleData } from "@interfaces/types";

const bundleData = rawData as BundleData;

export default bundleData;

export function getProductById(productId: string) {
  return bundleData.products.find((product) => product.id === productId);
}

export function getStepProducts(stepId: string) {
  const step = bundleData.steps.find((item) => item.id === stepId);
  if (!step) return [];

  return step.products
    .map((productId) => getProductById(productId))
    .filter((product): product is NonNullable<typeof product> =>
      Boolean(product),
    );
}
