import type { DataKokurikulerAppType } from "~/types/kokurikuler/data-kokurikuler-sheet-type";
import type { DataPenilaianKokurikulerType } from "~/types/kokurikuler/data-penilaian-kokurikuler";
import type { KelompokKokurikulerAppType, KelompokKokurikulerSheetType } from "~/types/kokurikuler/kelompok-kokurikuler-type";
import type { KokurikulerKegiatanAppType } from "~/types/kokurikuler/kokurikuler-kegiatan-sheet-type";
import type { KokurikulerTemaSheetType } from "~/types/kokurikuler/kokurikuler-tema-sheet-type";
import type { ProfilLulusanSheetType } from "~/types/kokurikuler/profil-lulusan-sheet-type";
import type { SiswaType } from "~/types/siswa";

export default class OrmKelompokKokurikuler{
    constructor(
        private readonly kelompokKokurikulerApp: KelompokKokurikulerAppType[], 
        private readonly kokurikulerKegiatanAppType: KokurikulerKegiatanAppType[],
        private readonly dataKokurikuler: DataKokurikulerAppType[],
        private readonly profilLulusanSheet: ProfilLulusanSheetType[],
        private readonly dtoKokulerRaport: DataPenilaianKokurikulerType[],
        private readonly dataSiswaRombel: SiswaType[],
        private readonly rombel:string
    ){};

    get mapperKegiatanKokurikuler():Map<number, KokurikulerKegiatanAppType>{
        return new Map<number, KokurikulerKegiatanAppType>(this.kokurikulerKegiatanAppType.map(m=>([m.idbaris, m])));
    };

    dataPelaksanaanKokurikuler(){
        const kelompokKokurikulerCurrentRombel = this.kelompokKokurikulerApp.find(s=>s.rombel === this.rombel);
        if(!kelompokKokurikulerCurrentRombel) return [];
        const currentDataSubtema = kelompokKokurikulerCurrentRombel.kokurikuler_kegiatan_id.map(kegiatan_id => {
            const kegiatanKokurler = this.mapperKegiatanKokurikuler.get(kegiatan_id);
            return {


                
            }
        })

    }
    
}