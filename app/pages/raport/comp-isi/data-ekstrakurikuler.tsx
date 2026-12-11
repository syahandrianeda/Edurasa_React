import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { HalamanIsiRaportType } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType";

type Props = {
    dataRaport:HalamanIsiRaportType | null
}
export default function DataEkstraKurikuler({dataRaport}:Props){
    return (
        <TableWithScrolling>
            <thead>
                <TRowEdura>
                    <ThEdura className="">No</ThEdura>
                    <ThEdura className="w-3/12">Ekstrakturikuler</ThEdura>
                    <ThEdura className="">Nilai</ThEdura>
                    <ThEdura className="w-7/12">Keterangan</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    !dataRaport || dataRaport.dataEkskul.length === 0 && (
                        <TRowEdura>
                            <TdEdura colSpan={4}>-</TdEdura>
                        </TRowEdura>

                    )
                }
                {
                    dataRaport?.dataEkskul?.map((ekskul, iEkskul)=>
                        <TRowEdura key={ekskul.ekskul_name}>
                            <TdEdura className="text-center">{iEkskul+1}.</TdEdura>
                            <TdEdura className="text-start">{ekskul.ekskul_name}</TdEdura>
                            <TdEdura className="text-center">{ekskul.ekskul_nilai}</TdEdura>
                            <TdEdura className="text-center text-wrap">{ekskul.ekskul_deskripsi}</TdEdura>
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}