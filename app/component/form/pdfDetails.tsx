import { Path, Svg, View } from "@react-pdf/renderer";
import { BrandLogoPdf } from "./brandLogoPdf";
import { InvoiceTermsPdf } from "./invoiceTerms/InvoiceTermsPdf";
import { CompanyDetailsPdf } from "./companyDetails/companyDetailsPdf";
import { AccountDetailsPdf } from "./companyDetails/accountDetailsPdf";
import { InvoiceDetailsPdf } from "./invoiceDetails/invoiceDetailsPdf";
import { PaymentDetailsPdf } from "./paymentDetails/paymentDetailsPdf";
import { PDF417_PATH, PDF417_VIEWBOX } from "@/lib/headerCodes";
import { pdfUtils } from "@/lib/pdfStyles";
import { createInvoiceQrCode } from "@/lib/invoiceQrCode";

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
  const qrCode = createInvoiceQrCode({
    customerNumber: invoiceTerms.customerNumber,
    orderNumber: invoiceTerms.orderNumber,
  });

  return (
    <View style={{ display: "flex", flexDirection: "column" }}>
      <InvoiceTermsPdf {...invoiceTerms} qrCode={qrCode} />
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
          <Svg viewBox={qrCode.viewBox} width={42} height={42}>
            <Path d={qrCode.path} fill="#111827" />
          </Svg>
          <Svg viewBox={PDF417_VIEWBOX} width={84} height={42}>
            <Path d={PDF417_PATH} fill="#111827" />
          </Svg>
        </View>
      </View>
    </View>
  );
};
