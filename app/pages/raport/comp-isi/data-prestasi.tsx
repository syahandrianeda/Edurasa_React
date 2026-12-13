import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { PrestasiRaportInterface } from "~/domain/raport/types/PrestasiRaportInterface";

export default function DataPrestasi({data}:{data:PrestasiRaportInterface[]}){
    return (
        <TableWithScrolling>
            <thead>
                <TRowEdura>
                    <ThEdura className="w-12">No</ThEdura>
                    <ThEdura className="">Prestasi</ThEdura>
                    <ThEdura className="w-10/12">Prestasi</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.length === 0 ? (
                            <TRowEdura>
                                <TdEdura/>
                                <TdEdura/>
                                <TdEdura>-</TdEdura>
                            </TRowEdura>

                    ):(
                        data.map((prestasi, iPrestasi)=>
                            <TRowEdura key={prestasi.noUrut+''+iPrestasi}>
                                <TdEdura>{prestasi.noUrut}</TdEdura>
                                <TdEdura>{prestasi.nama}</TdEdura>
                                <TdEdura>{prestasi.keterangan}</TdEdura>
                            </TRowEdura>
                        )

                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}