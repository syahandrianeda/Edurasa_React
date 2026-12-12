import ButtonCommitAwesome from "~/components/button-awesome/commit-button";
import { ModalFooterEdura } from "~/components/modals/modal-components";
import { useModal, type ModalState } from "~/components/modals/modal-provider";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import { Badge } from "~/components/ui/badge";
import type { DataModalRiwayatTinggiBadanType } from "~/domain/raport/types/perkembangan-fisik/data-modal-riwayat-tinggi-badan";
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";
import definekelasTapelSemesterInRiwayatTapelSebelumnya, { type KelasTapelSemesterInRiwayatTapelType } from "~/lib/define-kelas-tapel-semester-in-riwayat-kelas";
import { ShowToasterSuccess } from "~/lib/toaster";
import { cn } from "~/lib/utils";


function PetunjukModalRiwayatTinggiBadan({dataRiwayatTerakhir, dataTapelSaatIni}:{dataRiwayatTerakhir: KelasTapelSemesterInRiwayatTapelType, dataTapelSaatIni: KelasTapelSemesterInRiwayatTapelType}){
    return (
        <details
                className="group rounded-md border bg-slate-100 mb-7"
                title="Klik untuk membuka/menutup informasi selengkapnya"
            >
                <summary className="flex cursor-pointer list-none items-center gap-3 p-1 [&::-webkit-details-marker]:hidden">
                    <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full bg-sky-300/50 text-md font-semibold pb-1")}>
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
                        <li className="list-item">
                            Tabel berikut adalah tabel yang diambil dari data buku induk di kelas {dataRiwayatTerakhir.kelas} pada Tahun pelajaran {dataRiwayatTerakhir.tapel}  semester {dataRiwayatTerakhir.semester}
                        </li>
                        <li className="list-item">Saat ini, Anda sedang berada di kelas kelas {dataTapelSaatIni.kelas} pada {dataTapelSaatIni.tapel} semester {dataTapelSaatIni.semester}</li>
                        <li className="list-item">Anda dapat mengambil data dari buku induk menjadi data saat ini via tombol di bawah</li>
                        <li className="list-item">Tombol <Badge className="bg-sky-600 py-0 text-white text-[10px] border-dark">semester 1 ➡️ semester 1</Badge> artinya <strong>ambil semester 1 untuk semester 1 saat ini</strong></li>
                        <li className="list-item">Tombol <Badge className="bg-sky-600 py-0 text-white text-[10px] border-dark">semester 1 ➡️ semester 2</Badge> artinya <strong>ambil semester 1 untuk semester 2 saat ini</strong> {dataTapelSaatIni.semester === 1 ?<span className="text-rose-600">(untuk saat ini tidak tersedia karena saat ini semester {dataTapelSaatIni.semester})</span>:null}</li>
                        <li className="list-item">Tombol <Badge className="bg-sky-600 py-0 text-white text-[10px] border-dark">semester 2 ➡️ semester 1</Badge> artinya <strong>ambil semester 2 untuk semester 1 saat ini</strong></li>
                        <li className="list-item">Tombol <Badge className="bg-sky-600 py-0 text-white text-[10px] border-dark">semester 2 ➡️ semester 2</Badge> artinya <strong>ambil semester 2 untuk semester 2 saat ini</strong> {dataTapelSaatIni.semester === 1 ?<span className="text-rose-600">(untuk saat ini tidak tersedia karena saat ini semester {dataTapelSaatIni.semester})</span>:null}</li>
                    </ol>
                </div>
        </details>
    )
}

export default function ModalRiwayatTinggiBadan(){
    const {actions, state:stateModal} = useModal<DataModalRiwayatTinggiBadanType>()
    const { source, setData, rombel} = stateModal.payload!;
    
    const dataRiwayatTerakhir = definekelasTapelSemesterInRiwayatTapelSebelumnya(rombel);
    const tapel = currentTapel({variant:'full'})
    const currentSemester = currentTapelProperties({variant:'getSemester'}) as number;

    const handlerGetSemester1ToSemester1 = ()=>{
        setData(draft=>{
            draft.forEach(siswa=>{
                const foundInduk = source.find(s=>s.idsiswa === siswa.idsiswa);
                if(foundInduk){
                    siswa.dataBeratBadan = {...siswa.dataBeratBadan, BERATBADAN_SEMESTER_1: foundInduk.dataBeratBadan.BERATBADAN_SEMESTER_1}
                    siswa.dataTinggiBadan = {...siswa.dataTinggiBadan, TINGGIBADAN_SEMESTER_1: foundInduk.dataTinggiBadan.TINGGIBADAN_SEMESTER_1}
                }
            })
        })
        ShowToasterSuccess('Berhasil mengambil data semester 1 menjadi semester 1');
        actions.close()
    }
    const handlerGetSemester1ToSemester2 = ()=>{
        setData(draft=>{
            draft.forEach(siswa=>{
                const foundInduk = source.find(s=>s.idsiswa === siswa.idsiswa);
                if(foundInduk){
                    siswa.dataBeratBadan = {...siswa.dataBeratBadan, BERATBADAN_SEMESTER_2: foundInduk.dataBeratBadan.BERATBADAN_SEMESTER_1}
                    siswa.dataTinggiBadan = {...siswa.dataTinggiBadan, TINGGIBADAN_SEMESTER_2: foundInduk.dataTinggiBadan.TINGGIBADAN_SEMESTER_1}
                }
            })
        })
        ShowToasterSuccess('Berhasil mengambil data semester 1 menjadi semester 2');
        actions.close()
    }
    const handlerGetSemester2ToSemester1 = ()=>{
        setData(draft=>{
            draft.forEach(siswa=>{
                const foundInduk = source.find(s=>s.idsiswa === siswa.idsiswa);
                if(foundInduk){
                    siswa.dataBeratBadan = {...siswa.dataBeratBadan, BERATBADAN_SEMESTER_1: foundInduk.dataBeratBadan.BERATBADAN_SEMESTER_2}
                    siswa.dataTinggiBadan = {...siswa.dataTinggiBadan, TINGGIBADAN_SEMESTER_1: foundInduk.dataTinggiBadan.TINGGIBADAN_SEMESTER_2}
                }
            })
        })
        ShowToasterSuccess('Berhasil mengambil data semester 2 menjadi semester 1');
        actions.close()
    }
    const handlerGetSemester2ToSemester2 = ()=>{
        
        setData(draft=>{
            draft.forEach(siswa=>{
                const foundInduk = source.find(s=>s.idsiswa === siswa.idsiswa);
                if(foundInduk){
                    siswa.dataBeratBadan = {...siswa.dataBeratBadan, BERATBADAN_SEMESTER_2: foundInduk.dataBeratBadan.BERATBADAN_SEMESTER_2}
                    siswa.dataTinggiBadan = {...siswa.dataTinggiBadan, TINGGIBADAN_SEMESTER_2: foundInduk.dataTinggiBadan.TINGGIBADAN_SEMESTER_2}
                }
            })
        })
        ShowToasterSuccess('Berhasil mengambil data semester 2 menjadi semester 2');
        actions.close()
    }

   return (
    <>
        <div className="h-[calc(100%-8rem)] border overflow-y-auto scrol-h-custom px-4 bg-white dark:text-black">
            <h3 className="text-lg font-extrabold text-center uppercase mb-0">Riwayat Tinggi dan Berat Badan</h3>
            <h4 className="text-md font-semibold mb-0 text-center">Kelas {dataRiwayatTerakhir.kelas} Tahun Pelajaran {dataRiwayatTerakhir.tapel} semester {dataRiwayatTerakhir.semester}</h4>
            <h4 className="text-md font-semibold mb-5 text-center">Saat ini Kelas {rombel} {tapel} semester {currentSemester}</h4>
            <PetunjukModalRiwayatTinggiBadan dataRiwayatTerakhir={dataRiwayatTerakhir} dataTapelSaatIni={{kelas:rombel, tapel, semester:currentSemester}}/>
            <TableWithScrolling inModal={true} className="text-[10px] w-10/12 mx-auto">
                <thead>
                    <TRowEdura>
                        <ThEdura rowSpan={2}>No</ThEdura>
                        <ThEdura rowSpan={2}>Nama Siswa</ThEdura>
                        <ThEdura colSpan={2}>Semester 1</ThEdura>
                        <ThEdura colSpan={2}>Semester 2</ThEdura>
                    </TRowEdura>
                    <TRowEdura>
                        <ThEdura className="text-wrap max-w-2">Tinggi Badan (Cm)</ThEdura>
                        <ThEdura className="text-wrap max-w-2">Berat Badan (Kg)</ThEdura>
                        <ThEdura className="text-wrap max-w-2">Tinggi Badan (Cm)</ThEdura>
                        <ThEdura className="text-wrap max-w-2">Berat Badan (Kg)</ThEdura>
                    </TRowEdura>
                </thead>
                <tbody>
                    {
                        source?.map((siswa, iSiswa)=>
                            <TRowEdura key={siswa.idsiswa +'_'+ iSiswa}>
                                <TdEdura className="text-center">{iSiswa+1}</TdEdura>
                                <TdEdura>{siswa.namasiswa}</TdEdura>
                                <TdEdura className="text-center">{siswa.dataTinggiBadan.TINGGIBADAN_SEMESTER_1}</TdEdura>
                                <TdEdura className="text-center">{siswa.dataBeratBadan.BERATBADAN_SEMESTER_1}</TdEdura>
                                <TdEdura className="text-center">{siswa.dataTinggiBadan.TINGGIBADAN_SEMESTER_2}</TdEdura>
                                <TdEdura className="text-center">{siswa.dataBeratBadan.BERATBADAN_SEMESTER_2}</TdEdura>
                            </TRowEdura>
                        )

                    }
                </tbody>
            </TableWithScrolling>
        </div>
        <ModalFooterEdura>
            <div className="flex md:flex-row flex-col gap-3">
                <ButtonCommitAwesome onClick={handlerGetSemester1ToSemester1} className="px-4 py-0 text-[10px]" labelButton={`Semester 1 ➡️ semester 1`}/>
                {
                    currentSemester === 2 && <ButtonCommitAwesome onClick={handlerGetSemester1ToSemester2} className="px-4 py-0 text-[10px]" labelButton={`Semester 1 ➡️ semester 2`}/>
                }
                <ButtonCommitAwesome onClick={handlerGetSemester2ToSemester1} className="px-4 py-0 text-[10px]" labelButton={`Semester 2 ➡️ semester 1`}/>
                {
                    currentSemester === 2 && <ButtonCommitAwesome onClick={handlerGetSemester2ToSemester2} className="px-4 py-0 text-[10px]" labelButton={`Semester 2 ➡️ semester 2`}/>
                }
                
            </div>
        </ModalFooterEdura>
    </>
   ) 
}