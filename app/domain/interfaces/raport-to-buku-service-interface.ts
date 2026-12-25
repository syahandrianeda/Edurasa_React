import type { ApiResponse } from "~/configs/appscript-config";
import type { RaportToBukuIndukRepositoryInterface } from "./raport-to-buku-induk-repository-interface";
import type { BukuIndukSheetType } from "~/types/buku-induk/buku-induk-sheet-type";

export interface RaportToBukuindukServieInterface{
    repo: RaportToBukuIndukRepositoryInterface
    update(param:Record<string, any>):Promise<ApiResponse<BukuIndukSheetType>>
    create(param:Record<string, any>):Promise<ApiResponse<BukuIndukSheetType>>
}