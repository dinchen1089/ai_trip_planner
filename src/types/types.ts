
export interface Activity {
  title: string;
  startTime: string;
  duration: string;
  costEstimate: number;
  description: string;
  type: 'activity' | 'food' | 'transport' | 'accommodation';
  location: string;
}

export interface Day {
  dayNumber: number;
  date?: string;
  summary: string;
  activities: Activity[];
  dailyTotal: number;
}

export interface TripPlan {
  destination: string;
  currency: string;
  totalCostEstimate: number;
  days: Day[];
  tripSummary: string;
}

export type RootStackParamList = {
  Home: undefined;
  Result: { plan: TripPlan };
  Wishlist: undefined;
  ActivityDetails: { 
    activity: Activity; 
    currency: string;
    dayIndex: number;
    activityIndex: number;
    onSave: (newCost: number, dayIndex: number, activityIndex: number) => void;
  };
};

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceHighlight: string;
  text: string;
  textSecondary: string;
  primary: string;
  primaryHighlight: string;
  border: string;
  success: string;
  error: string;
  tint: string;
}

export type ThemeMode = 'light' | 'dark';
