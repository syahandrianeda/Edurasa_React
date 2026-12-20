import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { DataKegiatanPadaJenisKegiatan } from "~/domain/kokurikuller/koleksi-kokurikuler-sekolah";
import type { DataPenilaianKokurikulerType } from "~/types/kokurikuler/data-penilaian-kokurikuler";

type Props = {
    data: DataPenilaianKokurikulerType[]
    selectedKegiatan: DataKegiatanPadaJenisKegiatan | null
    koleksiKegiatan: DataKegiatanPadaJenisKegiatan[]
}

function noPredikat (predikat:string|null):number|null{
    switch(predikat){
        case 'Berkembang':
            return 1;
        case 'Cakap':
            return 2;
        case 'Mahir':
            return 3
        default:
            return null
    }
}

export default function TabelERaportKokurikuler({data, selectedKegiatan, koleksiKegiatan}:Props){
    return (
        <TableWithScrolling>
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={3}>No</ThEdura>
                    <ThEdura rowSpan={3}>NISN</ThEdura>
                    <ThEdura rowSpan={3}>Nama Murid</ThEdura>
                    <ThEdura colSpan={selectedKegiatan?.data_profil_lulusan_id.length ?? 1}>Ketercapaian Profil Lulusan</ThEdura>
                </TRowEdura>
                 <TRowEdura>
                    {
                        koleksiKegiatan.map((keg, ikeg)=>
                            keg.data_profil_lulusan.map((pf, iPf)=>
                            
                                keg.idbaris_kegiatan === selectedKegiatan?.idbaris_kegiatan && (
                                    <ThEdura key={keg.idbaris_kegiatan+''+iPf+''+ikeg} className="text-wrap text-[9px] capitalize" colSpan={pf.dataSubDimensi.length}>{pf.dimensi}</ThEdura>
                                )
                            
                            )
                        )
                    }
                </TRowEdura>
                <TRowEdura>
                    {
                        koleksiKegiatan.map((keg, ikeg)=>
                            keg.data_profil_lulusan_sheet.map((pf, iPf)=>
                                    keg.idbaris_kegiatan === selectedKegiatan?.idbaris_kegiatan && <ThEdura className="text-wrap text-[8px] capitalize" key={keg.idbaris_kegiatan+''+iPf}>{pf.subdimensi}</ThEdura>
                            )
                        )
                    }
                </TRowEdura>
            </thead>
            <tbody>
                {
                    !data || data?.length === 0 && (
                        <TRowEdura>
                            <TdEdura colSpan={4} className="text-center"> Tidak ada ada data, silakan pilih kegiatan kokurikuler yang tersedia</TdEdura>
                        </TRowEdura>
                    )
                }
                {
                    data?.map((siswa, iSiswa)=>
                        <TRowEdura key={siswa.siswa.id+'_'+iSiswa}>
                            <TdEdura className="text-center">{iSiswa+1}</TdEdura>
                            <TdEdura className="text-center">{siswa.siswa.nisn}</TdEdura>
                            <TdEdura className="capitalize">{siswa.siswa.pd_nama?.toLocaleLowerCase()}</TdEdura>
                            {
                                siswa.dataNilai.map((koku, iKoku)=>
                                    koku.idbaris_kegiatan === selectedKegiatan?.idbaris_kegiatan &&  koku.capaian_profil_lulusan.map((n, i)=>
                                        <TdEdura key={koku.idbaris_kegiatan+''+i} className="text-center">{noPredikat(n.predikat)}</TdEdura>
                                    )
                                )
                            }
                        </TRowEdura>
                    )
                }
            </tbody>
                
        </TableWithScrolling>
    )
}