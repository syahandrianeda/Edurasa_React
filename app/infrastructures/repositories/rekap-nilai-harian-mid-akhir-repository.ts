import type { ApiResponse } from "~/configs/appscript-config";
import AppScriptSheet from "~/configs/appscript-sheet";
import type { ImportKategoriAssesmenSkorKdRepositoryInterface } from "~/domain/interfaces/import-kategori-assesmen-skor-kd-repo-interface";
import { getNumberFromString } from "~/lib/get-number";
import { namaTab } from "~/lib/nama-tab-environment";
import type { ValidatedResponseSiswa } from "~/types/penilaian/rekap_sementara_sheet_type";

export default class RekapNilaiHarianMidAkhirRepository extends AppScriptSheet implements ImportKategoriAssesmenSkorKdRepositoryInterface{
    constructor(){
        super()
    }

    createIdssJenjang(jenjang: number): string {
        return this.idssNilai(jenjang);
    }

    async update(param: Record<string, any>): Promise<ApiResponse<ValidatedResponseSiswa>> {
          try{
            const jenjang = getNumberFromString(param.rombel)
            const idss = this.createIdssJenjang(jenjang)
            const tab = namaTab(param.tab)
            const paramUpdate = {
                idss,
                tab,
                data: JSON.stringify(param.data),
                key_match:'siswa_id',
                key_index:'idbaris',
                schema:JSON.stringify(param.schema),
                action:'upsertBaru'
            }
            
            const respon =  await this.postBody(paramUpdate);
            
            return this.responActionRead(respon)

        }catch(er){
            throw er
        }
    }

    async create(param: Record<string, any>): Promise<ApiResponse<ValidatedResponseSiswa>> {
        return await this.postBody(param);
    }
}