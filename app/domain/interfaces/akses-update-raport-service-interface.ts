import type { ApiResponse } from "~/configs/appscript-config";
import type { AksesUpdateRaportSheetType } from "~/types/akses-raport/akses-raport-sheet-type";
import type { AksesUpdateRaportRepositoryInterface } from "./akses-update-raport-repository-interface";

export interface AksesUpdateRaportServiceInterface {
        repo:AksesUpdateRaportRepositoryInterface
        update(param:Record<string, any>):Promise<ApiResponse<AksesUpdateRaportSheetType>>,
        create(param:Record<string, any>):Promise<ApiResponse<AksesUpdateRaportSheetType>>
}