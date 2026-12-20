import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import type { KoleksiTemaKokurikuler } from "~/domain/kokurikuller/koleksi-kokurikuler-sekolah"
import { ButtonExportExcel } from "~/controllers/raport/export-import/buttton-export-excel"
import { useExportTarget } from "~/layouts/exports/export-target-provider"

type Props = {
    dataRekap: KoleksiTemaKokurikuler[]
}
export default function FormatEraportKelompokKokurikulerPage({dataRekap}:Props){
    const exportRef = useExportTarget('print-area-modal') as React.Ref<HTMLDivElement>;
    const kegiatanRows = dataRekap.flatMap((subtema, iSt)=>
        (subtema.dataSubTema ?? []).flatMap((jk, ijk)=>
            (jk.data_jenis_kegiatan ?? []).flatMap((kg, ikg)=>
                (kg.data_kegiatan ?? []).map(kegiatan=>({
                    kegiatan,
                    fase: jk.fase,
                    key: kegiatan.idbaris_kegiatan+''+ikg+'_'+ijk+'_'+iSt,
                }))
            )
        )
    )
    
    return (
        <div className="p-1 relative">
            <div className="p-1 min-h-dvh" ref={exportRef}>
                <h3 className="text-2xl mb-0 font-extrabold text-center uppercase">Format Import Kelompok Kokurikuler</h3>
                <h4 className="text-xl mb-7 font-extrabold text-center">Refrensi untuk e raport</h4>
                <TableWithScrolling>
                    <thead>
                        <TRowEdura>
                            <ThEdura>No</ThEdura>
                            
                            <ThEdura>Judul Kegiatan</ThEdura>
                            <ThEdura>Tujuan Akhir Kegiatan</ThEdura>
                            <ThEdura>Dimensi Lulusan</ThEdura>
                            <ThEdura>Fase</ThEdura>
                            <ThEdura className="text-wrap">Kelompok kokurikuler kelas</ThEdura>
                        </TRowEdura>
                    </thead>
                    <tbody>
                        {
                            kegiatanRows.map(({kegiatan, fase, key}, i)=>
                                <TRowEdura key={key}>
                                    <TdEdura className="text-center">{i + 1}</TdEdura>
                                    <TdEdura className="text-wrap"><span className="font-bold">{kegiatan.jenis_kegiatan}:</span> <span>{kegiatan.nama_kegiatan}</span></TdEdura>
                                    <TdEdura className="text-wrap">{kegiatan.tujuan_akhir_kegiatan}</TdEdura>
                                    <TdEdura className="text-wrap min-w-42">
                                        {
                                            kegiatan.data_profil_lulusan.length > 0  && (
                                                <ol className="list-disc list-outside ps-4">
                                                    {
                                                        kegiatan.data_profil_lulusan.map((dimensi, iDimensi)=>
                                                            <li className="list-item" key={dimensi.dimensi+''+iDimensi}>
                                                                <span className="font-bold">{dimensi.dimensi}</span>
                                                                {
                                                                    dimensi.dataSubDimensi.length > 0 && (
                                                                        <ol className="list-disc ps-4">
                                                                            {
                                                                                dimensi.dataSubDimensi.map((sub, iSub)=>
                                                                                    <li className="list-item" key={sub.subdimensi+''+iSub+"iD"+iDimensi}>{sub.subdimensi}</li>
                                                                                )
                                                                            }
                                                                        </ol>
                                                                    )
                                                                }
                                                            </li>
                                                        )
                                                    }
                                                </ol>
                                            )
                                        }
                                    </TdEdura>
                                    <TdEdura className="text-center text-wrap">{fase}</TdEdura>
                                    <TdEdura className="text-center text-wrap">{kegiatan.member_rombel.join(', ')}</TdEdura>
                                </TRowEdura>
                            )
                        }
                    </tbody>
                </TableWithScrolling>
            </div>
            {
                dataRekap && dataRekap.length>0 && (
                    <div className="sticky bottom-0 bg-linear-to-b from-sky-600 to-sky-300 rounded-t-2xl p-4 text-center">
                        <ButtonExportExcel className="px-4 py-0 text-[12px] mx-auto" nama_file={'Kelompok Kokurikuler edura mapel '} labelName="Export" />
                    </div>
                )
            }
                
        </div>
    )
}