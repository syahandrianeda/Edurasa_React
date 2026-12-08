import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif"
import type { DataSettingOlahDeskripsiType } from "~/domain/raport/types/olah-deskripsi/setting-olah-deskripsi"

type Props = {
    data:DataSettingOlahDeskripsiType[]
}
export default function TableOlahDeskripsi({data}:Props){
    return (
        <TableWithScrolling className="text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={2}>No.</ThEdura>
                    <ThEdura rowSpan={2}>Nama Murid</ThEdura>
                    <ThEdura rowSpan={2} className="text-wrap max-w-12">Nilai Raport</ThEdura>
                    <ThEdura colSpan={2}>Kompetensi Tertinggi</ThEdura>
                    <ThEdura colSpan={2}>Kompetensi Terendah</ThEdura>
                    <ThEdura rowSpan={2}>Contoh Deskripsi Raport</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    <ThEdura>Predikat</ThEdura>
                    <ThEdura>Kompetensi</ThEdura>
                    <ThEdura>Predikat</ThEdura>
                    <ThEdura>Kompetensi</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.map((itemData, iData)=>
                        <TRowEdura key={itemData.idbaris +"_"+iData}>
                            <TdEdura className="text-center">{iData+1}</TdEdura>
                            <TdEdura>{itemData.siswa.data.pd_nama}</TdEdura>
                            <TdEdura>{itemData.data.nilai_raport}</TdEdura>
                            <TdEdura>{itemData.data.predikat_max}</TdEdura>
                            <TdEdura className="text-wrap max-w-24 truncate">{itemData.data.description_max}</TdEdura>
                            <TdEdura>{itemData.data.predikat_min}</TdEdura>
                            <TdEdura className="text-wrap max-w-24 truncate">{itemData.data.description_min}</TdEdura>
                            <TdEdura className="text-wrap max-w-24 truncate text-[8px]">{itemData.data.deskripsi}</TdEdura>
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}