import {useImmer} from 'use-immer';
import type { PengolahanPerkembanganFisik } from "~/domain/raport/types/perkembangan-fisik/pengolahan-perkembangan-fisik"
import TablePerkebanganKesehatan from "./kesehatan/tapel-perkembangan-ksesehatan"
import TablePerkembanganFisik from './perkembangan-fisik/tabel-perkembangan-fisik';
import { useCallback, useEffect } from 'react';
import ButtonSaveAwesome from '~/components/button-awesome/save-button';
import { useExportTarget } from '~/layouts/exports/export-target-provider';
import { ButtonImportExcelCommon } from '~/infrastructures/excels/button-import-commont';
import { ButtonExportExcel } from '~/controllers/raport/export-import/buttton-export-excel';
import ButtonCommitAwesome from '~/components/button-awesome/commit-button';
import convertDataImportToTinggiBeratBadan from '~/controllers/raport/modal/convert-import-to-tingg-berat-badan';
import type { SiswaType } from '~/types/siswa';
import BadgeSourceSetting from './comp/badge-source-setting';
import { isEqualArrayObject } from '~/lib/isEqualArrayObject';
import { currentTapelProperties } from '~/lib/current-tapel';
import { useModal } from '~/components/modals/modal-provider';
import type { DataModalRiwayatTinggiBadanType } from '~/domain/raport/types/perkembangan-fisik/data-modal-riwayat-tinggi-badan';
import { getNumberFromString } from '~/lib/get-number';
import { getRiwayatSemesterWithJenjang } from '~/lib/get-riwayat-semester';
import { ShowToasterLoadingInfo } from '~/lib/toaster';
import DtoNilaiBeratTinggiBadan from '~/dtos/dto-nilai-berat-tinggi-badan';
import { useCrudNilaiRaport } from '~/controllers/raport/crud/crud-nilai-raport';
import { schemaNilaiRaport } from '~/domain/enloaded/schema-sheet/schema-sheet-nilai-raport';
import DispatchingResponseToStore from '~/lib/dispatching-response-to-store';
import type { NilaiRaportSheetType } from '~/types/raport/nilai-raport-sheet-type';
import {toast} from 'sonner';
import type { BeratBadanIndukType, TinggiBadangIndukType } from '~/types/buku-induk/buku-induk-sheet-type';
import { AksesUpdateRaporCurrentRombel } from '~/context-reduct/selectores/akses-update-raport-selector';
import { useAppSelector } from '~/context-reduct/hook';

type Props={
    rombel:string,
    tapel: string, 
    initialData: PengolahanPerkembanganFisik[], 
    dataSiswa: SiswaType[],
    dataBukuInduk:PengolahanPerkembanganFisik[],
}
export default function PerkembanganFisikPage({rombel, tapel, initialData, dataSiswa, dataBukuInduk}:Props){
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)
    const exportRef = useExportTarget('print-area-modal') as React.Ref<HTMLDivElement>;
    const [data, setData] = useImmer<PengolahanPerkembanganFisik[]>(initialData);
    const {actions:api, state} = useCrudNilaiRaport();
    const currentSemester = currentTapelProperties({variant:'getSemester'}) as number;
    const { actions} = useModal<DataModalRiwayatTinggiBadanType>();
    
    useEffect(()=>{
        if(initialData.length>0){
            setData(initialData)
        }
    }, [initialData, setData]);

    const handleImport = useCallback((data:Record<string, any>[])=>{
        const dataImport = convertDataImportToTinggiBeratBadan(data, dataSiswa, ['no', 'token', "nama",'tb_1', 'bb_1', 'tb_2','bb_2']);
        setData(dataImport)
    },[setData, dataSiswa]);

    const keyCurrentBB = `BERATBADAN_SEMESTER_${currentSemester}` as keyof BeratBadanIndukType;
    const keyCurrentTB = `TINGGIBADAN_SEMESTER_${currentSemester}` as keyof TinggiBadangIndukType;
    const isSaved:boolean = data.every(s=>s.idbaris !==0) && 
                            isEqualArrayObject(initialData, data) && 
                            data.every(s=>s.dataBeratBadan[keyCurrentBB]!==null) &&
                            data.every(s=>s.dataTinggiBadan[keyCurrentTB]!==null);

    const showModal = useCallback(()=>{
        actions.open('RIWAYAT BERAT TINGGI BADAN', {source:dataBukuInduk, setData:setData, rombel }, {closeOnOutsideClick:false});
    }, [data, setData, dataBukuInduk]);
    
    const onSubmit = useCallback(async()=>{
        const konfirmasi = confirm('Anda yakin akan menyimpan data ini?');
        if(!konfirmasi){
            ShowToasterLoadingInfo('Anda membatalkan pembaruan data');
            return;

        }
        const dto = DtoNilaiBeratTinggiBadan.arrayFromDataPerkembanganFisik(data);
        const param = {data:dto, rombel, schema:schemaNilaiRaport}
        
        const request = api.update(param).then(async dataRespon=>{
            if(!dataRespon.success){
                throw new Error ('Gagal menghasilkan respon, | ' + dataRespon.message)
            }
            const {data, detailResponse, success} = dataRespon;
            if(!data || !detailResponse) {
                throw new Error ('Detail Respon Tidak ditemukan')
            }

            const resultData = Array.isArray(data)? data : [data];
            await DispatchingResponseToStore(success, resultData as NilaiRaportSheetType[], detailResponse, rombel);
            return dataRespon
        }).catch(er=>{
            throw er
            }
        )
        toast.promise(request, {
            loading:'sedang mengupdate data perkembangan fisik tinggi dan berat badan',
            success: 'Berhasil mengupdate data raport siap cetak',
            error: error => `Gagal menyimpan referensi deskripsi raport: ${String(error)}`,
        })
    }, [data])
    return (
        <div className="p-1 relative">
             <BadgeSourceSetting isFromServer={isSaved} className="sticky top-14 z-50"/>
            <div className="p-1 min-h-dvh" ref={exportRef}>
                <h3 className="text-2xl text-center uppercase font-extrabold mb-0">Daftar Riwayat Perkembangan Fisik</h3>
                <h4 className="text-xl font-extrabold text-center mb-0">Tinggi dan Berat Badan</h4>
                <h4 className="text-lg font-bold text-center mb-7">Kelas {rombel} {tapel}</h4>
                <TablePerkembanganFisik data={data} updateData={setData}/>
            </div>
            <div className="border print:hidden z-50 sticky bottom-0 flex flex-row justify-evenly items-center rounded-t-xl p-2 bg-linear-to-b from-sky-400  to-sky-500 gap-2">
                
                <div className="w-full flex justify-center gap-2 flex-row">
                    <ButtonImportExcelCommon
                        disabled={state.isSubmitting} 
                        callBack={handleImport} 
                        className="px-4 py-0 text-[12px]" 
                        labelName="Import"/>
                    <ButtonExportExcel 
                        disabled={state.isSubmitting} 
                        className="px-4 py-0 text-[12px]" 
                        nama_file={'tinggi dan berat badan kelas '+ rombel} 
                        labelName="Export" />
                    <ButtonCommitAwesome 
                        labelButton='Riwayat Semester Sebelumnya' 
                        className='px-4 py-0 text-[12px]' 
                        onClick={showModal}
                        />
                        {
                            aksesSimpan.editable && (
                                <ButtonSaveAwesome 
                                    disabled={state.isSubmitting} 
                                    className="px-4 py-0 text-[12px]" 
                                    labelButton="Simpan" 
                                    onClick={onSubmit}
                                    >
                                    {
                                        // state.isSubmitting && <LoaderCircle size={8} className="animate-spin"/>
                                    }
                                </ButtonSaveAwesome>

                            )
                        }
                </div>
            </div>
        </div>
    )
}