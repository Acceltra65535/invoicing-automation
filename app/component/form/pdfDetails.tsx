import { Path, Svg, View } from "@react-pdf/renderer";
import { BrandLogoPdf } from "./brandLogoPdf";
import { InvoiceTermsPdf } from "./invoiceTerms/InvoiceTermsPdf";
import { CompanyDetailsPdf } from "./companyDetails/companyDetailsPdf";
import { AccountDetailsPdf } from "./companyDetails/accountDetailsPdf";
import { InvoiceDetailsPdf } from "./invoiceDetails/invoiceDetailsPdf";
import { PaymentDetailsPdf } from "./paymentDetails/paymentDetailsPdf";
import { pdfUtils } from "@/lib/pdfStyles";
import { createInvoiceBarcodeSet } from "@/lib/invoiceQrCode";

export const PdfDetails = ({
  companyDetails,
  accountDetails,
  invoiceDetails,
  paymentDetails,
  invoiceTerms,
  countryImageUrl,
}: {
  companyDetails: CompanyDetails;
  accountDetails: AccountDetails;
  invoiceDetails: InvoiceItemDetails;
  paymentDetails: PaymentDetails;
  invoiceTerms: InvoiceTerms;
  countryImageUrl: string;
}) => {
  const barcodes = createInvoiceBarcodeSet({
    customerNumber: invoiceTerms.customerNumber,
    orderNumber: invoiceTerms.orderNumber,
    currency: paymentDetails.currency,
  });

  return (
    <View style={{ display: "flex", flexDirection: "column" }}>
      <InvoiceTermsPdf {...invoiceTerms} barcodes={barcodes} />
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          ...pdfUtils.emphasizedBorderTop,
          ...pdfUtils.emphasizedBorderBottom,
        }}
      >
        <View style={{ flex: 1, ...pdfUtils.emphasizedBorderRight }}>
          <CompanyDetailsPdf {...companyDetails} />
        </View>
        <View style={{ flex: 1 }}>
          <AccountDetailsPdf
            {...accountDetails}
            currency={paymentDetails.currency}
          />
        </View>
      </View>
      <View>
        <View style={pdfUtils.emphasizedBorderBottom}>
          <InvoiceDetailsPdf {...invoiceDetails} />
        </View>
        <View>
          <PaymentDetailsPdf
            {...paymentDetails}
            countryImageUrl={countryImageUrl}
          />
        </View>
      </View>
      <View
        wrap={false}
        style={{
          paddingHorizontal: 40,
          paddingTop: 8,
          paddingBottom: 14,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <BrandLogoPdf />
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
          }}
        >
          <Svg viewBox={barcodes.qrCode.viewBox} width={42} height={42}>
            <Path d={barcodes.qrCode.path} fill="#111827" />
          </Svg>
          <Svg
            viewBox={barcodes.pdf417Code.viewBox}
            width={84}
            height={42}
            preserveAspectRatio="xMidYMid meet"
          >
            <Path d={barcodes.pdf417Code.path} fill="#111827" />
          </Svg>
        </View>
      </View>
    </View>
  );
};
