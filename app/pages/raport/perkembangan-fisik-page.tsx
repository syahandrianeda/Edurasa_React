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

type Props={
    rombel:string,
    tapel: string, 
    initialData: PengolahanPerkembanganFisik[], 
    dataSiswa: SiswaType[],
    dataBukuInduk:PengolahanPerkembanganFisik[],
}
export default function PerkembanganFisikPage({rombel, tapel, initialData, dataSiswa, dataBukuInduk}:Props){
    const exportRef = useExportTarget('print-area-modal') as React.Ref<HTMLDivElement>;
    const [data, setData] = useImmer<PengolahanPerkembanganFisik[]>(initialData);
    const semester = currentTapelProperties({variant:'getSemester'});
    
    useEffect(()=>{
        if(initialData.length>0){
            setData(initialData)
        }
    }, [initialData, setData]);

    const handleImport = useCallback((data:Record<string, any>[])=>{
        const dataImport = convertDataImportToTinggiBeratBadan(data, dataSiswa, ['no', 'token', "nama",'tb_1', 'bb_1', 'tb_2','bb_2']);
        setData(dataImport)
    },[setData, dataSiswa]);

    const isSaved:boolean = data.every(s=>s.idbaris !==0) && isEqualArrayObject(initialData, data) && data.every(s=>Object.values(s.dataTinggiBadan).filter(st=>st ===null).length === 0)
    const handleGetSemesterBefore = useCallback(()=>{
        setData(dataBukuInduk)
    },[dataBukuInduk, setData])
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
                        // disabled={state.isSubmitting} 
                        callBack={handleImport} 
                        className="px-4 py-0 text-[12px]" 
                        labelName="Import"/>
                    <ButtonExportExcel 
                        // disabled={state.isSubmitting} 
                        className="px-4 py-0 text-[12px]" 
                        nama_file={'tinggi dan berat badan kelas '+ rombel} 
                        labelName="Export" />
                    <ButtonCommitAwesome labelButton='Riwayat Semester Sebelumnya' className='px-4 py-0 text-[12px]' onClick={handleGetSemesterBefore}/>
                    <ButtonSaveAwesome 
                        // disabled={state.isSubmitting} 
                        className="px-4 py-0 text-[12px]" 
                        labelButton="Simpan" 
                        // onClick={onSubmit}
                        >
                        {
                            // state.isSubmitting && <LoaderCircle size={8} className="animate-spin"/>
                        }
                     </ButtonSaveAwesome>
                </div>
            </div>
        </div>
    )
}