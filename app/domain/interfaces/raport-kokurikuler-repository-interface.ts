import type { ApiResponse } from "~/configs/appscript-config";
import type { RaportKokurikulerSheetType } from "~/types/kokurikuler/raport-kokurikuler-sheet-type";

export interface RaportKokurikulerRepositoryInterface {
    update(param:Record<string, any>):Promise<ApiResponse<RaportKokurikulerSheetType>>
    create(param:Record<string, any>):Promise<ApiResponse<RaportKokurikulerSheetType>>
}