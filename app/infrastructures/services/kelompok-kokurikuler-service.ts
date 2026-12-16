import type { KelompokKokurikulerRepositoryInterface } from "~/domain/interfaces/kelompok-kokurikuler-repository-interface";
import KelompokKokurikulerRepository from "../repositories/kelompok-kokurikuler-repository";
import type { ApiResponse } from "~/configs/appscript-config";
import type { KelompokKokurikulerServiceInterface } from "~/domain/interfaces/kelompok-kokurikuler-service-interface";
import type { KelompokKokurikulerSheetType } from "~/types/kokurikuler/kelompok-kokurikuler-type";

export default class KelompokKokurikulerService implements KelompokKokurikulerServiceInterface {
    constructor(public repo:KelompokKokurikulerRepositoryInterface = new KelompokKokurikulerRepository()){
        
    }
    
    async update(param: Record<string, any>): Promise<ApiResponse<KelompokKokurikulerSheetType>> {
        return await this.repo.update(param)
    }

    async create(param: Record<string, any>): Promise<ApiResponse<KelompokKokurikulerSheetType>> {
        return this.repo.update(param)
    }

}