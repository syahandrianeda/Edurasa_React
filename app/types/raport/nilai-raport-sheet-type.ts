import type { TitimangsaRaportBukuInduk, TitimangsaRaportBukuIndukSheet } from "../buku-induk/buku-induk-sheet-type";
import type { InterfaceMapel } from "../mapel/mapel"

/** tipe data yang ditujukan untk spreadsheet nilai masing-masing jenjang pada tab 'nilai_raport' */
export const namaTabSheetNilaiRaport:string = 'nilai_raport'; /// tanpa embel-embel rombel/jenjang
export interface IdentitasRaport {
    idsiswa: number,
    namasiswa: string,
    rombel:string
    nis:string,
    nisn:string,
    tempatlahir:string
    tanggallahir:string
}

export interface SemesterTapelRaport {
    semester: number,
    tapelshort: number // contoh: 2324, 2526, 2627
}

export interface NilaiKeyMapel{
    [key: InterfaceMapel['kode']] : number|null|undefined
}


export interface NilaiRaportSheetType extends IdentitasRaport, SemesterTapelRaport,TitimangsaRaportBukuIndukSheet{
    idbaris:number,
    [key: InterfaceMapel['kode']] : number|string
}
export interface NilaiRaportAppType extends Omit<IdentitasRaport, 'tanggallahir'>, SemesterTapelRaport, Partial<TitimangsaRaportBukuInduk>{
    idbaris:number,
    tanggallahir: Date|null,
    dataNilai?:NilaiKeyMapel,
    

}