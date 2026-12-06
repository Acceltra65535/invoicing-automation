import { create } from "qrcode";

export interface InvoiceQrCode {
  viewBox: string;
  path: string;
}

export const createInvoiceQrCode = ({
  customerNumber,
  orderNumber,
}: {
  customerNumber?: string | null;
  orderNumber?: string | null;
}): InvoiceQrCode => {
  const payload = JSON.stringify({
    "customer#": customerNumber ?? "",
    "order#": orderNumber ?? "",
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
    viewBox: `0 0 ${viewBoxSize} ${viewBoxSize}`,
    path: path.join(""),
  };
};
