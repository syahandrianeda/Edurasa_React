import type { SiswaType } from "~/types/siswa";
import type { JenisKurikulumType } from "../../kurikulum/jenis-kurikulum-type";
import type { PrestasiRaportInterface } from "./PrestasiRaportInterface";
import type { EkstrakurikulerRaportInterface } from "./EkstrakurikulerRaportInterface";
import type { BeratBadanRaportInterface } from "./BeratBadanRaportInterface";
import type { TinggiBadanRaportInterface } from "./TinggiBadanRaportInterface";
import type { NilaiRaportInterface } from "./NilaiRaportInterface";
import type { KesehatanRaportInterface } from "./KesehatanRaportInterface";

export interface RaportIntarface {
    dataSiswa:SiswaType,
    dataNilaiRaportResponSiswa:NilaiRaportInterface[]
    dataNilaiRaportSheetKd: NilaiRaportInterface[],
    dataNilaiRaport:NilaiRaportInterface[],
    /** data isi keterangan lainnya di raport */
    // dataTinggiBadan:TinggiBadanRaportInterface[]
    // dataBeratBadan: BeratBadanRaportInterface[]
    // dataPrestasi: PrestasiRaportInterface[]
    // dataEkstrakurikuler: EkstrakurikulerRaportInterface[]
    // dataKesehatan: KesehatanRaportInterface[];
    // waliKelasNama:string,
    // waliKelasNip:string,
    // kepsekNama:string,
    // nipKepsek:string,
    // kurikulum:JenisKurikulumType
    // saran:string,
    // titimangsaRapor:Date
}
