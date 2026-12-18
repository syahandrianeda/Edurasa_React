import type { RaportKokurikulerRepositoryInterface } from "~/domain/interfaces/raport-kokurikuler-repository-interface";
import type { RaportKokurikulerServiceInterface } from "~/domain/interfaces/raport-kokurikuler-service-interface";
import RaportKokurikulerRepository from "../repositories/raport-kokurikuler-repository";
import type { ApiResponse } from "~/configs/appscript-config";
import type { RaportKokurikulerSheetType } from "~/types/kokurikuler/raport-kokurikuler-sheet-type";

export default class RaportKokurikulerService implements RaportKokurikulerServiceInterface {
    constructor(public repo:RaportKokurikulerRepositoryInterface = new RaportKokurikulerRepository()){}
    
    async update(param: Record<string, any>): Promise<ApiResponse<RaportKokurikulerSheetType>> {
        return await this.repo.update(param);
    }

    async create(param: Record<string, any>): Promise<ApiResponse<RaportKokurikulerSheetType>> {
        return await this.repo.update(param);
    }
}