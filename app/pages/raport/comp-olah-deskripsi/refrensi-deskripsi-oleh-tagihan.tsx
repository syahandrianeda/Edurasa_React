import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import type { MapelWithNilaiRaportRombel } from "~/domain/raport/RekapRaportAsal"
import type { ProviderKompetensi } from "~/domain/raport/types/olah-deskripsi/provider-kompetensi-deskripsi"
import { cn } from "~/lib/utils"

type Props = {
    sourceRaportAsal?: ProviderKompetensi
}
export default function RefrensiDeskripsiOlehTagihan({sourceRaportAsal}:Props){
    return (
        <details
            className="group rounded-md border bg-slate-100"
            title="Klik untuk membuka/menutup informasi selengkapnya"
        >
            <summary className="flex cursor-pointer list-none items-center gap-3 p-2 [&::-webkit-details-marker]:hidden">
                <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full bg-sky-300/50 text-2xl font-semibold", sourceRaportAsal?.tagihan.length === 0?'bg-rose-500':'bg-green-300')}>
                    {
                        sourceRaportAsal?.tagihan && sourceRaportAsal?.tagihan?.length > 0 ? '😊' : '😒'
                    }
                </span>

                <span className="flex-1 text-xs font-medium">{sourceRaportAsal ? 'Sumber Deskripsi Terpilih':'Deskripi Belum tersedia'}</span>

                <span
                    aria-hidden="true"
                    className="text-muted-foreground transition-transform group-open:rotate-180"
                >
                    🔽
                </span>
            </summary>

            <div className="space-y-2 border-t p-1 text-sm leading-normal text-muted-foreground bg-white dark:text-black">
                <div className="text-[10px] space-y-1">
                    <p>Keterangan:</p>
                    <p className="flex gap-2 ms-2">
                        <span className="size-3 rounded-full aspect-square text-center p-auto font-bold bg-green-300">✓</span> 
                        <span>Bersumber dari {sourceRaportAsal?.kompetensiSelected} instrumen tagihan</span>
                    </p>
                    <p className="flex gap-2 ms-2">
                        <span className="size-3 rounded-full aspect-square text-center p-auto font-bold bg-slate-300"></span> 
                        <span>Bersumber dari {sourceRaportAsal?.kompetensiSelected} kurikulum</span>
                    </p>
                </div>
                <TableWithScrolling className="text-[10px]">
                    <thead>
                        <TRowEdura>
                            <ThEdura>Sumber Deskripsi Terpilih</ThEdura>
                            <ThEdura>Jumlah Kegiatan Assesmen ({sourceRaportAsal?.tagihan.length} tagihan)</ThEdura>
                            <ThEdura>Data Deskripsi dari {sourceRaportAsal?.kompetensiSelected}</ThEdura>
                        </TRowEdura>
                    </thead>
                    <tbody>
                        <TRowEdura className=" odd:bg-transparent even:bg-transparent">
                            <TdEdura className="min-h-16 font-extrabold text-center uppercase text-2xl">
                                {
                                    sourceRaportAsal?.kompetensiSelected
                                }
                            </TdEdura>
                            <TdEdura>
                                {
                                    sourceRaportAsal?.tagihan && sourceRaportAsal?.tagihan?.length > 0 ? (
                                        <ol className="list-decimal list-outside ps-4">
                                            {
                                                sourceRaportAsal.tagihan.map((tagihan, iTagihan)=>
                                                    <li key={tagihan.idbaris}>[{tagihan.jenis_tagihan.kode}] {tagihan.nama_publikasi} ({tagihan.start_time?.toLocaleString('id-ID', {dateStyle:'long'})})</li>
                                                )
                                            }
                                        </ol>
                                    ):null
                                }
                            </TdEdura>
                            <TdEdura>
                                {
                                    sourceRaportAsal?.resource_description && sourceRaportAsal?.resource_description?.length > 0 && (
                                        <ol className="list-decimal list-outside ps-4 space-y-1">
                                            {
                                                sourceRaportAsal?.resource_description?.map((kompetensi, iKomp)=>
                                                    <li key={kompetensi.id} className="w-full flex gap-2">
                                                        <span className={cn("size-3 rounded-full aspect-square text-center p-auto font-bold", kompetensi.isFromTagihan ?'bg-green-300':'bg-slate-300')}>{kompetensi.isFromTagihan?'✓':''}</span>
                                                        <div className="truncate text-wrap border-s-2 border-slate-300">[{kompetensi.id}] {kompetensi.description}</div>
                                                    </li>
                                                )
                                            }
                                        </ol>
                                    )
                                }

                            </TdEdura>
                        </TRowEdura>

                    </tbody>
                </TableWithScrolling>
            </div>
        </details>
    )
}