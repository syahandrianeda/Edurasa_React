import type { ApiResponse } from "~/configs/appscript-config";
import AppScriptSheet, { type ParamUpdateRecord } from "~/configs/appscript-sheet";
import type { KktpRepositoryInterface } from "~/domain/interfaces/kktp-respository-interface";
import type { KktpSheetType } from "~/types/kktp/kktp-sheet";

export default class KktpRepository extends AppScriptSheet implements KktpRepositoryInterface{
    async update(param: Record<string, any>): Promise<ApiResponse<KktpSheetType>> {
        this.paramKurikulumKktp = param;
        console.log(this.paramKurikulumKktp)
        try{
           const respon = await this.postBody(this.paramKurikulumKktp);
            
            if(respon.success){
                return this.responActionRead(respon);
            }
            throw new Error(respon?.message ?? 'Service Gagal',{cause:respon})
        }catch(er){
            throw er instanceof Error ? er : new Error(String(er))
        }
    }
    async create(param: ParamUpdateRecord<KktpSheetType>): Promise<ApiResponse<KktpSheetType>> {
        this.paramKurikulumKktp = param;
        console.log(this.paramKurikulumKktp)
        try{
           const respon = await this.postBody(this.paramKurikulumKktp);
            
            if(respon.success){
                return this.responActionRead(respon);
            }
            throw new Error(respon?.message ?? 'Service Gagal',{cause:respon})
        }catch(er){
            throw er instanceof Error ? er : new Error(String(er))
        }
    }
    
}