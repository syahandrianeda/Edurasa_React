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
            const schemaByField:Record<string, string> = {
                idbaris: 'number',
                useTtd_walas: 'number',
                useTtd_kepsek: 'number',
                useStempel: 'number',
                hasRegisteredMapel: 'number',
                refrensi_deskripsi_mapel: 'text',
                titimangsa_raport:'date'
            };
            const schema = Object.fromEntries(
                Object.entries(schemaByField).filter(([field]) => Object.hasOwn(param, field))
            );
            const paramUpdate = {
                data: JSON.stringify([param]),
                key_match:'idbaris',
                key_index:'idbaris',
                schema:JSON.stringify(schema),
                action:'upsertBaru'
            }
            this.createSheetNilaiTabSettingRaport(param.rombel, paramUpdate);
            const respon =  await this.postBody(this.sheetNilaiTabSettingRaport);
            
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }

    async create(param: Record<string, any>): Promise<ApiResponse<SettingRaportSheetType>> {
        return await this.postBody(param);
    }
}