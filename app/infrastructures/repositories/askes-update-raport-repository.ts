import type { ApiResponse } from "~/configs/appscript-config";
import AppScriptSheet from "~/configs/appscript-sheet";
import type { AksesUpdateRaportRepositoryInterface } from "~/domain/interfaces/akses-update-raport-repository-interface";
import type { AksesUpdateRaportSheetType } from "~/types/akses-raport/akses-raport-sheet-type";

export default class AkesesUpdateRaportRepository extends AppScriptSheet implements AksesUpdateRaportRepositoryInterface {
    constructor(){
        super()
    }

    async update(param: Record<string, any>): Promise<ApiResponse<AksesUpdateRaportSheetType>> {
        try{
            const paramUpdate = {
                data: JSON.stringify(param.data),
                key_match:'idbaris',
                key_index:'idbaris',
                schema:JSON.stringify(param.schema),
                action:'upsertBaru'
            }
            this. paramSheetKurikulumTabAkesUpdateRaport = paramUpdate
            const respon =  await this.postBody(this. paramSheetKurikulumTabAkesUpdateRaport);
            
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }

    async create(param: Record<string, any>): Promise<ApiResponse<AksesUpdateRaportSheetType>> {
        try{
            const paramUpdate = {
                data: JSON.stringify(param.data),
                key_match:'idbaris',
                key_index:'idbaris',
                schema:JSON.stringify(param.schema),
                action:'upsertBaru'
            }
            this. paramSheetKurikulumTabAkesUpdateRaport = paramUpdate
            const respon =  await this.postBody(this. paramSheetKurikulumTabAkesUpdateRaport);
            
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }
}