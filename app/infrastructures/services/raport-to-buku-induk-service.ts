import type { RaportToBukuIndukRepositoryInterface } from "~/domain/interfaces/raport-to-buku-induk-repository-interface";
import type { RaportToBukuindukServieInterface } from "~/domain/interfaces/raport-to-buku-service-interface";
import RaportToBukuIndukRepository from "../repositories/raport-to-buku-induk-repository";
import type { ApiResponse } from "~/configs/appscript-config";
import type { BukuIndukSheetType } from "~/types/buku-induk/buku-induk-sheet-type";

export default class RaportToBukuIndukService implements RaportToBukuindukServieInterface{
    constructor(public repo:RaportToBukuIndukRepositoryInterface = new RaportToBukuIndukRepository()){}

    async update(param: Record<string, any>): Promise<ApiResponse<BukuIndukSheetType>> {
        return await this.repo.update(param);
    }

    async create(param: Record<string, any>): Promise<ApiResponse<BukuIndukSheetType>> {
        return await this.repo.update(param);
    }
    
}