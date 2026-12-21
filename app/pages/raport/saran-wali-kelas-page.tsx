import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import type { PengolahanSaranRaportType } from "~/domain/raport/types/PengolahanSaranRaport"
import {useImmer} from 'use-immer';
import { useCallback, useEffect, useState, type ChangeEvent } from "react";
import { currentTapelProperties } from "~/lib/current-tapel";
import ButtonSaveAwesome from "~/components/button-awesome/save-button";
import { LoaderCircle } from "lucide-react";
import { useCrudNilaiRaport } from "~/controllers/raport/crud/crud-nilai-raport";
import DtoSaranRaport from "~/dtos/dto-nilai-saran-raport";
import { schemaNilaiRaport } from "~/domain/enloaded/schema-sheet/schema-sheet-nilai-raport";
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";
import {toast} from 'sonner';
import TabelSaranRaport from "./saran/tabel-saran-raport";
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector";
import { useAppSelector } from "~/context-reduct/hook";
import { isEqualArrayObject } from "~/lib/isEqualArrayObject";
import BadgeSourceSetting from "./comp/badge-source-setting";

type Props = {
    rombel:string,
    tapel: string,
    initialData:PengolahanSaranRaportType[]
}
export default function SaranWaliKelasPage({rombel, tapel, initialData}:Props){
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)
    const {state, actions}  = useCrudNilaiRaport();
    const [data, setData] = useImmer<PengolahanSaranRaportType[]>(initialData);
    const semester = currentTapelProperties({variant:'getSemester'}) as number;
    
    useEffect(()=>{
        setData(initialData)
    },[ setData, initialData ]);
    
    
    const onSubmit = useCallback(async()=>{
        const dto = DtoSaranRaport.arrayFromPengolahanSaran(data);
        const param = {data:dto, rombel, schema:schemaNilaiRaport};
        const request = actions.update(param).then( async respon=>{
            if(!respon.success){
                throw new Error('Gagal mengudate data, ' + respon?.message);
            }
            if(!respon.detailResponse){
                throw new Error('Gagal karena tab tiddak dikenal, '+ respon.message)
            }
            const {success, data, detailResponse} = respon;
            const dataRespon = Array.isArray(data)? data: [data];
            await DispatchingResponseToStore(success, dataRespon as NilaiRaportSheetType[], detailResponse);
            return respon;
        }).catch(er=>{
            throw er
        });

        toast.promise(request, {
            loading:'Sedang mengupdate Saran/Catatan Wali kelas',
            success:'Berhasil mengupdate data Saran/Catatan Walikelas',
            error:(err=> String(err))
        })

    },[data]);
    const isSaved = data.every(s=>s.idbaris !==0) && isEqualArrayObject(data, initialData);// && !data.every(s=>s.dataPrestasi.length === 0);

    return (
        <div className="p-1 realtive">
            <BadgeSourceSetting isFromServer={isSaved}  className="sticky top-14 z-50"/>
            <div className="p-1 min-h-dvh">
                <h3 className="text-center uppercase font-extrabold mb-0 text-2xl">Catatan Akhir Semester</h3>
                <h4 className="text-center uppercase font-extrabold mb-0 text-xl">Wali Kelas {rombel}</h4>
                <h4 className="text-center text-lg font-extrabold mb-7">{tapel} Semester {semester}</h4>
                <TabelSaranRaport data={data} setData={setData}/>
            </div>
            {
                aksesSimpan.editable && (
                    <div className="border print:hidden z-50 sticky bottom-0 flex flex-row justify-evenly items-center rounded-t-xl p-2 bg-linear-to-b from-sky-400 via-rose-200 to-purple-500 gap-2">
                        
                        <div className="w-full flex justify-center flex-row">
                            <ButtonSaveAwesome disabled={state.isSubmitting} className="px-4 py-0" labelButton="Simpan" onClick={onSubmit}>
                                {
                                    state.isSubmitting && <LoaderCircle size={8} className="animate-spin"/>
                                }
                            </ButtonSaveAwesome>
                        </div>
                    </div>

                )
            }
        </div>
    )
}