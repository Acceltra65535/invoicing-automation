/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { Text, View } from "@react-pdf/renderer";
import { pdfContainers, pdfTypography } from "@/lib/pdfStyles";
import { BrandLogoPdf } from "../brandLogoPdf";

export const YourDetailsPDF: React.FC<YourDetails> = ({
  yourEmail,
  yourName,
  yourAddress,
  yourCity,
  yourState,
  yourCountry,
  yourTaxId,
  yourZip,
}) => {
  const cityStateZip = [
    yourCity,
    [yourState, yourZip].filter(Boolean).join(" "),
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <View style={pdfContainers.YourDetails}>
      <Text style={{ ...pdfTypography.title, marginBottom: 8 }}>From</Text>

      <View style={pdfContainers.imageContainer}>
        <BrandLogoPdf />
      </View>
      {yourName && <Text style={pdfTypography.text2xl}>{yourName}</Text>}
      {yourEmail && (
        <Text style={{ ...pdfTypography.description, marginBottom: 6 }}>
          {yourEmail}
        </Text>
      )}
      <View style={pdfTypography.description}>
        {yourAddress && <Text>{yourAddress}</Text>}
        {cityStateZip && (
          <Text style={{ marginBottom: 2 }}>{cityStateZip}</Text>
        )}
        {yourCountry && <Text style={{ marginBottom: 4 }}>{yourCountry}</Text>}
        {yourTaxId && <Text>Tax ID: {yourTaxId}</Text>}
      </View>
    </View>
  );
};
