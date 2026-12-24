import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { HalamanIsiRaportType } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType";

export default function DataCatatanRekapRaportBukuInduk({data}:{data:HalamanIsiRaportType[]}){
    return (
        <TableWithScrolling className="text-[10px] md:w-10/12 md:mx-auto">
            <thead>
                <TRowEdura>
                    <ThEdura className="capitalize">No</ThEdura>
                    <ThEdura className="capitalize">Nama Murid</ThEdura>
                    <ThEdura className="capitalize text-wrap">Catatan / Saran Wali kelas</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.length === 0 && (
                        <TRowEdura>
                            <TdEdura colSpan={3} className="text-center">Tidak ada data</TdEdura>
                        </TRowEdura>
                    )
                }
                {
                    data.map((saran, i)=>
                        <TRowEdura key={saran.dataSiswa.id}>
                            <TdEdura className="text-center">{i+1}</TdEdura>
                            <TdEdura>{saran.dataSiswa.pd_nama}</TdEdura>
                            <TdEdura className="text-wrap">{saran.saran}</TdEdura>
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}