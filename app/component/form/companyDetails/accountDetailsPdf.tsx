import { Text, View } from "@react-pdf/renderer";
import { pdfContainers, pdfTypography } from "@/lib/pdfStyles";

const accountDetailRows: { label: string; value: keyof AccountDetails }[] = [
  { label: "Current Wallet Balance", value: "currentWalletBalance" },
  {
    label: "Remaining Accelerated Traffic",
    value: "remainingAcceleratedTraffic",
  },
  { label: "Account Status", value: "accountStatus" },
];

export const AccountDetailsPdf = (details: AccountDetails) => (
  <View style={pdfContainers.AccountDetails}>
    <Text style={{ ...pdfTypography.title, marginBottom: 8 }}>
      Account Details
    </Text>
    {accountDetailRows.map(({ label, value }) => (
      <View key={value} style={{ marginBottom: 6 }}>
        <Text style={{ ...pdfTypography.description, fontSize: 9 }}>
          {label}
        </Text>
        <Text style={{ fontSize: 11, fontWeight: "medium", color: "#374151" }}>
          {details[value] || "—"}
        </Text>
      </View>
    ))}
  </View>
);
