import type { ApiResponse } from "~/configs/appscript-config";
import AppScriptSheet from "~/configs/appscript-sheet";
import type { SettingRaportRepositoryInterface } from "~/domain/interfaces/setting-raport-repository-interface";
import type { SettingRaportSheetType } from "~/types/raport/setting-raport-type";

export default class SettingRaportRepository extends AppScriptSheet implements SettingRaportRepositoryInterface{
    constructor(){
            super();
        }
    async update(param: Record<string, any>): Promise<ApiResponse<SettingRaportSheetType>> {
        try{
            const paramUpdate = {
                data: JSON.stringify([param]),
                key_match:'idbaris',
                key_index:'idbaris',
                schema:JSON.stringify({
                    idbaris: 'number',
                    useTtd_walas: 'number',
                    useTtd_kepsek: 'number',
                    useStempel: 'number',
                    hasRegisteredMapel: 'number',
                    titimangsa_raport:'date'
                }),
                action:'upsertBaru'
            }
            this.createSheetNilaiTabSettingRaport(param.rombel, paramUpdate);
            const respon =  await this.postBody(this.sheetNilaiTabSettingRaport);
            console.log('repository',{respon})
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }

    async create(param: Record<string, any>): Promise<ApiResponse<SettingRaportSheetType>> {
        return await this.postBody(param);
    }
}