import type { ApiResponse } from "~/configs/appscript-config";
import type { KktpRepositoryInterface } from "./kktp-respository-interface";
import type { KktpSheetType } from "~/types/kktp/kktp-sheet";

export interface KktpServiceInterface{
    repo:KktpRepositoryInterface
    update(param:Record<string,any>): Promise<ApiResponse<KktpSheetType>>
    create(param:Record<string,any>): Promise<ApiResponse<KktpSheetType>>
    
}
