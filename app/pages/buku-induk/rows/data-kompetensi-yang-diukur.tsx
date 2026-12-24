import { Fragment } from "react";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { KoleksiKompetensiERaport } from "~/domain/e-raport/koleksi-tp-e-raport";

export default function DataKompetensiYangDiukur({data}:{data:KoleksiKompetensiERaport[]}){
    return (
        <TableWithScrolling className="text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={2}>No</ThEdura>
                    <ThEdura rowSpan={2}>Mata Pelajaran</ThEdura>
                    <ThEdura colSpan={3}>Kompetensi yang diukur</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    <ThEdura className="text-wrap">Jenis Kompetensi</ThEdura>
                    <ThEdura className="text-wrap">Kode id</ThEdura>
                    <ThEdura>Deskripsi</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.map((komp, iKomp)=>
                        komp.dataKompetensi.length === 0 ? (
                        <TRowEdura key={komp.kodeMapel+iKomp}>
                            <TdEdura className="text-center">{iKomp+1}</TdEdura>
                            <TdEdura className="text-start">{komp.nama_mapel}</TdEdura>
                            <TdEdura/>
                            <TdEdura/>
                            <TdEdura/>
                        </TRowEdura>
                        ):(
                            komp.dataKompetensi.map((mapKommp, i)=>
                                <TRowEdura key={mapKommp.id+''+komp.kodeMapel}>
                                    {
                                        i === 0 && (
                                            <>
                                                <TdEdura rowSpan={komp.dataKompetensi.length} className="text-center">{iKomp}</TdEdura>
                                                <TdEdura rowSpan={komp.dataKompetensi.length}>{komp.nama_mapel}</TdEdura>
                                            </>
                                        )
                                    }
                                    <TdEdura className="text-center uppercase">{mapKommp.type}</TdEdura>
                                    <TdEdura className="text-center">{mapKommp.id}</TdEdura>
                                    <TdEdura className="text-wrap">{mapKommp.description}</TdEdura>
                                </TRowEdura>
                            )
                        )
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}