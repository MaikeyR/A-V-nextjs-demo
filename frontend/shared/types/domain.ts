export type InsulationLevel = "standard" | "plus" | "premium";

export type FacadeType = "brick" | "wood" | "composite";

export interface ConfigurationOptions {
  insulation: InsulationLevel;
  solarPanels: boolean;
  heatPump: boolean;
  facade: FacadeType;
}

export interface BuildingConfigurationInput {
  projectName: string;
  areaM2: number;
  floors: number;
  options: ConfigurationOptions;
}

export interface BuildingConfigurationRecord extends BuildingConfigurationInput {
  id: string;
  createdAt: string;
  updatedAt: string;
}
