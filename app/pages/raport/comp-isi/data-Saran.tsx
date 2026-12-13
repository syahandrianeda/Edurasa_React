import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";

export default function DataSaran({data}:{data:string}){
    return (
        <TableWithScrolling>
            <thead>
                <TRowEdura>
                    <ThEdura>Catatan Wali Kelas</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                <TRowEdura>
                    <TdEdura className="h-16 text-center align-middle">{data}</TdEdura>
                </TRowEdura>
            </tbody>
        </TableWithScrolling>
    )
}
