import { CompanyDetailsPreview } from "@/app/component/form/companyDetails/companyDetailsPreview";
import { AccountDetailsPreview } from "@/app/component/form/companyDetails/accountDetailsPreview";
import { InvoiceDetailsPreview } from "@/app/component/form/invoiceDetails/invoiceDetailsPreview";
import { InvoiceTermsPreview } from "@/app/component/form/invoiceTerms/InvoiceTermsPreview";
import { PaymentDetailsPreview } from "@/app/component/form/paymentDetails/paymentDetailsPreview";
import { PDF417_PATH, PDF417_VIEWBOX } from "@/lib/headerCodes";
import { createInvoiceQrCode } from "@/lib/invoiceQrCode";
import { ChevronDown } from "lucide-react";

export const PreviewDetails = ({
  companyDetails,
  accountDetails,
  invoiceDetails,
  paymentDetails,
  invoiceTerms,
  onClick,
}: {
  companyDetails: CompanyDetails;
  accountDetails: AccountDetails;
  invoiceDetails: InvoiceItemDetails;
  paymentDetails: PaymentDetails;
  invoiceTerms: InvoiceTerms;
  onClick?: (step: string) => void;
}) => {
  const qrCode = createInvoiceQrCode({
    customerNumber: invoiceTerms.customerNumber,
    orderNumber: invoiceTerms.orderNumber,
  });

  return (
    <div className="overflow-x-auto">
      <div className="w-[595px] bg-white rounded-2xl border border-dashed flex flex-col">
        <InvoiceTermsPreview
          {...invoiceTerms}
          qrCode={qrCode}
          onClick={onClick}
        />
        <div className="border-b border-[#314159] border-dashed">
          <div
            className="border-dashed cursor-pointer relative group"
            onClick={() => onClick && onClick("2")}
          >
            {!!onClick && (
              <>
                <ChevronDown className="animate-pulse w-5 h-5 text-orange-500 rotate-[135deg] group-hover:block hidden absolute top-0 left-0" />
                <ChevronDown className="animate-pulse w-5 h-5 text-orange-500 -rotate-[135deg] group-hover:block hidden absolute top-0 right-0" />
                <ChevronDown className="animate-pulse w-5 h-5 text-orange-500 rotate-45 group-hover:block hidden absolute bottom-0 left-0" />
                <ChevronDown className="animate-pulse w-5 h-5 text-orange-500 -rotate-45 group-hover:block hidden absolute bottom-0 right-0 " />
              </>
            )}
            <div className="grid grid-cols-2">
              <div className="px-10 py-3 border-r border-[#314159] border-dashed">
                <CompanyDetailsPreview {...companyDetails} />
              </div>
              <div className="px-10 py-3">
                <AccountDetailsPreview
                  {...accountDetails}
                  currency={paymentDetails.currency}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between">
          <div className="border-b border-[#314159] justify-between border-dashed">
            <InvoiceDetailsPreview {...invoiceDetails} onClick={onClick} />
          </div>
          <div className="">
            <PaymentDetailsPreview {...paymentDetails} onClick={onClick} />
          </div>
        </div>
        <div className="px-10 pt-2 pb-4 flex items-center justify-between">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cjtest.svg"
            alt="Cyberjar logo"
            className="h-8 w-auto block"
          />
          <div
            className="flex items-center gap-[6px]"
            title="Invoice QR Code and PDF417 barcode"
          >
            <svg
              viewBox={qrCode.viewBox}
              className="w-[42px] h-[42px] shrink-0"
              aria-label="Invoice QR Code"
            >
              <path d={qrCode.path} fill="#111827" />
            </svg>
            <svg
              viewBox={PDF417_VIEWBOX}
              className="w-[84px] h-[42px] shrink-0"
              preserveAspectRatio="none"
              aria-label="PDF417 2D Barcode"
            >
              <path d={PDF417_PATH} fill="#111827" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
