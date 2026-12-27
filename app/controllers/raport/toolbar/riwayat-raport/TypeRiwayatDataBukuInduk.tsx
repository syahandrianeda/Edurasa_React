
export type TypeRiwayatDataBukuInduk = {
    label: string;
    value: string;
};

export const DataTypeRiwayatBukuInduk: TypeRiwayatDataBukuInduk[] = [
    {
        value:'keadaan_data',
        label: 'Keadaan Data',
    },
    {
        value:'rekap_nilai',
        label: 'Rekapitulasi Nilai',
    },
    {
        value:'nilai_raport',
        label: 'Halaman Nilai Raport (versi edurasa)',
    },
    {
        value:'identitas_buku_induk_siswa',
        label: 'Halaman Depan Buku Induk Siswa',
    },
    {
        value:'nilai_induk',
        label: 'Halaman Nilai Buku Induk',
    },
    {
        value: 'rekap_kompetensi',
        label: 'Rekapitulasi Kompetensi (Format Import Data Kompetensi e-Raport)'
    },
    {
        value: 'rekap_kompetensi_maks_min',
        label: 'Rekapitulasi Kompetensi Tertinggi dan Terendah (Format Import Data Nilai e-Raport)'
    },
    {
        value:'nilai_eraport',
        label: 'Unduh e-Raport',
    },
    
]