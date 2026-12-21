import type { ApiResponse } from "~/configs/appscript-config";
import AppScriptSheet from "~/configs/appscript-sheet";
import type { ResponNilaiSiswaRepositoryInterface } from "~/domain/interfaces/respon-nilai-siswa-repository-interface";
import type { NilaiSiswaSheetType } from "~/types/penilaian/nilai-siswa-sheet-type";

export default class ResponNilaiSheetRepository extends AppScriptSheet implements ResponNilaiSiswaRepositoryInterface{
    constructor(){
        super()
    }

    async update(param: Record<string, any>): Promise<ApiResponse<NilaiSiswaSheetType>> {
         try{
            const paramUpdate = {
                data: JSON.stringify(param.data),
                key_match:'idbaris',
                key_index:'idbaris',
                schema:JSON.stringify(param.schema),
                action:'upsertBaru'
            }
            const parameter = this.buildSheetNilaiTabTagihanRespon(param.rombel, paramUpdate);
            const respon =  await this.postBody(parameter);
            
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }

    async create(param: Record<string, any>): Promise<ApiResponse<NilaiSiswaSheetType>> {
         try{
            const paramUpdate = {
                data: JSON.stringify(param.data),
                key_match:'idbaris',
                key_index:'idbaris',
                schema:JSON.stringify(param.schema),
                action:'upsertBaru'
            }
            const parameter = this.buildSheetNilaiTabTagihanRespon(param.rombel, paramUpdate);
            const respon =  await this.postBody(parameter);
            
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }
}
