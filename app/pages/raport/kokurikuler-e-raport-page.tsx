import { SelectionNavigator } from "~/components/selects/selection-navigator";
import PetunjukImportTpERaport from "./comp-e-raport-helper/petunjuk-import-tp";
import { useState } from "react";
import type { DataRekapKokurikuler } from "~/domain/kokurikuller/DataTemaSubtemaDanKegiatanType";
import type { DataPenilaianKokurikulerType } from "~/types/kokurikuler/data-penilaian-kokurikuler";
import type { DataKegiatanPadaJenisKegiatan } from "~/domain/kokurikuller/koleksi-kokurikuler-sekolah";
import { useExportTarget } from "~/layouts/exports/export-target-provider";
import { ButtonExportExcel } from "~/controllers/raport/export-import/buttton-export-excel";
import TabelERaportKokurikuler from "~/controllers/kokurikuler/tabel/tabel-e-raport-kokurikuler";


type Props = {
    rombel: string,
    dataKegiatan?: DataRekapKokurikuler,
    dataPenilaianKokurikuler:DataPenilaianKokurikulerType[]
    
}
export default function KokurikulerEraportPage({rombel, dataKegiatan, dataPenilaianKokurikuler}:Props){
    const exportRef = useExportTarget('print-area-modal') as React.Ref<HTMLDivElement>;
    const namaOpsi = dataKegiatan?.data.flatMap(p=>p.dataSubTema.flatMap(q=>q.data_jenis_kegiatan.flatMap(r=>r.data_kegiatan))) ?? [];
    const [selectedKegiatan, setSelectedKegiatan] = useState<DataKegiatanPadaJenisKegiatan|null>(namaOpsi.at(0)||null);
        
    console.log({dataPenilaianKokurikuler, selectedKegiatan})    
    return (
        <div className="p-1 relative">
            <PetunjukImportTpERaport/>
            <div className="min-h-dvh mb-5" ref={exportRef}>
                {
                    !dataKegiatan ? (
                        <div className="my-7 text-md p-4 outline-1 w-10/12 mx-auto text-center shadow-md shadow-rose-500 rounded-2xl">
                            Kelompok Kokurikuler di kelas {rombel} belum tersedia
                        </div>

                    ):(
                        <>
                            <h3 className="uppercase text-center font-bold">Format Import Nilai Kokurikuler E-Raport</h3>
                            <h4 className="uppercase text-center font-bold">Kelompok Kokurikuler kelas {rombel}</h4>
                            <h4 className="uppercase text-center font-bold mt-3 mb-7">Kegiatan<br/>{selectedKegiatan?.jenis_kegiatan}: {selectedKegiatan?.nama_kegiatan} </h4>
                            <TabelERaportKokurikuler selectedKegiatan={selectedKegiatan} data={dataPenilaianKokurikuler} koleksiKegiatan={namaOpsi}/>
                            <div>1: Berkembang, 2: Cakap, 3: Mahir</div>
                        </>
                    )
                }
                
                
                
            </div>
            <div className="border print:hidden z-50 sticky bottom-0 flex flex-row justify-center items-center rounded-t-xl p-2 bg-linear-to-b from-sky-300 to-sky-200 gap-2">
                <div className='flex flex-col md:flex-row md:w-10/12 md:mx-auto gap-2 items-center'>
                    <SelectionNavigator 
                        options={namaOpsi}
                        getLabel={item=> item?.nama_kegiatan||''}
                        getValue={item=> String(item?.idbaris_kegiatan||'')}
                        onValueChange={setSelectedKegiatan}
                        value = {selectedKegiatan}
                        
                    />
                    {
                        dataKegiatan && (
                            <ButtonExportExcel className="px-4 py-0 text-[12px]" nama_file={'Data Kokurikuler edura mapel '+ selectedKegiatan?.nama_kegiatan + ' kelas '+ rombel} labelName="Export" />
                        )
                    }

                </div>
                                        
            </div>
            

        </div>
    )
}