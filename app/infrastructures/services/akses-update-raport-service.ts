import type { AksesUpdateRaportRepositoryInterface } from "~/domain/interfaces/akses-update-raport-repository-interface";
import type { AksesUpdateRaportServiceInterface } from "~/domain/interfaces/akses-update-raport-service-interface";
import AkesesUpdateRaportRepository from "../repositories/askes-update-raport-repository";
import type { ApiResponse } from "~/configs/appscript-config";
import type { AksesUpdateRaportSheetType } from "~/types/akses-raport/akses-raport-sheet-type";

export default class AksesUpdateRaportService implements AksesUpdateRaportServiceInterface {
    constructor(public repo:AksesUpdateRaportRepositoryInterface = new AkesesUpdateRaportRepository()){}

    async update(param: Record<string, any>): Promise<ApiResponse<AksesUpdateRaportSheetType>> {
            return await this.repo.update(param)
    }

    async create(param: Record<string, any>): Promise<ApiResponse<AksesUpdateRaportSheetType>> {
        return await this.repo.update(param)
    }
}