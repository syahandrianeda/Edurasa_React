import type { EkskrakurikurikulerDataType } from "~/domain/ekstrakurikuler/ekstrakurikuler-type";
import type { SiswaType } from "~/types/siswa";
import type { KesehatanRaportInterface } from "../KesehatanRaportInterface";
import type { BeratBadanRaportInterface } from "../BeratBadanRaportInterface";
import type { BeratBadanIndukType, RekapAbsensiBukuIndukType, TinggiBadangIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { PrestasiRaportInterface } from "../PrestasiRaportInterface";
import type { DeskripsiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";

export interface DataItemNilaiRaport {
    kelompok: string,
    isAgama:boolean,
    noUrut: number,
    mapelName: string,
    kode:string, 
    nilaiRaportMapel: number|null,
    deskripsiRaportMapel: string | null
}
export interface KelompokDataItemNilaiRaport{
    namaGrup: string,
    data:DataItemNilaiRaport[]
}
export interface PerkembanganFisikHalamanisiRaport {
    tinggiBadan:{semester1:number, semester2:number}//TinggiBadanRaportInterface[]
    beratBadan: BeratBadanRaportInterface[]
    
}
export interface HalamanIsiRaportType {
    dataSiswa: SiswaType,
    dataNilai: KelompokDataItemNilaiRaport[],
    dataEkskul: EkskrakurikurikulerDataType['nilaiEkskul'],
    perkembanganKesehatan:KesehatanRaportInterface|null,
    raportKokurikuler: string,
    dataDeskripsi: DeskripsiRaportAppType[]
    // perkembanganFisik: PerkembanganFisikHalamanisiRaport,
    dataTinggiBadan?:TinggiBadangIndukType,
    dataBeratBadan?:BeratBadanIndukType,
    
    kokurikuler: any,
    dataPrestasi: PrestasiRaportInterface[],
    kehadiran?: RekapAbsensiBukuIndukType,
    saran: string,
    keputusanKenaikan: any,
    dataKurikulum: any,
    titimangsaa: Date,
    

}