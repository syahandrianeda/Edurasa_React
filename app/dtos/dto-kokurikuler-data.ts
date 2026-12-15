import type { DataKokurikulerAppType, DataKokurikulerSheetType } from "~/types/kokurikuler/data-kokurikuler-sheet-type";
import DtoKokurikulerKegiatan from "./dto-kokurikuler-kegiatan";
import type { KokurikulerKegiatanSheetType } from "~/types/kokurikuler/kokurikuler-kegiatan-sheet-type";
import { numberArrayToString, resolveNumber, resolveString, stringToArrayNumber } from "./_resolver";

export default class DtoKokurikulerData{
    static fromSheetToDataKokurikulerSheetType (data:Record<string, any>):DataKokurikulerSheetType{
        const temakegiatan:KokurikulerKegiatanSheetType = DtoKokurikulerKegiatan.fromSheet(data);
        return {
            ...temakegiatan,
            idbaris: resolveNumber(data.idbaris),
            user_id: resolveNumber(data.user_id),
            idbaris_kegiatan: resolveNumber(data.idbaris_kegiatan),
            profil_lulusan_id: resolveString(data.profil_lulusan_id),


        }
    }
    static arrayFromSheetToDataKokurikulerSheetType(data:Record<string, any>[]):DataKokurikulerSheetType[]{
        return data.map(this.fromSheetToDataKokurikulerSheetType);
    }

    static fromSheetToDataKokurikulerAppType(data:Record<string, any>):DataKokurikulerAppType{
        const toSheet = DtoKokurikulerData.fromSheetToDataKokurikulerSheetType(data);
       return {
            ...toSheet,
            profil_lulusan_id: stringToArrayNumber(data.profil_lulusan_id)
       }
    }
    
    static arrayFromSheeetToDataKokurikulerAppType(data:Record<string, any>[]):DataKokurikulerAppType[]{
        return data.map(this.fromSheetToDataKokurikulerAppType)
    }

    static fromAppToSheet(data:DataKokurikulerAppType):DataKokurikulerSheetType{
        const {
            idbaris,
            idbaris_kegiatan,
            idbaris_tema,
            subtema,
            tema,
            jenis_kegiatan,
            nama_kegiatan,
            tujuan_akhir_kegiatan,
            fase,
            user_id,
            profil_lulusan_id
        } = data
        return {
            
            idbaris,
            idbaris_kegiatan,
            idbaris_tema,
            subtema,
            tema,
            jenis_kegiatan,
            nama_kegiatan,
            tujuan_akhir_kegiatan,
            fase,
            user_id,
            profil_lulusan_id: numberArrayToString(profil_lulusan_id)
        }

    }

    static arrayFromAppToSheet(data:DataKokurikulerAppType[]):DataKokurikulerSheetType[]{
        return data.map(this.fromAppToSheet);
    }

   
}