"use client";

import type { ReactNode } from "react";
import { openEnquiry, type OpenEnquiryDetail } from "./EnquiryModal";
import { btn } from "@/components/ui/Button";
import { track } from "@/lib/analytics";

type Variant = Parameters<typeof btn>[0];

export function EnquiryButton({
  children,
  variant = "gold",
  className = "",
  ...detail
}: OpenEnquiryDetail & { children: ReactNode; variant?: Variant; className?: string }) {
  return (
    <button
      type="button"
      className={btn(variant, className)}
      onClick={() => {
        track("cta_click", { cta: detail.formType || "enquiry", property_id: detail.propertyId });
        openEnquiry(detail);
      }}
    >
      {children}
    </button>
  );
}
