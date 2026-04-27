export type ProductionFormat = "json" | "csv";

export interface GenerateProductionRequest {
  configurationId: string;
  format: ProductionFormat;
}

export interface GenerateProductionResponse {
  jobId: string;
  status: "generated" | "queued" | "failed";
  format: ProductionFormat;
  fileName: string;
  content: string;
}
