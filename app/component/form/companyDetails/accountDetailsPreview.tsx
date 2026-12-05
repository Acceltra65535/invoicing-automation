const accountDetailRows: { label: string; value: keyof AccountDetails }[] = [
  { label: "Current Wallet Balance", value: "currentWalletBalance" },
  {
    label: "Remaining Accelerated Traffic",
    value: "remainingAcceleratedTraffic",
  },
  { label: "Account Status", value: "accountStatus" },
];

export const AccountDetailsPreview = (details: AccountDetails) => (
  <div>
    <p className="text-[11px] text-neutral-400 font-semibold uppercase pb-3.5">
      Account Details
    </p>
    <div className="space-y-2">
      {accountDetailRows.map(({ label, value }) => (
        <div key={value}>
          <p className="text-xs text-neutral-500/80">{label}</p>
          {details[value] ? (
            <p className="text-sm font-medium text-neutral-800">
              {details[value]}
            </p>
          ) : (
            <div className="rounded-md bg-neutral-100 h-4 w-3/4 animate-pulse" />
          )}
        </div>
      ))}
    </div>
  </div>
);
