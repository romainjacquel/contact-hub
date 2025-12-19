export type DealType = "tickets" | "bar_share" | "flat_fee";

export type WizardValues = {
  // Step 1
  venue: string;
  eventName?: string;
  date: string;     // "YYYY-MM-DD"
  capacity: number; // guests

  // Step 2
  dealType: DealType;

  // Step 3
  djArtistFee: number;
  staffSecurity: number;
  marketingMedia: number;
  contingencyPct: number; // 0..100
};
