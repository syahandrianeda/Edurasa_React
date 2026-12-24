import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { RekapNilaiMapelInduk } from "~/domain/raport/raport-to-induk/build-raport-to-induk";
import type { KoleksiMapelInduk } from "~/domain/raport/raport-to-induk/builid-nilai-mapel-induk";

export default function DataNilaiHasilBelajarInduk({data, mapelInduk}:{data:RekapNilaiMapelInduk[], mapelInduk:KoleksiMapelInduk[]}){
    return (
        <TableWithScrolling className="text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={3}>No</ThEdura>
                    <ThEdura rowSpan={3}>Nama Murid</ThEdura>
                    <ThEdura colSpan={mapelInduk.length}>Mata Pelajaran Buku Induk</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    {
                        mapelInduk.map((umum, iUmum)=>
                            <ThEdura key={umum.kode+''+iUmum} className="text-wrap text-[8px] capitalize">{umum.nama_mapel_ijazah}</ThEdura>
                        )
                    }
                </TRowEdura>
                <TRowEdura>
                    {
                        mapelInduk.map((umum, iUmum)=>
                            <ThEdura key={umum.kode+''+iUmum}>{umum.kode}</ThEdura>
                        )
                    }
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.map((itemData, i)=>
                        <TRowEdura key={itemData.siswa.id+''+i}>
                            <TdEdura className="text-center">{i+1}</TdEdura>
                            <TdEdura>{itemData.siswa.pd_nama}</TdEdura>
                            {
                                itemData.data.map((nilai, n)=>
                                    <TdEdura key={nilai.kode+''+n} className="text-center">{nilai.nilai}</TdEdura>
                                )
                            }
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}