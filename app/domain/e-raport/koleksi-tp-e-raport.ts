import type { InterfaceMapel } from "~/types/mapel/mapel";
import type { TypeStrukturRefrenceDescription } from "../raport/types/TypeStrukturRefrenceDescription";

export interface DataKompetensiERaport {
    id: number, 
    description: string, 
    type: TypeStrukturRefrenceDescription
}
export interface KoleksiKompetensiERaport {
    kodeMapel:InterfaceMapel['kode'],
    nama_mapel:string,
    dataKompetensi: DataKompetensiERaport[]
}

export interface DataKompetensiMaxMinERaport extends DataKompetensiERaport{
    isMax:boolean, isMin:boolean
}
export interface DataNilaiERaport  {
    nilai: number|null
    kodeMapel:InterfaceMapel['kode'],
    dataKompetensiMaxMinERaport: DataKompetensiMaxMinERaport[]
}
export interface KoleksiNilaiERaportDanKompetensinya {
    id:number, 
    nama_siswa: string, 
    nisn: string, 
    rombel: string, 
    dataNilai: DataNilaiERaport[]
}