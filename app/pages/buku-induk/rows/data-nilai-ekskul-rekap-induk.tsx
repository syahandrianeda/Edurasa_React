import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { HalamanIsiRaportType } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType";

export default function DataNilaiRekapEkskulInduk({data}:{data:HalamanIsiRaportType[]}){
    return (
        <TableWithScrolling className="text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={2} className="capitalize">No</ThEdura>
                    <ThEdura rowSpan={2} className="capitalize">Nama Murid</ThEdura>
                    <ThEdura className="capitalize text-wrap" colSpan={3}>Kegiatan Ekstrakurikuler yang diikuti</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    <ThEdura className="capitalize">Nama Ekskul</ThEdura>
                    <ThEdura className="capitalize">Nilai</ThEdura>
                    <ThEdura className="capitalize">Keterangan</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.length === 0 ? (
                        <TRowEdura> 
                            <TdEdura colSpan={5} className="text-center">Tidak ada data</TdEdura>
                        </TRowEdura>
                    ):(
                        data.map((nilai, i)=>
                            nilai.dataEkskul.length === 0 ? (
                                <TRowEdura key={nilai.dataSiswa.id}>
                                    <TdEdura>{i+1}</TdEdura>
                                    <TdEdura>{nilai.dataSiswa.pd_nama}</TdEdura>
                                    <TdEdura/>
                                    <TdEdura/>
                                    <TdEdura/>
                                </TRowEdura>
                            ):(
                                nilai.dataEkskul.map((ekskul, ii)=>
                                    <TRowEdura key={ekskul.ekskul_name+ '_'+ ii+ '_'+i}>
                                        {
                                            ii === 0 && (
                                                <>
                                                    <TdEdura rowSpan={nilai.dataEkskul.length} className="text-center">{i+1}</TdEdura>
                                                    <TdEdura rowSpan={nilai.dataEkskul.length}>{nilai.dataSiswa.pd_nama}</TdEdura>
                                                </>
                                            )
                                        }
                                        <TdEdura>{ekskul.ekskul_name}</TdEdura>
                                        <TdEdura className="text-center">{ekskul.ekskul_nilai}</TdEdura>
                                        <TdEdura className="text-wrap">{ekskul.ekskul_deskripsi}</TdEdura>
                                    </TRowEdura>
                                )
                            )
                        )
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}