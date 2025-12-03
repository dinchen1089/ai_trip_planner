export type Budget = "Economy" | "Standard" | "Luxury";
export const BUDGET_OPTIONS: readonly Budget[] = ["Economy", "Standard", "Luxury"] as const;

export type TravelGroup = "Solo" | "Couple" | "Family" | "Friends";

export interface TravelGroupOption {
  key: TravelGroup;
  label: string;
  icon: string; // emoji or you can replace with react-native-vector-icons name
}

export const TRAVEL_GROUP_OPTIONS: TravelGroupOption[] = [
  { key: "Solo", label: "Solo", icon: "🎒" },
  { key: "Couple", label: "Couple", icon: "🥂" },
  { key: "Family", label: "Family", icon: "🧸" },
  { key: "Friends", label: "Friends", icon: "🎉" },
];

export const INTEREST_OPTIONS = ["History", "Food", "Nature", "Art", "Shopping", "Adventure", "Relaxation", "Nightlife"] as const;

