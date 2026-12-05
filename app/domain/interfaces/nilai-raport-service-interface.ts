import type { ApiResponse } from "~/configs/appscript-config";
import type { NilaiRaportRepositoryInterface } from "./nilai-raport-repository-interface";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";

export interface NilaiRaportServiceInterface {
    repo:NilaiRaportRepositoryInterface,
    /**
     * 
     * @param param {data:T, rombel:string, schema: SchemaType}
     */
    update(param:Record<string, any>):Promise<ApiResponse<NilaiRaportSheetType>>,
    create(param:Record<string, any>):Promise<ApiResponse<NilaiRaportSheetType>>
}