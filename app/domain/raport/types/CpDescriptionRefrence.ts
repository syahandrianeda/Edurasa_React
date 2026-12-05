import type { StrukturCpInterface, StrukturTpInterface, StrukturAtpInterface } from "~/domain/trees-struktur-kurikulum";

// interface SourcesNilaiRaportInterface{
//     nilaiRaport: number|null;
//     source: SourceNilaiKatetoriTagihanType[]
// }
export interface CpDescriptionRefrence extends StrukturCpInterface {
    skorCp: number;
}
export interface TpDescriptionRefrence extends StrukturTpInterface {
    skorTp: number;
}
export interface AtpDescriptionRefrence extends StrukturAtpInterface {
    skorAtp: number;
}
export interface MakMinAtp {
    max: AtpDescriptionRefrence | null;
    min: AtpDescriptionRefrence | null;
}
export interface MakMinTp {
    max: TpDescriptionRefrence | null;
    min: TpDescriptionRefrence | null;
}
export interface MakMinCp {
    max: CpDescriptionRefrence | null;
    min: CpDescriptionRefrence | null;
}
