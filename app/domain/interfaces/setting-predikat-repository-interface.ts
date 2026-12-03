import type { ApiResponse } from "~/configs/appscript-config";
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type";

export interface SettingPredikatRespositoryInterface{
    create(param:Record<string, any>):Promise<ApiResponse<SettingPredikatSheetType>>;
    update(param:Record<string, any>):Promise<ApiResponse<SettingPredikatSheetType>>;
}