import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { HalamanIsiRaportType } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType";

export default function DataRekapAbseniDiRekapBukuInduk({data}:{data:HalamanIsiRaportType[]}){
    return (
        <TableWithScrolling className="text-[10px] md:w-10/12 md:mx-auto">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={2} className="capitalize">No</ThEdura>
                    <ThEdura rowSpan={2} className="capitalize">Nama Murid</ThEdura>
                    <ThEdura colSpan={3} className="capitalize">Absensi</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    <ThEdura className="capitalize text-wrap">Sakit (S)</ThEdura>
                    <ThEdura className="capitalize text-wrap">Ijin (I)</ThEdura>
                    <ThEdura className="capitalize text-wrap">Tanpa Keterangan / Alpa (A)</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.length === 0 && (
                        <TRowEdura>
                            <TdEdura colSpan={5} className="text-center">Tidak ada data</TdEdura>
                        </TRowEdura>
                    )
                }
                {
                    data.map((kehadiran, i)=>
                        <TRowEdura key={kehadiran.dataSiswa.id}>
                            <TdEdura className="text-center">{i+1}</TdEdura>
                            <TdEdura>{kehadiran.dataSiswa.pd_nama}</TdEdura>
                            <TdEdura className="text-center">{kehadiran.kehadiran?.Sakit}</TdEdura>
                            <TdEdura className="text-center">{kehadiran.kehadiran?.Ijin}</TdEdura>
                            <TdEdura className="text-center">{kehadiran.kehadiran?.Alpa}</TdEdura>
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}