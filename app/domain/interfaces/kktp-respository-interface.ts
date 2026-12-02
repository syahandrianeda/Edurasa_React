import type { ApiResponse } from "~/configs/appscript-config"
import type { ParamUpdateRecord } from "~/configs/appscript-sheet"
import type { KktpSheetType } from "~/types/kktp/kktp-sheet"

export interface KktpRepositoryInterface{
    // paramKurikulumKktp: ParamUpdateRecord<KktpSheetType>
    update(param:Record<string,any>): Promise<ApiResponse<KktpSheetType>>
    create(param:Record<string,any>): Promise<ApiResponse<KktpSheetType>>
    // update(param:ParamUpdateRecord<KktpSheetType>): Promise<ApiResponse<KktpSheetType>>
    // create(param:ParamUpdateRecord<KktpSheetType>): Promise<ApiResponse<KktpSheetType>>
    // getIdssTab(param:Record<string, any>):Record<string, any>
}