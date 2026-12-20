import type { SiswaType } from "~/types/siswa";

export interface NilaiEkskulSiswa {
    ekskul_name: string|null,
    ekskul_nilai: string|null,
    ekskul_deskripsi: string|null,
}

export interface EkskrakurikurikulerDataType{
    idbaris:number,
    idsiswa: number,
    namasiswa:string,
    nisn:string,
    nilaiEkskul: NilaiEkskulSiswa[],
    countEkskul: number
}

export interface EkskulAppType {
    nama: string
}

export const DataEkskulApp: EkskulAppType[] = [
    {
        nama: 'Pramuka',
    },
    {
        nama: 'Pencak Silat',
    },
    {
        nama: 'Hadroh',
    },
    {
        nama: 'Qasidah',
    },
    {
        nama: 'Tari',
    },
    {
        nama: 'Futsal',
    },
]