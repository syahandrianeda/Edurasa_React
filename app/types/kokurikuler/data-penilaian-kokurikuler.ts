import type { SiswaType } from "../siswa";

export type PredikatCapaianType = 
    | 'Berkembang'
    | 'Cakap'
    | 'Mahir';

export interface CapaianProfilLulusanKokurikulerSiswa{
    profil_lulusan_id:number,
    dimensi: string, 
    subdimens: string,
    predikat: PredikatCapaianType|null
}

export interface DataNilaiKokurikulerSiswa{
    idbaris_kegiatan:number,
    jenis_kegiatan:string,
    nama_kegiatan:string,
    tujuan_akhir_kegiatan:string,
    capaian_profil_lulusan: CapaianProfilLulusanKokurikulerSiswa[]
}

export interface DataPenilaianKokurikulerType {
    idbaris:number, 
    siswa: SiswaType,
    dataNilai: DataNilaiKokurikulerSiswa[],
    deskripsi_raport_kokurikuler:string
}

export interface DataPenilaianKokurikulerSheetType{
    idbaris: number
    siswa_id: number,
    nisn: string, 
    nama_siswa: string, 
    rombel: string, 
    koleksi_kegiatan_id: string, 
    /**
     * stringifyJson: 
     * [
     *  {
     *      kegiatan_id: number, 
     *      profil_lulusan_id: number,
     *      capaian_profil_lulusan: CapaianPofilLulusanKokurikulerSiswa|null
     *  }
     * ]
     */
    json_data_nilai: string, 
    deskripsi:string
    // [key:string]: number|string // format: kegiatan_5A_43_5: 'Cakap"
}

