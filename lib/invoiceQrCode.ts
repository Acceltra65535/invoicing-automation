import { create } from "qrcode";
import bwipjs from "bwip-js/browser";

export interface BarcodeVector {
  viewBox: string;
  path: string;
}

export interface InvoiceBarcodeSet {
  qrCode: BarcodeVector;
  pdf417Code: BarcodeVector;
}

const createPdf417Vector = (payload: string): BarcodeVector => {
  const svg = bwipjs.toSVG({
    bcid: "pdf417",
    text: payload,
    includetext: false,
    scaleX: 1,
    scaleY: 1,
    padding: 2,
  });
  const viewBox = svg.match(/\bviewBox="([^"]+)"/)?.[1];
  const path = svg.match(/<path\b[^>]*\bd="([^"]+)"/)?.[1];

  if (!viewBox || !path) {
    throw new Error("PDF417 encoder returned an invalid SVG.");
  }

  return { viewBox, path };
};

export const createInvoiceBarcodeSet = ({
  customerNumber,
  orderNumber,
  currency,
}: {
  customerNumber?: string | null;
  orderNumber?: string | null;
  currency?: string | null;
}): InvoiceBarcodeSet => {
  const payload = JSON.stringify({
    "customer#": customerNumber ?? "",
    "order#": orderNumber ?? "",
    currency: currency ?? "",
  });
  const modules = create(payload).modules;
  const quietZone = 4;
  const path: string[] = [];

  for (let row = 0; row < modules.size; row++) {
    for (let column = 0; column < modules.size; column++) {
      if (modules.get(row, column)) {
        path.push(`M${column + quietZone} ${row + quietZone}h1v1h-1z`);
      }
    }
  }

  const viewBoxSize = modules.size + quietZone * 2;
  return {
    qrCode: {
      viewBox: `0 0 ${viewBoxSize} ${viewBoxSize}`,
      path: path.join(""),
    },
    pdf417Code: createPdf417Vector(payload),
  };
};
