import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import type { TypeStrukturRefrenceDescription } from "../TypeStrukturRefrenceDescription";
import type { DeskripsiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";
import type { ReactNode } from "react";


export interface SettingMapelDeskripsi extends DeskripsiRaportAppType{//Omit<DeskripsiRaportAppType,"nilai_raport"|"id_max"|"id_min"|"predikat">{
    mapel?:jp_mapelApp,
    nilai_raport: number|null,
    kompetensi_selected: TypeStrukturRefrenceDescription,
    
    // id_max:number|null,
    // id_min:number|null,
    // kompetensi_max_id: number|null,
    // kompetensi_min_id: number|null,
    // kompetensi_max_desctription?: string
    // kompetensi_min_desctription?: string,
    // mapel_description: string
}
export interface DataSettingOlahDeskripsiType {
    siswa: SiswaWithValidation,
    data:SettingMapelDeskripsi,
    getDescriptionRaport:(predikatMax:string, deskripsiMax:string, predikatMin:string, deskripsiMin:string)=>string
    idbaris:number,
    deskripsiExist:boolean
}
export const textPrefixDeskripsi = `Mencapai kompetensi dengan `;
export const textSparatorDeskripsi = ` dalam hal `;
export function functionGetDescriptionString(predikatMax:string, deskripsiMax:string, predikatMin:string, deskripsiMin:string):string {
                 
     if(predikatMax==='' || deskripsiMax === '' || predikatMin === '' || predikatMin === '') return '';
    return textPrefixDeskripsi + predikatMax +  textSparatorDeskripsi + deskripsiMax+',\r ' + predikatMin +  textSparatorDeskripsi + deskripsiMin
}