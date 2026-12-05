import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif"
import type { jp_mapelApp } from "~/types/mapel/jp_mapel"

export type RekapOlahNilaiView = {
    mapel: jp_mapelApp,
    nilai?:number |null,
    asMember:boolean,
    
    
    
}
export type DataRekapRaportOlahNilaiView = {
    idbaris:number,
    dataSiswa: SiswaWithValidation,
    dataIdentitasMapel: jp_mapelApp[],
    dataNilai:RekapOlahNilaiView [],
    jumlahNilai:number|null,
    rerata:number|null,
    rangking:number|null
}