import type { EkskrakurikurikulerDataType } from "~/domain/ekstrakurikuler/ekstrakurikuler-type";
import type { SiswaType } from "~/types/siswa";
import type { KesehatanRaportInterface } from "../KesehatanRaportInterface";

export interface DataItemNilaiRaport {
    kelompok: string,
    isAgama:boolean,
    noUrut: number,
    mapelName: string,
    nilaiRaportMapel: number|null,
    deskripsiRaportMapel: string | null
}
export interface KelompokDataItemNilaiRaport{
    namaGrup: string,
    data:DataItemNilaiRaport[]
}
export interface HalamanIsiRaportType {
    dataSiswa: SiswaType,
    dataNilai: KelompokDataItemNilaiRaport[],
    dataEkskul: EkskrakurikurikulerDataType['nilaiEkskul'],
    perkembanganKesehatan:KesehatanRaportInterface|null,
    
    kokurikuler: any,
    perkembanganFisik: any,
    dataPrestasi: any,
    kehadiran: any,
    saran: any,
    keputusanKenaikan: any,
    dataKurikulum: any,
    titimangsaa: Date,
    

}