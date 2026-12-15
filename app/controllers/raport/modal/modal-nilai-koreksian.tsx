import { useCallback, useState, type ChangeEvent } from "react";
import ButtonCommitAwesome from "~/components/button-awesome/commit-button";
import { ModalFooterEdura } from "~/components/modals/modal-components";
import { useModal } from "~/components/modals/modal-provider";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import { Badge } from "~/components/ui/badge";
import { useAppSelector } from "~/context-reduct/hook";
import type { ModalPengolahanNilaiKoreksian } from "~/domain/raport/types/modal-nilai-raport/pengolahan-nilai-riwayat-raport";
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";
import { ShowToasterError, ShowToasterSuccess } from "~/lib/toaster";
import { cn } from "~/lib/utils";
import type { DataSemesterSebelumnyaOlahPerbandingan, OlahNilaiPerbandinganDataType } from "~/types/raport/OlahNilaiPerbandingan";

export default function ModalNilaiKoreksian(){
    const {state, actions} = useModal<ModalPengolahanNilaiKoreksian>();
    const user = useAppSelector(s=>s.auth.user?.jabatan);
    const isGuruMapel = user === 'Guru Mapel';
    const {source, updateData, koleksiMapel,  rombel} = state.payload!
    const tapel = currentTapel({variant:'full'})
    const currentSemester = currentTapelProperties({variant:'getSemester'}) as number;
    const [kodeMapelSelected, setKodeMapelSelected] = useState<string[]>([]);

    const handleSelectKodeMapel = (e:ChangeEvent<HTMLInputElement>)=>{
        const {checked, value} = e.currentTarget;
        setKodeMapelSelected((draft:string[])=>
            checked
                ? [...new Set([...draft, value])]
                : draft.filter(s=> s !== value)
        )
        
    }

    const handleAllData = ()=>{
        updateData(source)
        ShowToasterSuccess('Berhasil mengambil semua data nilai asli (nilai koreksian');
        actions.close()
    }
    const handlePartialData = useCallback(()=>{
        if(kodeMapelSelected.length === 0){
            ShowToasterError("Anda harus memilih mapel apa yang ingin anda ambil. Silakan ceklis kode mapel yang akan diambil pada header tabel");
            return;
        };
        const test:OlahNilaiPerbandinganDataType[] = []
        const mapperSource = new Map<number, Map<string, DataSemesterSebelumnyaOlahPerbandingan>>(
            source.map((m) => {
                const kode = new Map<string, DataSemesterSebelumnyaOlahPerbandingan>(
                    m.dataNilai
                        .filter((n) => kodeMapelSelected.includes(n.mapel.kode))
                        .map((n) => [n.mapel.kode, n])
                );

                return [m.dataSiswa.data.id, kode];
            })
        );

        updateData(draft=>{
            draft.forEach(siswa=>{
                const selectedData = mapperSource.get(siswa.dataSiswa.data.id);
                if (!selectedData) return;

                siswa.dataNilai = siswa.dataNilai.map(nilai=>
                    selectedData.get(nilai.mapel.kode) ?? nilai
                );
            })
        });
        ShowToasterSuccess('Berhasil mengambil data nilai asal mapel '+ kodeMapelSelected.join(', '))
        actions.close();
    },[kodeMapelSelected, source, updateData])
    
    return (
        <>
            <div className="p-4 h-[calc(100%-8rem)] overflow-y-auto scrol-h-custom">
                <h3 className="text-center font-extrabold text-2xl mb-0 uppercase">Rekapitulasi Nilai Koreksian</h3>
                <h3 className="text-center font-extrabold text-xl mb-0 uppercase">{tapel} semester {currentSemester}</h3>
                <h3 className="text-center font-extrabold  mb-5 uppercase">Kelas {rombel}</h3>

                <details
                        className="group rounded-md border bg-slate-100 mb-7"
                        title="Klik untuk membuka/menutup informasi selengkapnya"
                    >
                        <summary className="flex cursor-pointer list-none items-center gap-3 p-1 [&::-webkit-details-marker]:hidden">
                            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-sky-300/50 text-md font-semibold pb-1">
                                🤔
                            </span>
            
                            <span className="flex-1 text-xs font-medium">Baca Petunjuk (klik ini)</span>
            
                            <span
                                aria-hidden="true"
                                className="text-muted-foreground transition-transform group-open:rotate-180"
                            >
                                🔽
                            </span>
                        </summary>
            
                        <div className="space-y-2 border-t p-1 text-sm leading-normal  bg-sky-300 rounded-b-2xl">

                            <ol className="list-disc list-outside ps-6 text-[10px] bg-sky-50 dark:text-black rounded-2xl">
                                <li className="list-item mb-1">Tabel ini berasal dari Menu <strong>KBM/Assesmen</strong> pada subfitur <strong>Nilai Raport Sementara</strong></li>
                                <li className="list-item mb-1">Tabel ini adalah rekapitulasi nilai hasil seluruh instrumen tagihan yang telah Anda laksanakan dan telah dikoreksi serta/atau Anda import nilai tiap kompetensi</li>
                                <li className="list-item mb-1">Anda dapat menjadikan data ini untuk dijadikan data <strong>Nilai Raport Siap Cetak</strong> secara keseluruhan ataupun sebagian mata pelajaran</li>
                                <li className="list-item mb-1">Tombol <Badge className="bg-sky-600 text-[10px] px-4 py-0">Ambil Semua Data</Badge> adalah tombol yang digunakan untuk mengambil semua data nilai untuk dijadikan pengolahan nilai raport siap</li>
                                <li className="list-item mb-1">Tombol <Badge className="bg-sky-600 text-[10px] px-4 py-0">Ambil Sebagian Data</Badge> adalah tombol yang digunakan untuk mengambil sebagian data nilai untuk dijadikan pengolahan nilai raport siap. Anda harus memilih (men-ceklis) kode mapel pada header tabel</li>                                
                            </ol>
                            
                        </div>
                </details>
                

                <TableWithScrolling inModal={true}>
                    <thead>
                        <TRowEdura>
                            <ThEdura rowSpan={2}>No.</ThEdura>
                            <ThEdura rowSpan={2}>Nama Murid</ThEdura>
                            <ThEdura colSpan={koleksiMapel.length} className="capitalize">Mata Pelajaran (checkbox pilih mapel)</ThEdura>
                        </TRowEdura>
                        <TRowEdura>
                            {
                                koleksiMapel.map((mapel, iMapel)=>
                                    <ThEdura key={mapel.kode+""+iMapel}>
                                        <div className="flex flex-1 flex-col gap-1">
                                            <span>{mapel.kode}</span>
                                            <input 
                                                type="checkbox" 
                                                value={mapel.kode}
                                                checked={kodeMapelSelected.some(s=>s === mapel.kode)}
                                                onChange={handleSelectKodeMapel}
                                                />
                                        </div>
                                        
                                    </ThEdura>
                                )
                            }
                        </TRowEdura>
                    </thead>
                    <tbody>
                        {
                            source?.map((raport, iRaport)=>
                                <TRowEdura key={raport.dataSiswa.data.id +''+iRaport}>
                                    <TdEdura className="text-center">{iRaport+1}</TdEdura>
                                    <TdEdura>{raport.dataSiswa.data.pd_nama}</TdEdura>
                                    {
                                        raport.dataNilai.map((nilaiMapel, iNilai)=>
                                            <TdEdura 
                                                key={nilaiMapel.mapel.kode+""+iNilai}
                                                className={cn("text-center", !nilaiMapel.asMember ? 'bg-slate-300': kodeMapelSelected.some(s=>s === nilaiMapel.mapel.kode) && 'bg-sky-200')}
                                                >{nilaiMapel.nilai?.toFixed(0)}</TdEdura>
                                        )
                                    }
                                </TRowEdura>
                            )
                        }
                    </tbody>
                </TableWithScrolling>

            </div>
            <ModalFooterEdura>
                {
                     ! isGuruMapel && (
                         <ButtonCommitAwesome labelButton="Ambil Semua Data" className="px-4 py-0 text-[12px]" onClick={handleAllData}/>
                     )
                }
                <ButtonCommitAwesome labelButton="Ambil Sebagian Data" className="px-4 py-0 text-[12px]" onClick={handlePartialData}/>
            </ModalFooterEdura>
        </>
    )
}