import type { DataKokurikulerRepositoryInterface } from "~/domain/interfaces/data-kokurikuler-repository-interface";
import DataKokurikulerRepository from "../repositories/data-kokurikuler-repository";
import type { DataKokurikulerServiceInterface } from "~/domain/interfaces/data-kokurikuler-service-interface";
import type { ApiResponse } from "~/configs/appscript-config";
import type { DataKokurikulerSheetType } from "~/types/kokurikuler/data-kokurikuler-sheet-type";

export default class DataKokurikulerService implements DataKokurikulerServiceInterface {
    constructor(public repo: DataKokurikulerRepositoryInterface = new DataKokurikulerRepository())
    {}
    async update(param: Record<string, any>): Promise<ApiResponse<DataKokurikulerSheetType>> {
        return await this.repo.update(param);
    }

    async create(param: Record<string, any>): Promise<ApiResponse<DataKokurikulerSheetType>> {
        return await this.repo.update(param);
    }
}