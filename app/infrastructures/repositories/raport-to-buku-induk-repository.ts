import type { ApiResponse } from "~/configs/appscript-config";
import AppScriptSheet from "~/configs/appscript-sheet";
import type { RaportToBukuIndukRepositoryInterface } from "~/domain/interfaces/raport-to-buku-induk-repository-interface";
import type { BukuIndukSheetType } from "~/types/buku-induk/buku-induk-sheet-type";

export default class RaportToBukuIndukRepository extends AppScriptSheet implements RaportToBukuIndukRepositoryInterface {
    constructor(){
        super()
    }

    async update(param: Record<string, any>): Promise<ApiResponse<BukuIndukSheetType>> {
         try{
            const paramUpdate = {
                data: JSON.stringify(param.data),
                key_match:'idbaris',
                key_index:'idbaris',
                schema:JSON.stringify(param.schema),
                action:'upsertBaru'
            }
            const parameter = this.getParamSheetInduk(param.shortTapel, paramUpdate)
            const respon =  await this.postBody(parameter);
            
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }

    async create(param: Record<string, any>): Promise<ApiResponse<BukuIndukSheetType>> {
        try{
            const paramUpdate = {
                data: JSON.stringify(param.data),
                key_match:'idbaris',
                key_index:'idbaris',
                schema:JSON.stringify(param.schema),
                action:'upsertBaru'
            }
            const parameter = this.getParamSheetInduk(param.shortTapel, paramUpdate)
            const respon =  await this.postBody(parameter);
            
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }
}