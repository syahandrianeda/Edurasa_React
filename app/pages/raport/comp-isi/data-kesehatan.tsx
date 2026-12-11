import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { HalamanIsiRaportType } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType";

type Props = {
dataRaport:HalamanIsiRaportType |null
}
export default function DataKesehatan({dataRaport}:Props){
    return (
        <TableWithScrolling>
            <thead>
                <TRowEdura>
                    <ThEdura className="w-12">No</ThEdura>
                    <ThEdura>Aspek Yang Diukur</ThEdura>
                    <ThEdura>Keterangan</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                <TRowEdura>
                    <TdEdura className="text-center">1.</TdEdura>
                    <TdEdura>Penglihatan</TdEdura>
                    <TdEdura>{dataRaport?.perkembanganKesehatan?.penglihatan}</TdEdura>
                </TRowEdura>
                <TRowEdura>
                    <TdEdura className="text-center">2.</TdEdura>
                    <TdEdura>Pendengaran</TdEdura>
                    <TdEdura>{dataRaport?.perkembanganKesehatan?.pendengaran}</TdEdura>
                </TRowEdura>
                <TRowEdura>
                    <TdEdura className="text-center">3.</TdEdura>
                    <TdEdura>Gigi</TdEdura>
                    <TdEdura>{dataRaport?.perkembanganKesehatan?.gigi}</TdEdura>
                </TRowEdura>
                <TRowEdura>
                    <TdEdura className="text-center">4.</TdEdura>
                    <TdEdura>Kesehatan lainnya</TdEdura>
                    <TdEdura>{dataRaport?.perkembanganKesehatan?.lainnya}</TdEdura>
                </TRowEdura>
            </tbody>
        </TableWithScrolling>
    )
}