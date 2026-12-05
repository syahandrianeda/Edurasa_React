import type { ApiResponse } from "~/configs/appscript-config";
import AppScriptSheet from "~/configs/appscript-sheet";
import type { SettingPredikatRespositoryInterface } from "~/domain/interfaces/setting-predikat-repository-interface";
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type";

export default class SettingPredikatRepository extends AppScriptSheet implements SettingPredikatRespositoryInterface {
    constructor(){
            super();
        }
    async update(param: Record<string, any>): Promise<ApiResponse<SettingPredikatSheetType>> {
        // return await this.postBody(param)
        try{
            
            this.paramSheetKurikulumTabSettingPredikat = param;
            const respon = await this.postBody(this.paramSheetKurikulumTabSettingPredikat);
            
            return this.responActionRead(respon);
       }catch(er){
                // return this.responActionError(error);
                 throw er instanceof Error ? er : new Error(String(er))
            }
    }
    async create(param: Record<string, any>): Promise<ApiResponse<SettingPredikatSheetType>> {
        try{
            
            this.paramSheetKurikulumTabSettingPredikat = param;
            const respon = await this.postBody(this.paramSheetKurikulumTabSettingPredikat);
            
            return this.responActionRead(respon);
       }catch(er){
                // return this.responActionError(error);
                 throw er instanceof Error ? er : new Error(String(er))
            }
    }
}