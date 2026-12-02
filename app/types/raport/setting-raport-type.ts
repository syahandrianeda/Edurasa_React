import type { TypeStrukturRefrenceDescription } from "~/domain/raport/types/RaportIntarface"
import type { InterfaceMapel } from "../mapel/mapel"

export type SettingRaportSheetType ={
    idbaris: number,
    rombel: string,
    // kompetensi_selected?: TypeStrukturRefrenceDescription,
    titimangsa_raport: string,
    refrensi_deskripsi_mapel:string,
    kepsek_name: string, 
    kepsek_nip: string,
    walikelas_name:string, 
    walikelas_nip: string,
    useTtd_walas: number
    useTtd_kepsek: number
    useStempel: number,
    hasRegisteredMapel: number,
}
export type RefrensiDeskripsiMapel = {
    kode_mapel: InterfaceMapel['kode'],
    mapel_name: InterfaceMapel['nama'],
    kompetensi: TypeStrukturRefrenceDescription
}
export type SettingRaportAppType ={
    idbaris: number,
    rombel: string,
    // kompetensi_selected?: TypeStrukturRefrenceDescription,
    titimangsa_raport?: Date,
    refrensi_deskripsi_mapel?:RefrensiDeskripsiMapel[],
    kepsek_name: string, 
    kepsek_nip: string,
    walikelas_name:string, 
    walikelas_nip: string,
    useTtd_walas: boolean
    useTtd_kepsek: boolean
    useStempel: boolean,
    hasRegisteredMapel:boolean
}