import { cn } from "~/lib/utils";

export default function PetunjukImportTpERaport(){
    return (
        <details
                    className="group rounded-md border bg-slate-100 mb-7"
                    title="Klik untuk membuka/menutup informasi selengkapnya"
                >
                    <summary className="flex cursor-pointer list-none items-center gap-3 p-2 [&::-webkit-details-marker]:hidden">
                        <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full bg-sky-300/50 text-2xl font-semibold", 'bg-green-300')}>
                            ⚠️
                        </span>
        
                        <span className="flex-1 text-xs font-medium">Info dan Petunjuk pengisian e-Raport dari edura (Klik ini)</span>
        
                        <span
                            aria-hidden="true"
                            className="text-muted-foreground transition-transform group-open:rotate-180"
                        >
                            🔽
                        </span>
                    </summary>
        
                    <div className="space-y-2 border-t p-1 text-sm leading-normal text-muted-foreground bg-white dark:text-black">
                        <ol className="list-decimal list-outside ps-6">
                            <li className="list-item">Kompetensi ini adalah gabungan kompetensi yang telah Anda dan teman Anda (dalam satu jenjang) olah di deskripsi.</li>
                            <li className="list-item">Kompetensi ini difilter berdasarkan kompetensi tertinggi dan terendah dari masing-masing mapel dan siswa</li>
                            <li className="list-item">Petunjuk Pengisian:
                                <ol className="list-disc list-outside ps-6">
                                    <li className="list-item">
                                        Pastikan Anda mempunyai data pengolahan nilai dari Edura
                                    </li>
                                    <li className="list-item">
                                        Silakan download format export dari e-Raport
                                    </li>
                                    <li className="list-item">
                                        Silakan download format export ini
                                    </li>
                                    
                                    <li className="list-item">
                                        Silakan salin data dari edura yang telah di download (export) sesuai dengan format e-raport.
                                    </li>
                                    <li className="list-item">
                                        Setelah tersimpan file format e-raport, kemudian Anda import di aplikasi e-Raport
                                    </li>
                                    
                                </ol>

                            </li>
                        </ol>
                    </div>
        </details>
                 
    )
}