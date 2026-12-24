import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { KoleksiMapelInduk } from "~/domain/raport/raport-to-induk/builid-nilai-mapel-induk";

export default function DataMapelBukuIndukCurrentRombel({data}:{data:KoleksiMapelInduk[]}){
    return (
        <TableWithScrolling className="text-[12px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={2}>No</ThEdura>
                    <ThEdura rowSpan={2}>Kode</ThEdura>
                    <ThEdura rowSpan={2} className="text-wrap">Nama Mata Pelajaran (Ijazah)</ThEdura>
                    <ThEdura colSpan={3}>Satuan Mata Pelajaran</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    <ThEdura>kode</ThEdura>
                    <ThEdura>Angota Satuan Mata Pelajaran</ThEdura>
                    <ThEdura>Jumlah Peserta</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.map((umum, iUmum)=>
                        umum.data.map((mapel, iMapel)=>
                            <TRowEdura key={umum.kode+''+iUmum+iMapel}>
                                {
                                    iMapel === 0 && (
                                        <>
                                            <TdEdura rowSpan={umum.data.length}>{iUmum+1}</TdEdura>
                                            <TdEdura rowSpan={umum.data.length}>{umum.kode}</TdEdura>
                                            <TdEdura rowSpan={umum.data.length}>{umum.nama_mapel_ijazah}</TdEdura>
                                        </>
                                    )
                                }
                                <TdEdura>{mapel.kode}</TdEdura>
                                <TdEdura>{mapel.nama_mapel}</TdEdura>
                                <TdEdura className="text-center">{mapel.data_students.length} murid</TdEdura>
                            </TRowEdura>
                        )
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}