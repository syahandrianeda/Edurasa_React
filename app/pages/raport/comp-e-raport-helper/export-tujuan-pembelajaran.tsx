import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import type { DataKompetensiERaport } from "~/domain/e-raport/koleksi-tp-e-raport"
import type { faseMerdekaType } from "~/types/kurikulum/kurikulum-type"

type Props={
    data: DataKompetensiERaport[], 
    fase: faseMerdekaType,
    tingkat: number, 
    semester: number
}
export default function ExportTujuanPembelajaran({data, fase, tingkat, semester}:Props){
    return (
        <TableWithScrolling>
            <thead>
                <TRowEdura>
                    <ThEdura>No</ThEdura>
                    <ThEdura>Tingkat</ThEdura>
                    <ThEdura>Fase</ThEdura>
                    <ThEdura>Semester</ThEdura>
                    <ThEdura>Tujuan Pembelajaran</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.length === 0 ?
                    (
                        <TRowEdura>
                            <TdEdura colSpan={5} className="text-center">Tidak ada kompetensi yang terdeteksi</TdEdura>
                        </TRowEdura>
                    )
                    :(
                        data.map((mapel, iMapel)=>
                            <TRowEdura key={mapel.id +''+ iMapel}>
                                <TdEdura className="text-center">{iMapel+1}</TdEdura>
                                <TdEdura className="text-center">{tingkat}</TdEdura>
                                <TdEdura className="text-center">{fase}</TdEdura>
                                <TdEdura className="text-center">{semester}</TdEdura>
                                <TdEdura className="text-wrap">{mapel.description}</TdEdura>
                            </TRowEdura>
                        )
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}