import type { ApiResponse } from "~/configs/appscript-config";
import type { BukuIndukSheetType } from "~/types/buku-induk/buku-induk-sheet-type";

export interface RaportToBukuIndukRepositoryInterface{
    update(param:Record<string, any>):Promise<ApiResponse<BukuIndukSheetType>>
    create(param:Record<string, any>):Promise<ApiResponse<BukuIndukSheetType>>
}