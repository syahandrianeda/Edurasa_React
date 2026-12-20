import { useAppSelector } from "~/context-reduct/hook"
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";
import {useCallback, useEffect, useMemo, useState} from 'react';
import TableOlahNilaiRekapRaport from "~/controllers/raport/tabels/TableOlahNilai";
import type { DataRekapRaportOlahNilaiView } from "~/domain/raport/types/rekap-raport-olah-nilai-view";
import { useImmer } from "use-immer";
import ListKeteranganMapelRaport from "./comp/list-mapel-raport";
import ButtonSaveAwesome from "~/components/button-awesome/save-button";
import type { jp_mapelApp, jp_mapelAppWithKkm } from "~/types/mapel/jp_mapel";
import type { SourceOlahRaport } from "~/controllers/raport/toolbar/context/olah-nilai-context";
import { useExportTarget } from "~/layouts/exports/export-target-provider";
import ButtonPrintModal from "~/controllers/modal-cetak/control-export-print";
import { ButtonExportExcel } from "~/controllers/raport/export-import/buttton-export-excel";
import { ButtonImportExcelCommon } from "~/infrastructures/excels/button-import-commont";
import ConverterImportOlahNilai from "~/domain/raport/infrastructures/builder/converter-data-import-olah-nilai";
import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import { Loader, Paperclip } from "lucide-react";
import { isEqualArrayObject } from "~/lib/isEqualArrayObject";
import BadgeSourceSetting from "./comp/badge-source-setting";
import DtoNilaiRaport from "~/dtos/dto-nilai-raport-sheet";
import { getSessionApp } from "~/infrastructures/session-storage/app-session";
import type{ UserPtk } from "~/types";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";
import { ShowToasterError, ShowToasterSuccess } from "~/lib/toaster";
import { useCrudNilaiRaport } from "~/controllers/raport/crud/crud-nilai-raport";
import {toast} from 'sonner'
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store";
import { Field, FieldContent, FieldGroup } from "~/components/ui/field";
import TtdRekapRaport from "./comp/ttd-rekap-raport";
import type { SettingRaportAppType } from "~/types/raport/setting-raport-type";
import { schemaNilaiRaport } from "~/domain/enloaded/schema-sheet/schema-sheet-nilai-raport";
import type { KktpSheetType } from "~/types/kktp/kktp-sheet";
import { useModal } from "~/components/modals/modal-provider";
import type { ModalPengolahanNilaiRiwayatRaport } from "~/domain/raport/types/modal-nilai-raport/pengolahan-nilai-riwayat-raport";
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector";

type Props = {
    sourceRekapRaport:SourceOlahRaport,
    mapelRaport: jp_mapelAppWithKkm[],
    dataSiswa:SiswaWithValidation[],
    // initialDataRaport: DataRekapRaportOlahNilaiView [],
    raportAsal: DataRekapRaportOlahNilaiView[],
    raportSheet: DataRekapRaportOlahNilaiView[],
    settingRaport?: SettingRaportAppType

}
export default function OlahRekapNilaiRaportPage(
    {
        dataSiswa, 
        mapelRaport, 
        sourceRekapRaport,
        raportAsal,
        raportSheet,
        settingRaport,
    }:Props){
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)
    const exportRef = useExportTarget('print-area-modal') as React.Ref<HTMLDivElement>;
    const {actions:modalAction} = useModal<ModalPengolahanNilaiRiwayatRaport>()
    const {actions, state} = useCrudNilaiRaport();
    const user = getSessionApp<UserPtk>();
    const isGuruMapel = user?.jabatan === 'Guru Mapel';
    const mapelGuruBidang = user?.kode_mapel_ampu;
    const rombel = useAppSelector(state=>state.fokusRombel.value);
    const semester = currentTapelProperties({variant:'getSemesterWithGanjilGenap'});
    const tapel = currentTapel({variant:'full'});
    const judul = `Rekapitulasi Nilai Raport${sourceRekapRaport === 'raportAsal' ? ' Sementara':''}`;

    const [showTandatangan, setShowTandatangan] = useState<boolean>(true)
    const [showTtd, setShowTtd] = useState<boolean>(true)
    const [showTtdWalas, setShowTtdWalas] = useState<boolean>(true)
    const [showStempel, setShowStempel] = useState<boolean>(true)
    const initialDataRaport = useMemo(()=>{
        if(sourceRekapRaport === 'raportSiap'){
            return raportSheet
        }
        if(sourceRekapRaport === 'raportAsal'){
            return raportAsal
        }
        return []
    },[
        sourceRekapRaport,
        raportAsal, 
        raportAsal,
    ])
    const [raportSiap, setRaportSiap] = useImmer<DataRekapRaportOlahNilaiView[]>(initialDataRaport);
    
    const allNewData = raportSiap.every(s=>s.idbaris === 0);
    const koleksiKodeMapel = mapelRaport.map(m=>m.kode)
    // const isSaved = !raportSiap.every(s=>s.idbaris === 0) && isEqualArrayObject(raportSiap, initialDataRaport) && raportSiap.every(s => s.dataNilai != null) && raportSiap.every(s => s.dataNilai?.some(nil => nil.nilai === null) ?? false);
    const isSaved = raportSiap.every(s=>s.idbaris !== 0) && isEqualArrayObject(raportSiap, initialDataRaport) && raportSiap.every(s => s.dataNilai?.some(nil => nil.nilai === null) ?? false);
    
    useEffect(() => {

        setRaportSiap(initialDataRaport);
    }, [initialDataRaport, setRaportSiap]);

    const handleImport = useCallback((data:any)=>{
        const convert = ConverterImportOlahNilai.buildDDataRekapRaportOlahNilaiView(data, dataSiswa, mapelRaport)
        setRaportSiap(convert);
    },[dataSiswa, mapelRaport]);

    const handleGetRaportAsal = useCallback(()=>{
        if(!raportAsal || raportAsal.length === 0){
                ShowToasterError('Anda Tidak mempunyai nilai Rekap Raport Asal (Asli)')
        }
        const konfirmasi = confirm('Anda yakin ingin mengambil nilai dari Rekap Raport Asli? Nilai ini akan menimpa seluruh data nilai rekap siap cetak, namun Nilai ini tidak langsung tersimpan ke server sampai Anda menyimpannya. Jika belum disimpan ke server, Anda masih dapat mengembalikan nilai raport siap cetak dengan memindahkan sumber data rekap raport.');
        if(!konfirmasi){
            ShowToasterError('Anda membatalkan pengambilan data raport asal (rekap asli siswa)')
            return;
        }
            

        if(sourceRekapRaport === 'raportSiap' && raportAsal){
            ShowToasterSuccess('Berhasil mengambil data rekap raport asal (asli)')
            setRaportSiap(raportAsal)
        }

    }, [raportAsal,sourceRekapRaport ]);

    const handleGetRaportAsalModal = useCallback(()=>{
        
        modalAction.open('NILAI RAPORT SEMESTER SEBELUMNYA', {source:raportAsal, updateData:setRaportSiap, koleksiMapel:mapelRaport, rombel})

    },[raportAsal, sourceRekapRaport])

    const handleGetRaportSheet = useCallback(()=>{
        if(!raportSheet || raportSheet.length === 0){
                ShowToasterError('Anda Tidak mempunyai nilai Rekap Siap Cetak')
        }
        const konfirmasi = confirm('Anda yakin ingin mengambil nilai dari Rekap Siap Cetak? Nilai terakhir akan ditimpa. Namun, masih belum tersimpan hingga Anda menyimpannya?');
        if(!konfirmasi){
            ShowToasterError('Anda membatalkan pengambilan data Siap Cetak')
            return;
        }
            

        if(sourceRekapRaport === 'raportSiap' && raportSheet){
            ShowToasterSuccess('Anda berhasil mengambil data Siap Cetak yang terakhir disimpan')
            setRaportSiap(raportSheet)
        }

    }, [raportSheet,sourceRekapRaport ])
    
    const onSubmit = useCallback(async()=>{
        if( !raportSiap || !dataSiswa || raportSiap.length === 0 || dataSiswa.length === 0 ){
            ShowToasterError('Tidak ada yang perlu disimpan ke server')
            return
        }
        const pesanKonfirmasi = `Anda sebagai ${user?.jabatan} akan menyimpan ${isGuruMapel?' hanya satu data mata pelajaran '+ mapelGuruBidang+ ' saja': 'seluruh mata pelajaran ini'}. Anda yakin nilai ini akan dijadikan data nilai raport siap cetak?`;
        const konfirmasi = confirm(pesanKonfirmasi);
        if(!konfirmasi) return;

        /**  
         * pastikan siapa yang mengirimkan datanya. Jika user adalah guru mapel, maka yang dikirim hanya nilai Mata pelajarannya saja.
        */
        const raportGuard = isGuruMapel? raportSiap.map(m=>{
            return {
                ...m,
                dataNilai: m.dataNilai.filter(s=>s.mapel.kode === mapelGuruBidang)
            }
            
        }): raportSiap;

       
       
       const dataRealParam = DtoNilaiRaport.fromDataRekapRaportOlahNilaiViewToNilaiRaportSheetType(raportGuard,raportSheet,dataSiswa, settingRaport);
       const final = isGuruMapel ? dataRealParam.map(m=>{
            if(allNewData){
                return m
            }else {
                
                return {
                    idbaris: m.idbaris,
                    idsiswa: m.idsiswa,
                    namasiswa: m.namasiswa,
                    rombel: m.rombel,
                    [mapelGuruBidang as keyof NilaiRaportSheetType]: m[mapelGuruBidang as keyof NilaiRaportSheetType] //as number
                }
            }
       }): dataRealParam;

       toast.promise(actions.update({data:final, rombel, schema:schemaNilaiRaport}), {
            loading:'Sedang mengirimkan data',
            success:(dataRespon)=>{
                const {success, data, detailResponse} = dataRespon
                DispatchingResponseToStore(success, data as NilaiRaportSheetType[], detailResponse!, rombel);
                if(success){
                    return 'Berhasil mengirimkan data'
                }
                return 'Gagal dengan pesan '+ dataRespon?.message
            },
            error:(err)=>{
                return 'Gagal Mengirimkan Data ' + err
            }
       })
       
    }, [raportSiap, raportSheet, dataSiswa])
    
    return(
        <div className="relative">
            {
                sourceRekapRaport === 'raportSiap' && (
                    <BadgeSourceSetting isFromServer={isSaved} className="sticky top-14 z-50"/>
                )
            }
            <div ref={exportRef}>
                <h3 className="text-2xl mb-0 font-extrabold uppercase text-center">{judul}</h3>
                <h4 className="text-xl mb-0 font-extrabold uppercase text-center">Kelas {rombel} Semester {semester}</h4>
                <h4 className="text-lg mb-7 font-extrabold uppercase text-center">{tapel}</h4>
                
                <TableOlahNilaiRekapRaport isSubmitting={state.isSubmitting} user={user} dataRekap={raportSiap ?? []} updateDataRekap={setRaportSiap} typeSource={sourceRekapRaport ?? 'raportSiap'} dataMapel={mapelRaport ?? []}/>
                <div className="text-xs">
                    Keterangan
                    <ListKeteranganMapelRaport mapel={mapelRaport ?? []}/>
                </div>
        
                <div className="mt-2 flex">
                    {
                        showTandatangan && (
                            <TtdRekapRaport 
                                user={user} 
                                rombel={rombel??''} 
                                showStempel={showStempel} 
                                showTtdKepsek={showTtd}
                                showTtdWalas= {showTtdWalas}
                                titimangsa={new Date()}
                                />

                        )
                    }

                </div>
            </div>

            <div className="border print:hidden z-50 sticky bottom-0 flex flex-row justify-center items-center rounded-t-xl p-2 bg-linear-to-b from-sky-300 to-sky-200 gap-2">
                {
                    sourceRekapRaport === 'raportAsal' ? (
                        <>
                            <ButtonExportExcel disabled={state.isSubmitting} className="px-4 py-0 text-[12px]" nama_file={judul} labelName="Download Format Import" />
                            <ButtonPrintModal disabled={state.isSubmitting} className="px-4 py-0 text-[12px]" type="landscape"/>
                        </>
                    ):(
                        <>
                        <FieldGroup className="w-1/5 p-1 bg-sky-100 rounded-xl gap-0">
                            <FieldContent>
                                <Field orientation={'horizontal'} className="text-[10px] w-fit">
                                    <input
                                        type="checkbox"
                                        checked={showTandatangan}
                                        onChange={()=>setShowTandatangan(val=>!val)}
                                        id="showTandatangan"
                                        />
                                    <label htmlFor="showTandatangan" className="text-nowrap">
                                        Tampilkan Tanda tangan
                                    </label>
                                </Field>
                            </FieldContent>
                            <FieldContent className="gap-0 ms-4">
                                <Field orientation={'horizontal'} className="text-[10px] w-fit">
                                    <input
                                        type="checkbox"
                                        checked={showTtdWalas}
                                        onChange={()=>setShowTtdWalas(val=>!val)}
                                        id="showTtdWalas"
                                        />
                                    <label htmlFor="showTtdWalas" className="text-nowrap">
                                        Tampilkan Ttd Wali Kelas
                                    </label>
                                </Field>
                                <Field orientation={'horizontal'} className="text-[10px] w-fit">
                                    <input
                                        type="checkbox"
                                        checked={showTtd}
                                        onChange={()=>setShowTtd(val=>!val)}
                                        id="showTtd"
                                        />
                                    <label htmlFor="showTtd" className="text-nowrap">
                                        Tampilkan Ttd Kepsek
                                    </label>
                                </Field>
                                <Field orientation={'horizontal'} className="text-[10px] w-fit">
                                    <input
                                        type="checkbox"
                                        checked={showStempel}
                                        onChange={()=>setShowStempel(val=>!val)}
                                        id="showStempel"
                                        />
                                    <label htmlFor="showStempel" className="text-nowrap">
                                        Tampilkan Stempel
                                    </label>
                                </Field>
                                
        
                            </FieldContent>
                        </FieldGroup>
                            <ButtonImportExcelCommon disabled={state.isSubmitting} callBack={handleImport} className="px-4 py-0 text-[12px]" labelName="Import"/>
                            {
                                raportSiap.length > 0 && (
                                    <ButtonExportExcel disabled={state.isSubmitting} className="px-4 py-0 text-[12px]" nama_file={judul + ' kelas '+ rombel} labelName="Export" />
                                )
                            }
                            <ButtonPrintModal disabled={state.isSubmitting} className="px-4 py-0 text-[12px]" type="landscape"/>
                            {
                                aksesSimpan.editable && (
                                    <ButtonSaveAwesome disabled={state.isSubmitting} className="px-4 py-0 text-[12px]" labelButton="Simpan" onClick={onSubmit}>
                                        {state.isSubmitting && <Loader className="animate-spin" size={8}/>}
                                    </ButtonSaveAwesome>
                                )
                            }
                            {/* <ButtonSaveAwesome disabled={state.isSubmitting} className="px-4 py-0 text-[12px]" labelButton="Data Koreksian" onClick={handleGetRaportAsal}> */}
                            <ButtonSaveAwesome disabled={state.isSubmitting} className="px-4 py-0 text-[12px]" labelButton="Data Koreksian" onClick={handleGetRaportAsalModal}>
                                <Paperclip size={12}/>
                            </ButtonSaveAwesome>
                            <ButtonSaveAwesome disabled={state.isSubmitting} className="px-4 py-0 text-[12px]" labelButton="Data Siap Cetak" onClick={handleGetRaportSheet}>
                                <Paperclip size={12}/>
                            </ButtonSaveAwesome>
                            
                        </>
                    )
                }
            </div>

        </div>
    )
}