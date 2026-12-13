import type { SaranBukuIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";

export type KeyPengolahanSaranRaportType = 
    | 'idbaris'
    | "idsiswa"
    | "namasiswa"
    | "rombel";
    
export type PengolahanSaranRaportType = Pick<NilaiRaportAppType,KeyPengolahanSaranRaportType|keyof SaranBukuIndukType>