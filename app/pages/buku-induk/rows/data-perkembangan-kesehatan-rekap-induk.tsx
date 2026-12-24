import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { HalamanIsiRaportType } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType";

export default function DataPerkembanganKesehatanRekapInduk({data}:{data:HalamanIsiRaportType[]}){
    return (
        <TableWithScrolling className="text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={2} className="capitalize">No</ThEdura>
                    <ThEdura rowSpan={2} className="capitalize">Nama Murid</ThEdura>
                    <ThEdura colSpan={4} className="capitalize">Perkembangan kesehatan</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    <ThEdura className="capitalize">Penglihatan</ThEdura>
                    <ThEdura className="capitalize">Pendengaran</ThEdura>
                    <ThEdura className="capitalize">Gigi</ThEdura>
                    <ThEdura className="capitalize">Kesehatan Lainnya</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.length === 0 && (
                        <TRowEdura>
                            <TdEdura colSpan={6} className="text-center">Tidak ada data</TdEdura>
                        </TRowEdura>
                    )
                }
                {
                    data.map((sh, ish)=>
                        <TRowEdura key={sh.dataSiswa.id}>
                            <TdEdura className="text-center">{ish+1}</TdEdura>
                            <TdEdura>{sh.dataSiswa.pd_nama}</TdEdura>
                            <TdEdura>{sh.perkembanganKesehatan?.penglihatan}</TdEdura>
                            <TdEdura>{sh.perkembanganKesehatan?.pendengaran}</TdEdura>
                            <TdEdura>{sh.perkembanganKesehatan?.gigi}</TdEdura>
                            <TdEdura>{sh.perkembanganKesehatan?.lainnya}</TdEdura>
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}