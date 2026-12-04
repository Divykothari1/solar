import { CalculatorInput, CalculatorResult, PropertyType } from "@/types/solar";

const TARIFF_PER_UNIT: Record<PropertyType, number> = {
  residential: 8.5, // ₹/kWh average residential slab
  commercial: 11.5, // ₹/kWh commercial tariff
  industrial: 9.5,  // ₹/kWh industrial HT tariff
};

const COST_PER_KW: Record<PropertyType, number> = {
  residential: 62000,
  commercial: 52000,
  industrial: 45000,
};

// Average monthly generation per 1 kW in India (~4 units/day * 30 days)
const MONTHLY_UNITS_PER_KW = 120;
const SQFT_PER_KW = 100;

export function calculateSolarROI(input: CalculatorInput): CalculatorResult {
  const { monthlyBill, propertyType, roofAreaSqFt } = input;
  const tariff = TARIFF_PER_UNIT[propertyType];

  // Monthly electricity consumption in kWh (units)
  const monthlyUnits = monthlyBill / tariff;

  // Recommended kW capped by available roof area if provided
  let rawKw = Math.max(1, Math.round(monthlyUnits / MONTHLY_UNITS_PER_KW));
  if (roofAreaSqFt > 0) {
    const maxKwByRoof = Math.max(1, Math.floor(roofAreaSqFt / SQFT_PER_KW));
    rawKw = Math.min(rawKw, maxKwByRoof);
  }

  const recommendedKw = rawKw;
  const requiredRoofSqFt = recommendedKw * SQFT_PER_KW;
  const estimatedSystemCost = recommendedKw * COST_PER_KW[propertyType];

  // Subsidy (PM Surya Ghar for Residential) vs Accelerated Depreciation Tax Benefit (C&I)
  let estimatedSubsidyOrTaxBenefit = 0;
  let benefitLabel = "PM Surya Ghar Subsidy";

  if (propertyType === "residential") {
    if (recommendedKw === 1) estimatedSubsidyOrTaxBenefit = 30000;
    else if (recommendedKw === 2) estimatedSubsidyOrTaxBenefit = 60000;
    else estimatedSubsidyOrTaxBenefit = 78000; // Capped at ₹78,000 for 3kW+
  } else {
    // 40% Accelerated Depreciation tax shield (~10-12% effective capital tax savings)
    estimatedSubsidyOrTaxBenefit = Math.round(estimatedSystemCost * 0.12);
    benefitLabel = "Accelerated Depreciation Tax Benefit";
  }

  const netCost = Math.max(0, estimatedSystemCost - estimatedSubsidyOrTaxBenefit);

  // Up to 90% bill offset based on generated units
  const monthlyGenerationUnits = recommendedKw * MONTHLY_UNITS_PER_KW;
  const monthlySavings = Math.min(
    Math.round(monthlyBill * 0.92),
    Math.round(monthlyGenerationUnits * tariff)
  );
  const annualSavings = monthlySavings * 12;

  // 25-year savings accounting for ~3% annual grid tariff inflation & ~0.5% panel degradation
  let twentyFiveYearSavings = 0;
  for (let year = 0; year < 25; year++) {
    const tariffGrowth = Math.pow(1.03, year);
    const panelEfficiency = Math.pow(0.995, year);
    twentyFiveYearSavings += annualSavings * tariffGrowth * panelEfficiency;
  }
  twentyFiveYearSavings = Math.round(twentyFiveYearSavings);

  const paybackYears = Number((netCost / Math.max(1, annualSavings)).toFixed(1));

  // Environmental Impact: ~0.82 kg CO2 per kWh in India, 1 mature tree absorbs ~21 kg CO2/year
  const annualKwh = monthlyGenerationUnits * 12;
  const co2OffsetTonsPerYear = Number(((annualKwh * 0.82) / 1000).toFixed(1));
  const treesPlantedEquivalent = Math.round((annualKwh * 0.82) / 21);

  return {
    recommendedKw,
    requiredRoofSqFt,
    estimatedSystemCost,
    estimatedSubsidyOrTaxBenefit,
    benefitLabel,
    netCost,
    monthlySavings,
    annualSavings,
    twentyFiveYearSavings,
    paybackYears,
    co2OffsetTonsPerYear,
    treesPlantedEquivalent,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}