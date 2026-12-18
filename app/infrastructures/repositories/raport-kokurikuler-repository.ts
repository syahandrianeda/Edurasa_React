import type { ApiResponse } from "~/configs/appscript-config";
import AppScriptSheet from "~/configs/appscript-sheet";
import type { RaportKokurikulerRepositoryInterface } from "~/domain/interfaces/raport-kokurikuler-repository-interface";
import type { RaportKokurikulerSheetType } from "~/types/kokurikuler/raport-kokurikuler-sheet-type";

export default class RaportKokurikulerRepository extends AppScriptSheet implements RaportKokurikulerRepositoryInterface {
    constructor(){
        super()
    }
    async update(param: Record<string, any>): Promise<ApiResponse<RaportKokurikulerSheetType>> {
        try{
            const paramUpdate = {
                data: JSON.stringify(param.data),
                key_match:'siswa_id',
                key_index:'idbaris',
                schema:JSON.stringify(param.schema),
                action:'upsertBaru'
            }
            this.createSheetNilaiTabRaportKokurikuler(param.rombel, paramUpdate)
            const respon =  await this.postBody(this.paramSheetNilaiTabRaportKokurikuler);
            
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }

    async create(param: Record<string, any>): Promise<ApiResponse<RaportKokurikulerSheetType>> {
        return await this.postBody(param);
    }
}