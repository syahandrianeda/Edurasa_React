import type { ApiResponse } from "~/configs/appscript-config"
import type { DataKokurikulerRepositoryInterface } from "./data-kokurikuler-repository-interface"
import type { DataKokurikulerSheetType } from "~/types/kokurikuler/data-kokurikuler-sheet-type"

export interface DataKokurikulerServiceInterface{
    repo: DataKokurikulerRepositoryInterface
    update(param:Record<string, any>):Promise<ApiResponse<DataKokurikulerSheetType>>
    create(param:Record<string, any>):Promise<ApiResponse<DataKokurikulerSheetType>>
}