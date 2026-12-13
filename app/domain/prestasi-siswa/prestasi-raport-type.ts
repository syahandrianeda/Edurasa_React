import type { NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";

export type KeyPrestasi = 
    | 'idbaris'
    | 'idsiswa'
    | 'namasiswa'
    | 'rombel'
    | 'dataPrestasi'
    ;


export type PengolahanPrestasiRaport = Pick<NilaiRaportAppType, KeyPrestasi>;

