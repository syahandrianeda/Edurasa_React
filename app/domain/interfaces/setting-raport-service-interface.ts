import type { ApiResponse } from "~/configs/appscript-config";
import type { SettingRaportSheetType } from "~/types/raport/setting-raport-type";
import type { SettingRaportRepositoryInterface } from "./setting-raport-repository-interface";

export interface SettingRaportServiceInterface {
    repo:SettingRaportRepositoryInterface
    create(param:Record<string, any>):Promise<ApiResponse<SettingRaportSheetType>>;
    update(param:Record<string, any>):Promise<ApiResponse<SettingRaportSheetType>>;
}