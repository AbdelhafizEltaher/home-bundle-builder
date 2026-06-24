import type { CartLineItem, ReviewCategory } from "@interfaces/types";
import bundleData from "@data/bundleData";
import { formatCurrency, formatLineTotal } from "@utils/pricing";
import { ReviewLineItem } from "@components/ReviewLineItem";
import { CamUnlimitedBadgeIcon } from "@utils/icons";

const categoryLabels: Record<ReviewCategory, string> = {
  cameras: "Cameras",
  sensors: "Sensors",
  accessories: "Accessories",
  plan: "Plan",
};

interface ReviewPanelProps {
  lineItems: CartLineItem[];
  subtotal: number;
  compareAtTotal: number;
  savings: number;
  onQuantityChange: (key: string, nextQuantity: number) => void;
  onCheckout: () => void;
  onSave: () => void;
  saveMessage?: string | null;
}

export function ReviewPanel({
  lineItems,
  subtotal,
  compareAtTotal,
  savings,
  onQuantityChange,
  onCheckout,
  onSave,
}: ReviewPanelProps) {
  const grouped = (["cameras", "sensors", "accessories"] as ReviewCategory[])
    .map((category) => ({
      category,
      items: lineItems.filter((item) => item.category === category),
    }))
    .filter((group) => group.items.length > 0);

  const { shipping, plan, financingMonthly } =
    bundleData;

  return (
    <aside className="px-6 overflow-hidden rounded-2xl bg-panel-blue-light shadow-panel max-lg:static lg:sticky lg:top-6 xl:static">
      <header className="pt-6 pb-4">
        <p className="text-[12px] font-normal tracking-[#484848] text-gray-500 uppercase">
          Review
        </p>
        <h2 className="mt-1 text-[22px] font-bold text-[#1F1F1F] tracking-tight">
          Your security system
        </h2>
        <p className="mt-2 text-[14px] leading-normal text-[#1F1F1FBF]">
          Review your personalized protection system designed to keep what
          matters most safe.
        </p>
      </header>

      <div className="flex flex-col xl:grid xl:grid-cols-2 xl:items-start xl:gap-6">
        <div className="pb-4 xl:pb-0">
          {grouped.map(({ category, items }) => (
            <section className="border-t border-[#CED6DE] pt-4 mt-4 first:mt-0" key={category}>
              <h3 className="mb-2 text-[#A8B2BD]  text-[12px] font-normal tracking-widest uppercase">
                {categoryLabels[category]}
              </h3>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {items.map((item) => (
                  <ReviewLineItem
                    key={item.key}
                    item={item}
                    onQuantityChange={onQuantityChange}
                  />
                ))}
              </ul>
            </section>
          ))}

          <section className="border-t border-[#CED6DE] pt-4 mt-4">
            <h3 className="text-[#A8B2BD]  text-[12px] font-normal tracking-widest uppercase">
              {categoryLabels.plan}
            </h3>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CamUnlimitedBadgeIcon />

                <div className="flex items-center text-[16px] font-bold leading-snug gap-1">
                  <span className="text-black">{plan.firstName}</span>
                  <span className="text-brand-purple">{plan.lastName}</span>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-0.5 max-[480px]:items-start max-[480px]:pl-[50px]">
                {plan.compareAtPrice &&
                plan.compareAtPrice > plan.price &&
                !plan.isFree ? (
                  <span className="text-[14px] whitespace-nowrap text-[#6F7882] line-through">
                    {formatLineTotal(plan.compareAtPrice, 1, {
                      isMonthly: true,
                    })}
                  </span>
                ) : plan.isFree && plan.compareAtPrice ? (
                  <span className="text-[14px] whitespace-nowrap text-[#6F7882] line-through">
                    {formatLineTotal(plan.compareAtPrice, 1)}
                  </span>
                ) : null}
                <span className="text-[0.9375rem] font-bold whitespace-nowrap text-brand-purple">
                  {formatLineTotal(plan.price, 1, {
                    isMonthly: true,
                    isFree: plan.isFree,
                  })}
                </span>
              </div>
            </div>
          </section>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-brand-purple/12 pt-4 max-[480px]:flex-col max-[480px]:items-start xl:border-t xl:border-[#CED6DE]">
            <div className="flex items-center gap-2">
              <img
                src={"/products/carbon_delivery.svg"}
                alt=""
                className="w-[41px] h-[41px] rounded-[5px] shrink-0 bg-white object-contain"
              />
              <span className="text-[14px] font-semibold leading-snug">
                {shipping.name}
              </span>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-0.5">
              {shipping.compareAtPrice > shipping.price ? (
                <span className="text-[14px] whitespace-nowrap text-[#6F7882] line-through">
                  {formatCurrency(shipping.compareAtPrice)}
                </span>
              ) : null}
              <span className="text-[0.9375rem] font-bold whitespace-nowrap text-brand-blue">
                FREE
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#CED6DE] py-5 pb-6 xl:border-t-0 xl:py-0 xl:pb-0">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-3 max-xl:items-center max-xl:text-center xl:items-start">
              <img
                src="/products/Satisfaction Badge-05.svg"
                alt=""
                className="w-[78px] h-[78px] object-contain"
              />
            </div>

            <div className="flex flex-col items-end gap-2 max-xl:items-stretch xl:items-end">
              <span className=" rounded-[3px] bg-brand-purple px-[8px] py-[3px] text-[12px] font-medium text-white">
                as low as {formatCurrency(financingMonthly)}/mo
              </span>

              <div className="flex items-center gap-1">
                {compareAtTotal > subtotal ? (
                  <span className="text-base whitespace-nowrap text-[18px] text-[#6F7882] font-medium line-through">
                    {formatCurrency(compareAtTotal)}
                  </span>
                ) : null}
                <span className="text-[24px] leading-tight font-bold whitespace-nowrap text-brand-purple">
                  {formatCurrency(subtotal)}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            {savings > 0 ? (
              <p className="text-[14px] font-semibold text-[#0AA288] text-center xl:text-right">
                Congrats! You&apos;re saving {formatCurrency(savings)} on your
                security bundle!
              </p>
            ) : null}

            <button
              type="button"
              className="h-[48px]  w-full rounded-[4px] flex items-center justify-center border-0 bg-brand-purple px-5 py-3.5 text-base font-bold text-white hover:bg-brand-purple-hover"
              onClick={onCheckout}
            >
              Checkout
            </button>

            <button
              type="button"
              className="mt-1 border-0 bg-transparent p-0 text-[14px] italic text-underline text-gray-700 underline text-center flex items-center justify-center w-full"
              onClick={onSave}
            >
              Save my system for later
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
