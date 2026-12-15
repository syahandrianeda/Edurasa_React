import type { KokurikulerKegiatanAppType, KokurikulerKegiatanSheetType } from "~/types/kokurikuler/kokurikuler-kegiatan-sheet-type";
import { resolveNumber, resolveString } from "./_resolver";
import DtoKokurikulerTema from "./dto-kokurikuler-tema";
import type { KokurikulerTemaSheetType } from "~/types/kokurikuler/kokurikuler-tema-sheet-type";

export default class DtoKokurikulerKegiatan{
    static fromSheet(data:Record<string, any>):KokurikulerKegiatanSheetType{
        const tema:KokurikulerTemaSheetType = DtoKokurikulerTema.fromSheet(data);
        return {
            ...tema,
            idbaris: resolveNumber(data.idbaris),
            idbaris_tema: resolveNumber(data.idbaris_tema),
            nama_kegiatan: resolveString(data.nama_kegiatan),
            jenis_kegiatan: resolveString(data.jenis_kegiatan),
            tujuan_akhir_kegiatan: resolveString(data.tujuan_akhir_kegiatan),
        }
    }

    static arrayFromSheet(data:Record<string, any>[]):KokurikulerKegiatanSheetType[]{
        return data.map(this.fromSheet);
    }

    static fromSheetToApp(data:Record<string, any>):KokurikulerKegiatanAppType{
        const toSheet = DtoKokurikulerKegiatan.fromSheet(data);
        return {
            ...toSheet,
            profil_lulusan:[],
            profil_lulusan_byUser:[]

        }
    }
}