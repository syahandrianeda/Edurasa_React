import type { ApiResponse } from "~/configs/appscript-config";
import AppScriptSheet from "~/configs/appscript-sheet";
import type { KelompokKokurikulerRepositoryInterface } from "~/domain/interfaces/kelompok-kokurikuler-repository-interface";
import type { DataKokurikulerSheetType } from "~/types/kokurikuler/data-kokurikuler-sheet-type";
import type { KelompokKokurikulerSheetType } from "~/types/kokurikuler/kelompok-kokurikuler-type";

export default class KelompokKokurikulerRepository extends AppScriptSheet implements KelompokKokurikulerRepositoryInterface{
    
    async update(param: Record<string, any>): Promise<ApiResponse<KelompokKokurikulerSheetType>> {
        try{
            const paramUpdate = {
                data: JSON.stringify(param.data),
                key_match:'rombel',
                key_index:'idbaris',
                schema:JSON.stringify(param.schema),
                action:'upsertBaru'
            }
            this.paramSheetKokurikulerTabKelompokKokurikuler = paramUpdate
            const respon =  await this.postBody(this.paramSheetKokurikulerTabKelompokKokurikuler);
            
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }

    async create(param: Record<string, any>): Promise<ApiResponse<KelompokKokurikulerSheetType>> {
        try{
            const paramUpdate = {
                data: JSON.stringify(param.data),
                key_match:'rombel',
                key_index:'idbaris',
                schema:JSON.stringify(param.schema),
                action:'upsertBaru'
            }
            this.paramSheetKokurikulerTabKelompokKokurikuler = paramUpdate
            const respon =  await this.postBody(this.paramSheetKokurikulerTabKelompokKokurikuler);
            
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }
}