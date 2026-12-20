import { useAppSelector } from "~/context-reduct/hook";
import TitleOlahPerbandingan from "./comp/title-olah-perbandingan";
import { NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import { LastBukuIndukCurrentRombel } from "~/context-reduct/selectores/buku-induk-selector";
import { DataSiswaAktifRombel, DataSiswaAktifWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import {useCallback, useEffect, useMemo} from 'react';
import OlahNilaiRekapRaportBuilder from "~/domain/raport/infrastructures/builder/OlahNilaiRekapRaportBuilder";
import { MapelRaportCurrentRombel } from "~/context-reduct/selectores/mapel-rombel-selector";
import { InstanceDataTagihanPenilaianSector } from "~/context-reduct/selectores/daftar-tagihan-penilaian-selector";
import type { OlahNilaiPerbandinganDataType } from "~/types/raport/OlahNilaiPerbandingan";
import TableOlahNilaiPerbandingan from "~/controllers/raport/tabels/TablePerbandingan";
import { useImmer } from "use-immer";
import {toast} from 'sonner';
import ButtonSaveAwesome from "~/components/button-awesome/save-button";
import { Badge, Loader, Paperclip } from "lucide-react";
import { isEqualArrayObject } from "~/lib/isEqualArrayObject";
import { useCrudNilaiRaport } from "~/controllers/raport/crud/crud-nilai-raport";
import BadgeSourceSetting from "./comp/badge-source-setting";
import { CurrentSettingRaportRombel } from "~/context-reduct/selectores/setting-raport-selector";
import { ShowToasterError, ShowToasterSuccess } from "~/lib/toaster";
import { getSessionApp } from "~/infrastructures/session-storage/app-session";
import type { UserPtk } from "~/types";
import DtoNilaiRaport from "~/dtos/dto-nilai-raport-sheet";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store";
import { schemaNilaiRaport } from "~/domain/enloaded/schema-sheet/schema-sheet-nilai-raport";
import type { jp_mapelAppWithKkm } from "~/types/mapel/jp_mapel";
import { KktpCurrentJenjangSelector } from "~/context-reduct/selectores/kktp-selector";
import { useModal } from "~/components/modals/modal-provider";
import type { ModalPengolahanNilaiKoreksian } from "~/domain/raport/types/modal-nilai-raport/pengolahan-nilai-riwayat-raport";
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector";

export default function OlahNilaiPerbandinganPage(){
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)
    const {actions:actionModal} = useModal<ModalPengolahanNilaiKoreksian>()
    const {actions, state} = useCrudNilaiRaport();
    const user = getSessionApp<UserPtk>();
    const isGuruMapel = user?.jabatan === 'Guru Mapel';
    const mapelGuruBidang = user?.kode_mapel_ampu;
    
    const nilaiRaportSheetApp = useAppSelector(NilaiRaportCurrentRombelSelector);
    const instancPaketSoal = useAppSelector(InstanceDataTagihanPenilaianSector)
    const dataInduk = useAppSelector(LastBukuIndukCurrentRombel);
    const rombel = useAppSelector(state=>state.fokusRombel.value);
    const dataSiswa = useAppSelector(DataSiswaAktifWithValidation);
    const mapelRaport = useAppSelector(MapelRaportCurrentRombel);
    const settingRaportServer = useAppSelector(CurrentSettingRaportRombel);
    const kktp = useAppSelector(KktpCurrentJenjangSelector);
    
    
    const {raportAsal, raportSheet} = useMemo(()=>{
        if(!instancPaketSoal) return {raportAsal:[], raportSheet:[]};

        const dataNilaiPerKategoriTagihan = instancPaketSoal?.raporAsal ;//?.find(s=>s.type === 'harian');
        const mapelRaport = instancPaketSoal?.MapelRaport ;
            
        const raportAsal =  OlahNilaiRekapRaportBuilder.perbandinganRaportNilaiAsal(dataSiswa, mapelRaport, dataNilaiPerKategoriTagihan, dataInduk);
        const raportSheet = OlahNilaiRekapRaportBuilder.perbandinganRaport(dataSiswa, mapelRaport, nilaiRaportSheetApp, dataInduk)

        return { 
            raportAsal,
            raportSheet
        }
    }, [instancPaketSoal, dataSiswa, mapelRaport,nilaiRaportSheetApp,dataInduk,OlahNilaiRekapRaportBuilder])
    
    const data:OlahNilaiPerbandinganDataType[] = useMemo(()=>{
        if(mapelRaport.data.length > 0 || dataSiswa.length > 0 || nilaiRaportSheetApp.length > 0) {
            return OlahNilaiRekapRaportBuilder.perbandinganRaport(dataSiswa, mapelRaport.data ?? [], nilaiRaportSheetApp, dataInduk)
        }
        return []
    }, [dataSiswa, mapelRaport.data, nilaiRaportSheetApp, dataInduk, OlahNilaiRekapRaportBuilder, rombel]);

    const [rekapData, setRekapData] = useImmer<OlahNilaiPerbandinganDataType[]>(data);
    
    useEffect(() => {
    
            setRekapData(data);
        }, [data, setRekapData]);

    const allNewData = rekapData.every(s=>s.idbaris === 0);
    const isSaved = rekapData.every(s=>s.idbaris !== 0) && isEqualArrayObject(rekapData, data)&& rekapData.every(s=>s.dataNilai.some(mapel=>mapel.nilai === null)) ; 

     const onSubmit = useCallback(async()=>{
            if( !rekapData || !dataSiswa || rekapData.length === 0 || dataSiswa.length === 0 ){
                ShowToasterError('Tidak ada yang perlu disimpan ke server')
                return
            }
            if (!rombel) {
                ShowToasterError('Pilih rombel sebelum menyimpan data ke server')
                return
            }
            const pesanKonfirmasi = `Anda sebagai ${user?.jabatan} akan menyimpan ${isGuruMapel?' hanya satu data mata pelajaran '+ mapelGuruBidang+ ' saja': 'seluruh mata pelajaran ini'}. Anda yakin nilai ini akan dijadikan data nilai raport siap cetak?`;
            const konfirmasi = confirm(pesanKonfirmasi);
            if(!konfirmasi) return;
    
            /**  
             * pastikan siapa yang mengirimkan datanya. Jika user adalah guru mapel, maka yang dikirim hanya nilai Mata pelajarannya saja.
            */
            const raportGuard = isGuruMapel? rekapData.map(m=>{
                return {
                    ...m,
                    dataNilai: m.dataNilai.filter(s=>s.mapel.kode === mapelGuruBidang)
                }
                
            }): rekapData;
            
            const dataRealParam = DtoNilaiRaport.fromDataOlahNilaiPerbandignanToNilaiRaportSheetType(raportGuard,raportSheet,dataSiswa);
           
            const final = isGuruMapel ? dataRealParam.map(m=>{
                if(allNewData){
                    return m
                }else {
                    
                    return {
                        idbaris: m.idbaris,
                        idsiswa: m.idsiswa,
                        [mapelGuruBidang as keyof NilaiRaportSheetType]: m[mapelGuruBidang as keyof NilaiRaportSheetType] //as number
                    }
                }
           }): dataRealParam;
    
           const schemaByField:Record<string, string> = {
                idbaris:'number',
                idsiswa:'number',
                rombel: 'text',
                tanggallahir:'date',
                TITIMANGSA_RAPORT: 'date',
                semester:'number',
                tapelshort:'number',
                ...Object.fromEntries(mapelRaport.data.map(m=>[m.kode, 'number']))
           }
        //    const submittedFields = new Set(final.flatMap(row => Object.keys(row)));
        //    const schema = Object.fromEntries(
        //         Object.entries(schemaByField).filter(([field]) => submittedFields.has(field))
        //    );
        //    const schemaNilaiRaportA = schemaNilaiRaport
           const request = actions.update({data:final, rombel, schema:schemaNilaiRaport}).then(async dataRespon => {
                if (!dataRespon.success) {
                    const message = typeof dataRespon.message === 'string'
                        ? dataRespon.message
                        : 'Server menolak penyimpanan data raport';
                    throw new Error(message);
                }
                if (!dataRespon.data || !dataRespon.detailResponse) {
                    throw new Error('Respons penyimpanan data raport tidak lengkap');
                }

                const savedRows = Array.isArray(dataRespon.data)
                    ? dataRespon.data
                    : [dataRespon.data];
                await DispatchingResponseToStore(
                    dataRespon.success,
                    savedRows as NilaiRaportSheetType[],
                    dataRespon.detailResponse,
                    rombel,
                );
                return dataRespon;
           });

           toast.promise(request, {
                loading:'Sedang mengirimkan data',
                success:'Berhasil mengirimkan data',
                error:(err)=>{
                    return 'Gagal Mengirimkan Data ' + err
                }
           })
           
        }, [
            actions,
            allNewData,
            dataSiswa,
            isGuruMapel,
            mapelGuruBidang,
            mapelRaport.data,
            raportSheet,
            rekapData,
            rombel,
            user,
        ])
        

    const handleGetRaportAsal = useCallback(()=>{
        if(!raportAsal || raportAsal.length === 0){
                ShowToasterError('Anda Tidak mempunyai nilai Rekap Raport Asal (Asli)')
        }
        const konfirmasi = confirm('Anda yakin ingin mengambil nilai dari Rekap Raport Asli? Nilai ini akan menimpa seluruh data nilai rekap siap cetak, namun Nilai ini tidak langsung tersimpan ke server sampai Anda menyimpannya. Jika belum disimpan ke server, Anda masih dapat mengembalikan nilai raport siap cetak dengan memindahkan sumber data rekap raport.');
        if(!konfirmasi){
            ShowToasterError('Anda membatalkan pengambilan data raport asal (rekap asli siswa)')
            return;
        }
            

        
        ShowToasterSuccess('Berhasil mengambil data rekap raport asal (asli)')
        setRekapData(raportAsal)
    },[raportAsal, setRekapData]);

    const handleModal = useCallback(()=>{
        actionModal.open('NILAI RAPORT KOREKSIAN', {source:raportAsal, rombel, koleksiMapel:mapelRaport.data, updateData:setRekapData}, {closeOnOutsideClick:false})
    }, [raportAsal, setRekapData, mapelRaport, rombel])
    const handleGetRaportSheet = useCallback(()=>{
        if(!raportSheet || raportSheet.length === 0){
                ShowToasterError('Anda Tidak mempunyai nilai Rekap Raport Server')
        }
        const konfirmasi = confirm('Anda yakin ingin mengambil nilai dari Rekap Raport Server? Nilai terakhir akan ditimpa. Namun, masih belum tersimpan hingga Anda menyimpannya?');
        if(!konfirmasi){
            ShowToasterError('Anda membatalkan pengambilan data raport server')
            return;
        }
            

        
        ShowToasterSuccess('Anda berhasil mengambil data raport server yang terakhir disimpan')
        setRekapData(raportSheet)

    }, [raportSheet, setRekapData ])
    const mapelKktp: jp_mapelAppWithKkm[] = mapelRaport?.data.map(m=>{
            const foundKktp = kktp.find(s=>s.kodemapel === m.kode)!
            return {
                ...m,
                ...foundKktp
    
            }
        })
    return (
        <div className="p-1 relative">
            <BadgeSourceSetting isFromServer={isSaved} className="sticky top-14 z-50"/>
            <TitleOlahPerbandingan rombel={rombel ?? ''}/>
            <TableOlahNilaiPerbandingan
                isSubmitting={state.isSubmitting} 
                isGuruMapel={isGuruMapel}
                mapelAmpu={mapelGuruBidang ?? ''}
                rombel={rombel??''} updateDataRekap={setRekapData} data={rekapData} dataMapel={mapelKktp ?? []}/>
                <div className="p-1 text-[10px]">
                    <div className=" flex flex-row items-center gap-2 ">
                        <Badge className="bg-purple-200 min-h-0 size-4 p-0 text-transparent rounded-none border-none outline-none ring-0"/> Rangking sebelumnya
                        <Badge className="bg-green-100 min-h-0 size-4 p-0 text-transparent rounded-none border-none outline-none ring-0"/> Rangking saat ini
                        <Badge className="bg-sky-300  min-h-0 size-4 p-0 text-transparent rounded-none border-none outline-none ring-0"/> Nilai Raport Semester Sebelumnya
                        <Badge className="bg-rose-200 min-h-0 size-4 p-0 text-transparent rounded-none border-none outline-none ring-0"/> Nilai kurang dari KKTP
                    </div>
                </div>
            <div className="border print:hidden mt-4 z-50 sticky bottom-0 flex flex-row justify-center items-center rounded-t-xl p-2 bg-linear-to-b from-sky-300 to-sky-200 gap-2">
                {/* <ButtonSaveAwesome disabled={state.isSubmitting} className="px-4 py-0 text-[12px]" labelButton="Data Koreksian" onClick={handleGetRaportAsal}> */}
                <ButtonSaveAwesome disabled={state.isSubmitting} className="px-4 py-0 text-[12px]" labelButton="Data Koreksian" onClick={ handleModal}>
                    <Paperclip size={12}/>
                </ButtonSaveAwesome>
                <ButtonSaveAwesome disabled={state.isSubmitting} className="px-4 py-0 text-[12px]" labelButton="Data Siap Cetak" onClick={handleGetRaportSheet}>
                    <Paperclip size={12}/>
                </ButtonSaveAwesome>
                {
                    aksesSimpan.editable && (
                        <ButtonSaveAwesome disabled={state.isSubmitting} className="px-4 py-0 text-[12px]" labelButton="Simpan Server" onClick={onSubmit}>
                            {state.isSubmitting && <Loader className="animate-spin" size={8}/>}
                        </ButtonSaveAwesome>
                    )
                }
            </div>
        </div>
    )
}