import type { JenisKurikulumType } from "~/domain/kurikulum/jenis-kurikulum-type"
import type { Agama } from "../enums/agama"

export interface InterfaceMapel {
    id:number,
    nama:string,
    kode:string,
    kode_umum:string,
    muatan:string, // Kelompok Mapel (nasional dan lokal)
    grup:string, // group A/B
    kelompok:string // kelompok Agama atau umum,
    penganut?:Agama|null
    kurikulum?:JenisKurikulumType // string
}
export interface InterfaceMapelSheet {
    id:number,
    nama:string,
    kode:string,
    kode_umum:string,
    muatan:string, // Kelompok Mapel (nasional dan lokal)
    grup:string, // group A/B
    kelompok:string // kelompok Agama atau umum,
    penganut?:string
    kurikulum?:string
}
// export interface MapelRaportRombel{
//     id:number,
//     rombel:string,
//     mapel:InterfaceMapel[],
//     kelompok_agama:Agama[],
//     kelompok_umum:string[]
// }