import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { BeratBadanIndukType, TinggiBadangIndukType } from "~/types/buku-induk/buku-induk-sheet-type";

type Props = {
    tinggiBadan?:TinggiBadangIndukType, 
        beratBadan?: BeratBadanIndukType
}
export default function DataTinggiBeratBadan({tinggiBadan, beratBadan}:Props){
 return (
    <TableWithScrolling className="w-7/12">
        <thead>
            <TRowEdura>
                <ThEdura rowSpan={2} className="w-12">No</ThEdura>
                <ThEdura rowSpan={2}>Aspek Yang Diukur</ThEdura>
                <ThEdura colSpan={2}>Semester</ThEdura>
            </TRowEdura>
            <TRowEdura>
                <ThEdura>1</ThEdura>
                <ThEdura>2</ThEdura>
            </TRowEdura>
        </thead>
        <tbody>
            <TRowEdura>
                <TdEdura className="text-center">1.</TdEdura>
                <TdEdura>Tinggi Badan (cm)</TdEdura>
                <TdEdura className="text-center">{tinggiBadan?.TINGGIBADAN_SEMESTER_1}</TdEdura>
                <TdEdura className="text-center">{tinggiBadan?.TINGGIBADAN_SEMESTER_2 || '-'}</TdEdura>
            </TRowEdura>
            <TRowEdura>
                <TdEdura className="text-center">2.</TdEdura>
                <TdEdura>Berat Badan (Kg)</TdEdura>
                <TdEdura className="text-center">{beratBadan?.BERATBADAN_SEMESTER_1}</TdEdura>
                <TdEdura className="text-center">{beratBadan?.BERATBADAN_SEMESTER_2 || '-'}</TdEdura>
            </TRowEdura>
        </tbody>
    </TableWithScrolling>
 )   
}