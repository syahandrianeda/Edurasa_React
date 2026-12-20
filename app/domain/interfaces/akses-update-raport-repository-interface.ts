import type { ApiResponse } from "~/configs/appscript-config";
import type { AksesUpdateRaportSheetType } from "~/types/akses-raport/akses-raport-sheet-type";

export interface AksesUpdateRaportRepositoryInterface {
    update(param:Record<string, any>):Promise<ApiResponse<AksesUpdateRaportSheetType>>,
    create(param:Record<string, any>):Promise<ApiResponse<AksesUpdateRaportSheetType>>
}