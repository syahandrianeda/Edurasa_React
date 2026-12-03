import type { ApiResponse } from "~/configs/appscript-config";
import type { SettingPredikatRespositoryInterface } from "./setting-predikat-repository-interface";
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type";

export interface SettingPredikatServiceInterface {
    repo: SettingPredikatRespositoryInterface;
    create(param:Record<string, any>):Promise<ApiResponse<SettingPredikatSheetType>>;
    update(param:Record<string, any>):Promise<ApiResponse<SettingPredikatSheetType>>;

}