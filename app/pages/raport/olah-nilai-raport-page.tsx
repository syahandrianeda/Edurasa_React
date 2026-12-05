import { useAppSelector } from "~/context-reduct/hook"
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";
import {useCallback, useEffect} from 'react';
import TableOlahNilaiRekapRaport from "~/controllers/raport/tabels/TableOlahNilai";
import type { DataRekapRaportOlahNilaiView } from "~/domain/raport/types/rekap-raport-olah-nilai-view";
import { useImmer } from "use-immer";
import ListKeteranganMapelRaport from "./comp/list-mapel-raport";
import ButtonSaveAwesome from "~/components/button-awesome/save-button";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import type { SourceOlahRaport } from "~/controllers/raport/toolbar/context/olah-nilai-context";
import { useExportTarget } from "~/layouts/exports/export-target-provider";
import ButtonPrintModal from "~/controllers/modal-cetak/control-export-print";
import { ButtonExportExcel } from "~/controllers/raport/export-import/buttton-export-excel";
import { ButtonImportExcelCommon } from "~/infrastructures/excels/button-import-commont";
import ConverterImportOlahNilai from "~/domain/raport/infrastructures/builder/converter-data-import-olah-nilai";
import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import { Paperclip } from "lucide-react";
import {toast} from 'sonner';

type Props = {
    sourceRekapRaport:SourceOlahRaport,
    mapelRaport: jp_mapelApp[],
    dataSiswa:SiswaWithValidation[],
    initialDataRaport: DataRekapRaportOlahNilaiView [],
    raportAsal: DataRekapRaportOlahNilaiView[],

}
export default function OlahRekapNilaiRaportPage(
    {
        initialDataRaport,
        dataSiswa, 
        mapelRaport, 
        sourceRekapRaport,
        raportAsal
    }:Props){
    const exportRef = useExportTarget('print-area-modal') as React.Ref<HTMLDivElement>;;
    const rombel = useAppSelector(state=>state.fokusRombel.value);
    const semester = currentTapelProperties({variant:'getSemesterWithGanjilGenap'});
    const tapel = currentTapel({variant:'full'});
    const judul = `Rekapitulasi Nilai Raport${sourceRekapRaport === 'raportAsal' ? ' Sementara':''}`
    const [raportSiap, setRaportSiap] = useImmer<DataRekapRaportOlahNilaiView[]>(initialDataRaport)

    useEffect(() => {
        setRaportSiap(initialDataRaport);
    }, [initialDataRaport, setRaportSiap]);

    const handleImport = useCallback((data:any)=>{
        const convert = ConverterImportOlahNilai.buildDDataRekapRaportOlahNilaiView(data, dataSiswa, mapelRaport)
        setRaportSiap(convert);
    },[dataSiswa, mapelRaport]);

    const handleGetRaportAsal = useCallback(()=>{
        if(!raportAsal || raportAsal.length === 0){
                toast.error('Anda Tidak mempunyai nilai Rekap Raport Asal (Asli)')
        }
        const konfirmasi = confirm('Anda yakin ingin mengambil nilai dari Rekap Raport Asli? Nilai ini akan menimpa seluruh data nilai rekap siap cetak, namun Nilai ini tidak langsung tersimpan ke server sampai Anda menyimpannya. Jika belum disimpan ke server, Anda masih dapat mengembalikan nilai raport siap cetak dengan memindahkan sumber data rekap raport.');
        if(!konfirmasi){
            toast.error('Anda membatalkan pengambilan data raport asal (rekap asli siswa)')
            return;
        }
            

        if(sourceRekapRaport === 'raportSiap' && raportAsal){
            toast.success('Berhasil mengambil data rekap raport asal (asli)')
            setRaportSiap(raportAsal)
        }
    }, [raportAsal, ])
    
    return(
        <div className="relative">
            <div ref={exportRef}>
                <h3 className="text-2xl mb-0 font-extrabold uppercase text-center">{judul}</h3>
                <h4 className="text-xl mb-0 font-extrabold uppercase text-center">Kelas {rombel} Semester {semester}</h4>
                <h4 className="text-lg mb-7 font-extrabold uppercase text-center">{tapel}</h4>
                
                <TableOlahNilaiRekapRaport dataRekap={raportSiap ?? []} updateDataRekap={setRaportSiap} typeSource={sourceRekapRaport ?? 'raportSiap'} dataMapel={mapelRaport ?? []}/>
        
                <div className="text-xs mt-2">
                    Keterangan
                    <ListKeteranganMapelRaport mapel={mapelRaport ?? []}/>
                </div>
            </div>

            <div className="border print:hidden z-50 sticky bottom-0 flex flex-row justify-center items-center rounded-t-xl p-2 bg-linear-to-b from-sky-300 to-sky-200 gap-2">
                {
                    sourceRekapRaport === 'raportAsal' ? (
                        <>
                            <ButtonExportExcel className="px-4 py-0 text-[12px]" nama_file={judul} labelName="Download Format Import" />
                            <ButtonPrintModal className="px-4 py-0 text-[12px]" type="landscape"/>
                        </>
                    ):(
                        <>
                            <ButtonImportExcelCommon callBack={handleImport} className="px-4 py-0 text-[12px]" labelName="Import Nilai"/>
                            {
                                raportSiap.length > 0 && (
                                    <ButtonExportExcel className="px-4 py-0 text-[12px]" nama_file={judul + 'kelas '+ rombel} labelName="Download Format Import" />
                                )
                            }
                            <ButtonPrintModal className="px-4 py-0 text-[12px]" type="landscape"/>
                            <ButtonSaveAwesome className="px-4 py-0 text-[12px]" labelButton="Simpan Server"/>
                            <ButtonSaveAwesome className="px-4 py-0 text-[12px]" labelButton="Ambil Data Raport Asal" onClick={handleGetRaportAsal}>
                                <Paperclip size={12}/>
                            </ButtonSaveAwesome>
                            
                        </>
                    )
                }
            </div>

        </div>
    )
}