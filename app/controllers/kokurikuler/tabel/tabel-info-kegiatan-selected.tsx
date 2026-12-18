import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { DataKegiatanPadaJenisKegiatan } from "~/domain/kokurikuller/koleksi-kokurikuler-sekolah";
import { cn } from "~/lib/utils";

type Props = {
    selectedKegiatan:DataKegiatanPadaJenisKegiatan|null,
    allKegiatan: DataKegiatanPadaJenisKegiatan[]
}
export default function TableInfoKegiatanSelected({selectedKegiatan, allKegiatan}:Props){

    // if(!selectedKegiatan) return null;
    return (
        <details
            className="group rounded-md border bg-slate-100 mt-2 mb-5"
            title="Klik untuk membuka/menutup informasi selengkapnya"
        >
            <summary className="flex cursor-pointer list-none items-center gap-3 p-2 [&::-webkit-details-marker]:hidden">
                <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full bg-sky-300/50 text-2xl font-semibold", !selectedKegiatan?'bg-rose-500':'bg-green-300')}>
                    {
                        selectedKegiatan? '😊' : '😒'
                    }
                </span>

                <span className="flex-1 text-xs font-medium">{selectedKegiatan ? 'Format e-Raport Kelompok Kokurikuler':'Tidak mempunya data'}</span>

                <span
                    aria-hidden="true"
                    className="text-muted-foreground transition-transform group-open:rotate-180"
                >
                    🔽
                </span>
            </summary>

            <div className="space-y-2 border-t p-1 text-sm leading-normal text-muted-foreground bg-white dark:text-black">
                <TableWithScrolling className="tex-[9px] md:w-10/12 mx-auto">
                    <thead>
                        <TRowEdura>
                            <ThEdura colSpan={3} className="text-center">Format Kelompok Kegiatan di E-Raport</ThEdura>
                        </TRowEdura>
                        <TRowEdura>
                            <ThEdura className="capitalize">Judul Kegiatan Kokurikuler</ThEdura>
                            <ThEdura className="capitalize">Tujuan Akhir Kegiatan</ThEdura>
                            <ThEdura className="capitalize">Profil Lulusan</ThEdura>
                        </TRowEdura>
                    </thead>
                    <tbody>
                        {
                            allKegiatan.map((kegiatan, iKeg)=>
                                <TRowEdura key={kegiatan.idbaris_kegiatan+""+iKeg}>
                                    <TdEdura className={cn("text-wrap",selectedKegiatan?.idbaris_kegiatan === kegiatan.idbaris_kegiatan?'text-sky-500':'')}>
                                        <div className="font-bold">{kegiatan?.jenis_kegiatan}</div>
                                        <div>[{kegiatan.idbaris_kegiatan}] {kegiatan?.nama_kegiatan}</div>
                                    </TdEdura>
                                    <TdEdura className={cn("text-wrap",selectedKegiatan?.idbaris_kegiatan === kegiatan.idbaris_kegiatan?'text-sky-500':'')}>
                                        {
                                            kegiatan.tujuan_akhir_kegiatan
                                        }
                                    </TdEdura>
                                    <TdEdura className={cn("text-wrap",selectedKegiatan?.idbaris_kegiatan === kegiatan.idbaris_kegiatan?'text-sky-500':'')}>
                                        {
                                            kegiatan?.data_profil_lulusan  && kegiatan?.data_profil_lulusan?.length > 0  && (
                                                <ol className="list-disc list-outside ps-4">
                                                    {
                                                        kegiatan?.data_profil_lulusan?.map((dimensi, iDimensi)=>
                                                            <li className="list-item" key={dimensi.dimensi+''+iDimensi}>
                                                                <span className="font-bold">{dimensi.dimensi}</span>
                                                                {
                                                                    dimensi.dataSubDimensi.length > 0 && (
                                                                        <ol className="list-disc ps-4 list-outside">
                                                                            {
                                                                                dimensi.dataSubDimensi.map((sub, iSub)=>
                                                                                    <li className="list-item flex-row" key={sub.subdimensi+''+iSub+"iD"+iDimensi}>{sub.subdimensi}</li>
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
                                </TRowEdura>
                            )
                        }
                        
                    </tbody>
                </TableWithScrolling>
            </div>
        </details>
    //     <div className="my-1">
    // </div>
    )
}