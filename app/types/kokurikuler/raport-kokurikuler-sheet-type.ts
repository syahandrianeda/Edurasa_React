import type { CapaianProfilLulusanKokurikulerSiswa, DataPenilaianKokurikulerSheetType, PredikatCapaianType } from "./data-penilaian-kokurikuler";

export type RaportKokurikulerSheetType = DataPenilaianKokurikulerSheetType;

export interface JsonDataNilaiRaportKokurikuler {
    kegiatan_id: number, 
    profil_lulusan_id: number,
    capaian_profil_lulusan: PredikatCapaianType|null;//CapaianProfilLulusanKokurikulerSiswa|null
}
export interface RaportKokurikuleAppType {
    idbaris: number
    siswa_id: number,
    nisn: string, 
    rombel: string, 
    nama_siswa: string, 
    koleksi_kegiatan_id: number[], 
    json_data_nilai:JsonDataNilaiRaportKokurikuler[],
    deskripsi_raport_kokurikuler: string
}

export const schemaRaportKokurikulerSheet: Record<string, string> = {
    
    idbaris: 'number',
    siswa_id: 'number',
    nisn: 'text', 
    rombel:'text',
    nama_siswa: 'text', 
    koleksi_kegiatan_id: 'text', 
    json_data_nilai: 'text',
    deskripsi:'text'
    

}