import type { ApiResponse } from "~/configs/appscript-config";
import type { SettingRaportSheetType } from "~/types/raport/setting-raport-type";

export interface SettingRaportRepositoryInterface {
    create(param:Record<string, any>):Promise<ApiResponse<SettingRaportSheetType>>;
    update(param:Record<string, any>):Promise<ApiResponse<SettingRaportSheetType>>;
}