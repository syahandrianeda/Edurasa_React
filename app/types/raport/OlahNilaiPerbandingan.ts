import type { DataRekapRaportOlahNilaiView, RekapOlahNilaiView } from "~/domain/raport/types/rekap-raport-olah-nilai-view";
import type { NilaiRaportAppType } from "./nilai-raport-sheet-type";
import type { jp_mapelApp } from "../mapel/jp_mapel";

export type DataSemesterSebelumnyaOlahPerbandingan = RekapOlahNilaiView & {
    nilaiSebelumnya: number|null ,
    existInLast:boolean,
    
    
}
export interface OlahNilaiPerbandinganDataType extends Omit<DataRekapRaportOlahNilaiView, "dataNilai"> {
    dataNilai: DataSemesterSebelumnyaOlahPerbandingan[],
    dataIdentitasMapelSebelumnya: jp_mapelApp[];
    jumlahNilaiSebelumnya: number|null,
    rerataSebelumnya:number|null,
    rangkingSebelumnya:number|null
}