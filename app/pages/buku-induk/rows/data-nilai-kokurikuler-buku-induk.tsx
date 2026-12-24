import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { HalamanIsiRaportType } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType";

export default function DataNilaiKokurikulerBukuInduk({data}:{data:HalamanIsiRaportType[]}){
    return (
        <TableWithScrolling className="text-[12px] leading-normal">
            <thead>
                <TRowEdura>
                    <ThEdura className="capitalize">No</ThEdura>
                    <ThEdura className="capitalize">NISN</ThEdura>
                    <ThEdura className="capitalize">Nama Murid</ThEdura>
                    <ThEdura className="capitalize">Hasil Pencapaian Profil lulusan</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.length === 0 ? (
                        <TRowEdura>
                            <TdEdura colSpan={4} className="text-center">Tidak ada data</TdEdura>
                        </TRowEdura>
                    ):(
                        data.map((nilai, i)=>
                            <TRowEdura key={nilai.dataSiswa.id+'_'+i}>
                                <TdEdura className="text-center">{i+1}</TdEdura>
                                <TdEdura>{nilai.dataSiswa.nisn}</TdEdura>
                                <TdEdura>{nilai.dataSiswa.pd_nama}</TdEdura>
                                <TdEdura className="text-wrap">{nilai.raportKokurikuler}</TdEdura>
                            </TRowEdura>
                        )
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}