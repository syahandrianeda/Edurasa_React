import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";

export default function DataKokurikuler({data}:{data:string}){
    return (
        <TableWithScrolling>
            <thead>
                <TRowEdura>
                    <ThEdura>Kokurikuler</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                <TRowEdura>
                    <TdEdura className="min-h-28 text-wrap whitespace-pre-wrap text-[12px]">{data||' '}</TdEdura>
                </TRowEdura>
            </tbody>
        </TableWithScrolling>
    )
}
