import type { BuildingConfigurationInput } from "@/shared/types/domain";

export type CalculateRequest = BuildingConfigurationInput;

export interface PriceBreakdownLine {
  code: string;
  description: string;
  amount: number;
}

export interface CalculateResponse {
  currency: "EUR";
  projectName: string;
  breakdown: PriceBreakdownLine[];
  subtotalExclVat: number;
  vat: number;
  totalInclVat: number;
}
