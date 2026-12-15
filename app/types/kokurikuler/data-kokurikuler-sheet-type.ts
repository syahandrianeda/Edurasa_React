import type { UserPtk } from "..";
import { schemaKokurikulerKegiatahSheet, type KokurikulerKegiatanSheetType } from "./kokurikuler-kegiatan-sheet-type";
import type { ProfilLulusanAppType } from "./profil-lulusan-sheet-type";

export interface DataKokurikulerSheetType extends KokurikulerKegiatanSheetType {
    idbaris             : number,
    idbaris_kegiatan    : number
    profil_lulusan_id   : string,
    user_id             : number
}
export interface DataKokurikulerAppType extends Omit<DataKokurikulerSheetType, "profil_lulusan_id"> {
    profil_lulusan_id : number[]
}

export interface DataKokurikulerType extends DataKokurikulerAppType {
    profil_lulusan:ProfilLulusanAppType[],
    user?:UserPtk
}

export const schemaDataKokurikulerSheet:Record<string,string> = {
    ...schemaKokurikulerKegiatahSheet,
    idbaris : 'number',
    idbaris_kegiatan:  'number',
    profil_lulusan_id: 'text',
    user_id:    'number'
}
