import type { NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";

type keyPerkembanganFisikType =
    | "idbaris"
    | "idsiswa"
    | "namasiswa"
    | "rombel"
    | "dataBeratBadan"
    | "dataTinggiBadan"
    ;
export interface PengolahanPerkembanganFisik extends Pick<NilaiRaportAppType,keyPerkembanganFisikType> {}