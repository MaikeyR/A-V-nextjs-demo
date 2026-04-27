import type {
  BuildingConfigurationInput,
  BuildingConfigurationRecord,
} from "@/shared/types/domain";

export type CreateConfigurationRequest = BuildingConfigurationInput;

export interface CreateConfigurationResponse {
  configuration: BuildingConfigurationRecord;
}

export interface GetConfigurationResponse {
  configuration: BuildingConfigurationRecord;
}
