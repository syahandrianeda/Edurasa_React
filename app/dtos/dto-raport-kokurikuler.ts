import type { JsonDataNilaiRaportKokurikuler, RaportKokurikuleAppType, RaportKokurikulerSheetType } from "~/types/kokurikuler/raport-kokurikuler-sheet-type";
import { numberArrayToString, resolveNumber, resolveString, stringToArrayNumber } from "./_resolver";
import type { CapaianProfilLulusanKokurikulerSiswa, DataPenilaianKokurikulerType, PredikatCapaianType } from "~/types/kokurikuler/data-penilaian-kokurikuler";

export default class DtoRaportKokurikuler{
    static fromSheet(data:RaportKokurikulerSheetType):RaportKokurikuleAppType{
        const json_data_nilai= DtoRaportKokurikuler.parseJsonDataNilai(data.json_data_nilai)
        return {
            idbaris: resolveNumber(data.idbaris),
            siswa_id: resolveNumber(data.siswa_id),
            nisn: resolveString(data.nisn),
            rombel: resolveString(data.rombel),
            nama_siswa: resolveString(data.nama_siswa),
            koleksi_kegiatan_id: stringToArrayNumber(data.koleksi_kegiatan_id),
            json_data_nilai,
            deskripsi_raport_kokurikuler: resolveString(data.deskripsi),
        }
    }
    static arrayFromSheet(data:RaportKokurikulerSheetType[]):RaportKokurikuleAppType[]{
        return data.map(this.fromSheet);
    }
    private static parseJsonDataNilai(item:RaportKokurikulerSheetType['json_data_nilai']):JsonDataNilaiRaportKokurikuler[]{
         if (!item?.trim()) {
             // throw new Error(
                //     `${fieldName} tidak boleh kosong.`
                // );
                // console.error()
                return []
        }

        try {
            const json = JSON.parse(item)
            return this.parsingJsonDataNilai(json)
        } catch (error) {
            console.error(error)
            return []
        } 
    }

    private static parsingJsonDataNilai(json:any):JsonDataNilaiRaportKokurikuler[]{
        
        if(typeof json === 'object' && Array.isArray(json)){
            return json.map(this.parse)
        }

        return []
    }
    static parse(data:Record<string, any>):JsonDataNilaiRaportKokurikuler{
        return {
            kegiatan_id: resolveNumber(data.kegiatan_id),
            profil_lulusan_id: resolveNumber(data.profil_lulusan_id),
            capaian_profil_lulusan: (resolveString(data.capaian_profil_lulusan)||null) as unknown as JsonDataNilaiRaportKokurikuler['capaian_profil_lulusan']

        }
    }

    static fromDataPenilaianKokurikulerToSheet(dataNilai: DataPenilaianKokurikulerType):RaportKokurikulerSheetType{
        const dataArray:JsonDataNilaiRaportKokurikuler[] = [];
        for(const items of dataNilai.dataNilai){
            const {idbaris_kegiatan, capaian_profil_lulusan} = items;
            for(const item of capaian_profil_lulusan){
                const {profil_lulusan_id, predikat} = item
                if(!predikat) continue;
                dataArray.push(
                    {
                        kegiatan_id: idbaris_kegiatan,
                        profil_lulusan_id,
                        capaian_profil_lulusan:predikat
                    }
                )
            }
        }
        
        return {
            idbaris: dataNilai.idbaris,
            siswa_id: dataNilai.siswa.id,
            nisn: dataNilai.siswa.nisn,
            rombel: dataNilai.siswa.nama_rombel,
            nama_siswa: dataNilai.siswa.pd_nama, 
            koleksi_kegiatan_id: numberArrayToString(dataNilai.dataNilai.map(m=>m.idbaris_kegiatan)),
            json_data_nilai:dataArray.length === 0?'': JSON.stringify(dataArray),
            deskripsi: resolveString(dataNilai.deskripsi_raport_kokurikuler)
        }
    }
    
    static arrayFromDataPenilaianKokurikulerToSheet(dataNilai: DataPenilaianKokurikulerType[]):RaportKokurikulerSheetType[]{
        return dataNilai.map(this.fromDataPenilaianKokurikulerToSheet)
    }
}