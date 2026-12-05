import type { ApiResponse } from "~/configs/appscript-config";
import type { NilaiRaportRepositoryInterface } from "~/domain/interfaces/nilai-raport-repository-interface";
import type { NilaiRaportServiceInterface } from "~/domain/interfaces/nilai-raport-service-interface";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";
import NilaiRaportRepository from "../repositories/nilai-raport-repository";

export default class NilaiRaportService implements NilaiRaportServiceInterface{
    constructor(public repo:NilaiRaportRepositoryInterface = new NilaiRaportRepository()){}

    /**
     * 
     * @param param : {data:T, rombel:string, schema: SchemaType}
     * @returns 
     */
    async update(param: Record<string, any>): Promise<ApiResponse<NilaiRaportSheetType>> {
        
        return await this.repo.update(param);
    }
    
    async create(param: Record<string, any>): Promise<ApiResponse<NilaiRaportSheetType>> {
        return await this.repo.update(param);
    }
}