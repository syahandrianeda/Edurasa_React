import type { SettingRaportRepositoryInterface } from "~/domain/interfaces/setting-raport-repository-interface";
import type { SettingRaportServiceInterface } from "~/domain/interfaces/setting-raport-service-interface";
import SettingRaportRepository from "../repositories/setting-raport-repository";
import type { ApiResponse } from "~/configs/appscript-config";
import type { SettingRaportSheetType } from "~/types/raport/setting-raport-type";

export default class SettingRaportService implements SettingRaportServiceInterface{
    constructor(public repo: SettingRaportRepositoryInterface = new SettingRaportRepository()){}

    async update(param: Record<string, any>): Promise<ApiResponse<SettingRaportSheetType>> {
        
        return await this.repo.update(param);
    }

    async create(param: Record<string, any>): Promise<ApiResponse<SettingRaportSheetType>> {
        return await this.repo.update(param);
    }
}