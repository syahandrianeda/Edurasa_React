import type { KktpRepositoryInterface } from "~/domain/interfaces/kktp-respository-interface";
import type { KktpServiceInterface } from "~/domain/interfaces/kktp-service-interface";
import KktpRepository from "../repositories/kktp-repository";
import type { ApiResponse } from "~/configs/appscript-config";
import type { KktpSheetType } from "~/types/kktp/kktp-sheet";
import type { ParamUpdateRecord } from "~/configs/appscript-sheet";

export default class KktpService implements KktpServiceInterface{
    constructor(public repo: KktpRepositoryInterface = new KktpRepository()) {}
    
    async update(param: Record<string, any>): Promise<ApiResponse<KktpSheetType>> {
        
        const newParam ={
            data:JSON.stringify(param),
            key_index: 'idbaris',
            key_match: 'idbaris',
            schema:JSON.stringify({
                idbaris:'number',
                jenjang:'number',
                kkm: 'number',
                pengayaan:'number',
                kodemapel: 'text'

            }),
            action: 'upsertBaru'
        }
        
        return await this.repo.update(newParam)
    }
    async create(param: Record<string, any>): Promise<ApiResponse<KktpSheetType>> {
         const newParam ={
            data:JSON.stringify([param]),
            key_index: 'idbaris',
            key_match: 'idbaris',
            schema:JSON.stringify({
                idbaris:'number',
                jenjang:'number',
                kkm: 'number',
                pengayaan:'number'

            }),
            action: 'upsertBaru'
        }
        
        return await this.repo.update(newParam)
    }
}