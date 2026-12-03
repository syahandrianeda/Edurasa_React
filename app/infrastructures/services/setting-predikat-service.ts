import type { SettingPredikatRespositoryInterface } from "~/domain/interfaces/setting-predikat-repository-interface";
import type { SettingPredikatServiceInterface } from "~/domain/interfaces/setting-predikat-service-interface";
import SettingPredikatRepository from "../repositories/setting-predikat-repository";
import type { ApiResponse } from "~/configs/appscript-config";
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type";

export default class SettingPredikatService implements SettingPredikatServiceInterface{
    constructor(public repo:SettingPredikatRespositoryInterface = new SettingPredikatRepository()){}
    
    async create(param: Record<string, any>): Promise<ApiResponse<SettingPredikatSheetType>> {
        const paramUpdate = {
            data: JSON.stringify(param),
            key_match:'idbaris',
            key_index:'idbaris',
            schema:JSON.stringify({
                idbaris:'number',
                rombel:'string',
                index: 'number',
                predikat:'string',
                max: 'number',
                min: 'number'
         
            }),
            action:'upsertBaru'
        }
        return await this.repo.update(paramUpdate);
    }

    async update(param: Record<string, any>): Promise<ApiResponse<SettingPredikatSheetType>> {
        const paramUpdate = {
            data: JSON.stringify(param),
            key_match:'idbaris',
            key_index:'idbaris',
            schema:JSON.stringify({
                idbaris:'number',
                index: 'number',
                rombel:'string',
                predikat:'string',
                max: 'number',
                min: 'number'
         
            }),
            action:'upsertBaru'
        }
        return await this.repo.update(paramUpdate);
    }
}