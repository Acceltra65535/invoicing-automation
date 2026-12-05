"use client";

import { Button } from "@/components/ui/button";
import { Document, Font, Page } from "@react-pdf/renderer";
import { CheckCircle2, Download, LoaderIcon } from "lucide-react";
import { PdfDetails } from "../pdfDetails";
import { useData } from "@/app/hooks/useData";
import { pdfContainers } from "@/lib/pdfStyles";
import { saveAs } from "file-saver";
import { pdf } from "@react-pdf/renderer";
import { svgToDataUri } from "@/lib/svgToDataUri";
import { useEffect, useState } from "react";
import { currencyList } from "@/lib/currency";

type DownloadStatus =
  | { status: "idle" }
  | { status: "downloading" }
  | { status: "downloaded" }
  | { status: "failed"; message: string };

export const DownloadInvoiceButton = () => {
  const [status, setStatus] = useState<DownloadStatus>({ status: "idle" });
  const {
    companyDetails,
    accountDetails,
    invoiceDetails,
    invoiceTerms,
    paymentDetails,
  } = useData();

  useEffect(() => {
    if (status.status === "downloaded") {
      const timer = setTimeout(() => {
        setStatus({ status: "idle" });
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [status.status]);

  return (
    <div className="flex h-[calc(100vh-208px)] justify-center items-center">
      <div>
        <h1 className="text-5xl font-semibold pb-6">Your invoice is ready</h1>
        <p className="text-neutral-500 text-xl pb-7">
          Please review the details carefully before downloading your invoice.
        </p>
        <Button
          disabled={status.status === "downloading"}
          onClick={async () => {
            try {
              setStatus({ status: "downloading" });
              const currencyCode = (invoiceDetails.currency || "INR").toLowerCase();
              const currencyDetails = currencyList.find(
                (currencyDetail) =>
                  currencyDetail.value.toLowerCase() === currencyCode
              )?.details;

              const defaultCurrency = currencyList.find(
                (currencyDetail) =>
                  currencyDetail.value.toLowerCase() === "inr"
              )?.details;

              const data = await fetch(
                `/flag/1x1/${
                  currencyDetails?.iconName || defaultCurrency?.iconName
                }.svg`
              );
              if (!data.ok) {
                throw new Error(`Failed to load currency flag: ${data.status}`);
              }
              const svgFlag = await data.text();
              const countryImageUrl = await svgToDataUri(svgFlag);

              if (!countryImageUrl) {
                throw new Error("Currency flag conversion returned no image.");
              }

              const blob = await pdf(
                <Document>
                  <Page size="A4" style={pdfContainers.page}>
                    <PdfDetails
                      companyDetails={companyDetails}
                      accountDetails={accountDetails}
                      invoiceDetails={invoiceDetails}
                      invoiceTerms={invoiceTerms}
                      paymentDetails={paymentDetails}
                      countryImageUrl={countryImageUrl}
                    />
                  </Page>
                </Document>
              ).toBlob();
              saveAs(blob, "invoice.pdf");
              setStatus({ status: "downloaded" });
            } catch (e) {
              console.error(e);
              setStatus({
                status: "failed",
                message: "We couldn't generate the invoice. Please try again.",
              });
            }
          }}
          type="button"
          className="w-full h-12 rounded-lg text-lg"
        >
          {(status.status === "idle" || status.status === "failed") && (
            <>
              <Download className="mr-2 h-6 w-6" /> Download Invoice
            </>
          )}
          {status.status === "downloading" && (
            <>
              <LoaderIcon className="mr-2 h-6 w-6 animate-spin" />{" "}
              Downloading...
            </>
          )}
          {status.status === "downloaded" && (
            <>
              <CheckCircle2 className="mr-2 h-6 w-6" /> Downloaded
            </>
          )}
        </Button>
        {status.status === "failed" && (
          <p role="alert" className="pt-3 text-sm text-red-600">
            {status.message}
          </p>
        )}
      </div>
    </div>
  );
};

Font.register({
  family: "Geist",
  fonts: [
    {
      src: "/font/Geist-Thin.ttf",
      fontWeight: "thin",
    },
    {
      src: "/font/Geist-UltraLight.ttf",
      fontWeight: "ultralight",
    },
    {
      src: "/font/Geist-Light.ttf",
      fontWeight: "light",
    },
    {
      src: "/font/Geist-Regular.ttf",
      fontWeight: "normal",
    },
    {
      src: "/font/Geist-Medium.ttf",
      fontWeight: "medium",
    },
    {
      src: "/font/Geist-SemiBold.ttf",
      fontWeight: "semibold",
    },
    {
      src: "/font/Geist-Bold.ttf",
      fontWeight: "bold",
    },
    {
      src: "/font/Geist-UltraBlack.ttf",
      fontWeight: "ultrabold",
    },
  ],
});

Font.register({
  family: "Ioskeley Mono",
  fonts: [
    {
      src: "/font/IoskeleyMono-Medium.ttf",
      fontWeight: "medium",
    },
    {
      src: "/font/IoskeleyMono-SemiBold.ttf",
      fontWeight: "semibold",
    },
  ],
});
