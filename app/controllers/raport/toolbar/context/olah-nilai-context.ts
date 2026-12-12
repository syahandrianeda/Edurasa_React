export type SourceOlahRaport = 
    | 'raportSiap'
    | 'raportAsal';

export type SourceOlahRaportSelection = {
    source: SourceOlahRaport,
    label: string,
    description:string
} 

export const DataSourceOlahRaportSelection: SourceOlahRaportSelection[] = [
    {
        source: 'raportSiap',
        label: 'Rekap Raport Siap Cetak',
        description: 'Rekap Raport Siap cetak maksudnya adalah nila raport yang akan dijadikan data nilai raport akhir. Rekap inilah yang akan dijadikan sumber nilai pada raport cetak'
    },
    {
        source: 'raportAsal',
        label: 'Rekap Raport Nilai Asal',
        description: 'Rekap Raport Nilai Asal maksudnya adalah nilai akhir tiap mata pelajaran dari hasil pengerjaan koreksian, import nilai, di masing-masing tagihan. Rekap Nilai ini bisa Anda jadikan sumber utama nilai Rekap Raport Siap Cetak'
    },
]