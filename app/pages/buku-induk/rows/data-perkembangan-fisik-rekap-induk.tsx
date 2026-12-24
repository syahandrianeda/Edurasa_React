import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { HalamanIsiRaportType } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType";

export default function DataPerkembanganFisikRekapInduk({data}:{data:HalamanIsiRaportType[]}){
    return (
        <TableWithScrolling className="text-[12px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={2} className="capitalize">No</ThEdura>
                    <ThEdura rowSpan={2} className="capitalize">Nama Murid</ThEdura>
                    <ThEdura colSpan={2} className="capitalize">Semester 1</ThEdura>
                    <ThEdura colSpan={2} className="capitalize">Semester 2</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    <ThEdura className="capitalize text-wrap"> Tinggi Badan (cm)</ThEdura>
                    <ThEdura className="capitalize text-wrap"> Berat Badan (kg)</ThEdura>
                    <ThEdura className="capitalize text-wrap"> Tinggi Badan (cm)</ThEdura>
                    <ThEdura className="capitalize text-wrap"> Berat Badan (kg)</ThEdura>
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
                    data.map((item, i)=>
                        <TRowEdura key={item.dataSiswa.id}>
                            <TdEdura className="text-center">{i+1}</TdEdura>
                            <TdEdura className="text-start">{item.dataSiswa.pd_nama}</TdEdura>
                            <TdEdura className="text-center">{item.dataTinggiBadan?.TINGGIBADAN_SEMESTER_1}</TdEdura>
                            <TdEdura className="text-center">{item.dataBeratBadan?.BERATBADAN_SEMESTER_1}</TdEdura>
                            <TdEdura className="text-center">{item.dataTinggiBadan?.TINGGIBADAN_SEMESTER_2}</TdEdura>
                            <TdEdura className="text-center">{item.dataBeratBadan?.BERATBADAN_SEMESTER_2}</TdEdura>

                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}