import type { ApiResponse } from "~/configs/appscript-config"
import type { DataKokurikulerSheetType } from "~/types/kokurikuler/data-kokurikuler-sheet-type"
import type { KelompokKokurikulerSheetType } from "~/types/kokurikuler/kelompok-kokurikuler-type"

export interface KelompokKokurikulerRepositoryInterface{
    update(param:Record<string, any>):Promise<ApiResponse<KelompokKokurikulerSheetType>>
    create(param:Record<string, any>):Promise<ApiResponse<KelompokKokurikulerSheetType>>
}