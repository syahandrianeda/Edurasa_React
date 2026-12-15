import type { ApiResponse } from "~/configs/appscript-config";
import AppScriptSheet from "~/configs/appscript-sheet";
import type { DataKokurikulerRepositoryInterface } from "~/domain/interfaces/data-kokurikuler-repository-interface";
import type { DataKokurikulerSheetType } from "~/types/kokurikuler/data-kokurikuler-sheet-type";

export default class DataKokurikulerRepository extends AppScriptSheet implements DataKokurikulerRepositoryInterface{
    constructor(){
        super()
    }

    async update(param: Record<string, any>): Promise<ApiResponse<DataKokurikulerSheetType>> {
         try{
            const paramUpdate = {
                data: JSON.stringify(param.data),
                key_match:'idbaris',
                key_index:'idbaris',
                schema:JSON.stringify(param.schema),
                action:'upsertBaru'
            }
            this.paramSheetKokurikulerTabDataKokurikuler = paramUpdate
            const respon =  await this.postBody(this.paramSheetKokurikulerTabDataKokurikuler);
            
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }

    async create(param: Record<string, any>): Promise<ApiResponse<DataKokurikulerSheetType>> {
        return this.postBody(param)
    }
}