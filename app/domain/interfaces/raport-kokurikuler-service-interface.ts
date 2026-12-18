import type { RaportKokurikulerSheetType } from "~/types/kokurikuler/raport-kokurikuler-sheet-type";
import type { RaportKokurikulerRepositoryInterface } from "./raport-kokurikuler-repository-interface";
import type { ApiResponse } from "~/configs/appscript-config";

export interface RaportKokurikulerServiceInterface{
    repo:RaportKokurikulerRepositoryInterface
    update(param:Record<string, any>):Promise<ApiResponse<RaportKokurikulerSheetType>>
    create(param:Record<string, any>):Promise<ApiResponse<RaportKokurikulerSheetType>>
    

}


