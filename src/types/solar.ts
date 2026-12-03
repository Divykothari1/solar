export type PropertyType = "residential" | "commercial" | "industrial";

export interface CalculatorInput {
  monthlyBill: number; // in INR (₹)
  propertyType: PropertyType;
  city: string;
  roofAreaSqFt: number;
}

export interface CalculatorResult {
  recommendedKw: number;
  requiredRoofSqFt: number;
  estimatedSystemCost: number;
  estimatedSubsidyOrTaxBenefit: number;
  benefitLabel: string;
  netCost: number;
  monthlySavings: number;
  annualSavings: number;
  twentyFiveYearSavings: number;
  paybackYears: number;
  co2OffsetTonsPerYear: number;
  treesPlantedEquivalent: number;
}

export interface LeadFormValues {
  name: string;
  phone: string;
  email: string;
  propertyType: PropertyType;
  monthlyBill: number;
  city: string;
}

export interface LeadPayload extends LeadFormValues {
  calculatorSnapshot?: CalculatorResult;
  source: "calculator_lock" | "direct_form";
  submittedAt: string;
}

export interface LeadResponse {
  success: boolean;
  referenceId?: string;
  message: string;
}

export interface SolutionItem {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  description: string;
  idealFor: string[];
  highlights: string[];
  specs: {
    capacityRange: string;
    paybackPeriod: string;
    warranty: string;
    gridType: string;
  };
  badge: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: PropertyType;
  location: string;
  capacityLabel: string;
  annualSavingsLabel: string;
  co2OffsetLabel: string;
  imageUrl: string;
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}