import { schemaKokurikulerTemaSheet, type KokurikulerTemaSheetType } from "./kokurikuler-tema-sheet-type";

export interface KokurikulerKegiatanSheetType extends KokurikulerTemaSheetType {
    idbaris                 : number,
    idbaris_tema	        : number,
    jenis_kegiatan	        : string,
    nama_kegiatan	        : string,
    tujuan_akhir_kegiatan	: string,
}

export interface KokurikulerKegiatanAppType extends KokurikulerKegiatanSheetType {
    profil_lulusan: number[],
    profil_lulusan_byUser: number[]
}

export const schemaKokurikulerKegiatahSheet:Record<string, string> = {
    ...schemaKokurikulerTemaSheet,
    idbaris              : 'number',
    idbaris_tema	     : 'number',
    jenis_kegiatan	      : 'text',
    nama_kegiatan	       :'text',
    tujuan_akhir_kegiatan   : 'text'
}