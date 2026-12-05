import type { ApiResponse } from "~/configs/appscript-config";
import AppScriptSheet from "~/configs/appscript-sheet";
import type { NilaiRaportRepositoryInterface } from "~/domain/interfaces/nilai-raport-repository-interface";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";

export default class NilaiRaportRepository extends AppScriptSheet implements NilaiRaportRepositoryInterface{
    constructor(){
        super()
    }

    /**
     * 
     * @param param {data:T, rombel:string, schema: SchemaType}
     * @returns 
     */
    async update(param: Record<string, any>): Promise<ApiResponse<NilaiRaportSheetType>> {
        try{
            const paramUpdate = {
                data: JSON.stringify(param.data),
                key_match:'idsiswa',
                key_index:'idbaris',
                schema:JSON.stringify(param.schema),
                action:'upsertBaru'
            }
            this.createSheetNilaiTabNilaiRaport(param.rombel, paramUpdate);
            const respon =  await this.postBody(this.paramSheetNilaiTabNilaiRaport);
            console.log('repository',{respon})
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }
    async create(param: Record<string, any>): Promise<ApiResponse<NilaiRaportSheetType>> {
        try{
            const paramUpdate = {
                data: JSON.stringify(param.data),
                key_match:'idbaris',
                key_index:'idbaris',
                schema:JSON.stringify(param.schema),
                action:'upsertBaru'
            }
            this.createSheetNilaiTabNilaiRaport(param.rombel, paramUpdate);
            const respon =  await this.postBody(this.sheetNilaiTabSettingRaport);
            console.log('repository',{respon})
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }
}