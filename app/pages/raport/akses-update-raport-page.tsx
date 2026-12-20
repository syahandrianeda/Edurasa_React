import { KeySquareIcon, Loader } from "lucide-react";
import ButtonCommitAwesome from "~/components/button-awesome/commit-button";
import { Badge } from "~/components/ui/badge";
import { useCrudAksesUpdateRaport } from "~/controllers/akses-update-raport/crud-akses-update-raport";
import DtoAksesUpdateRaport from "~/dtos/dto-akses-update-raport";
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store";
import { ShowToasterError } from "~/lib/toaster";
import {toast} from 'sonner'
import { cn } from "~/lib/utils";
import type { UserPtk } from "~/types";
import { schemaAksesRaportSheet, type AksesUpdateRaportAppType, type AksesUpdateRaportSheetType } from "~/types/akses-raport/akses-raport-sheet-type";

type Props = {
    dataAkses:AksesUpdateRaportAppType
    user:UserPtk|null
}
export default function AksesUpdateRaportPage({dataAkses, user}:Props){
    const isGuruKelas = user?.jabatan === 'Guru Kelas';
    const {actions, state} = useCrudAksesUpdateRaport();
    
    const onSubmit = ()=>{
        if(!isGuruKelas){
            ShowToasterError('Hanya Guru Kelas yang dapat mengakses fitur ini!')
            return
        }
        const dataUpdate = {
            ...dataAkses, 
            editable: !dataAkses.editable,
            oleh: user?.name ?? '',
            edited_by:user?.name ?? '',
            user_id: user?.id ?? 0
        }
        const dto = DtoAksesUpdateRaport.fromApp(dataUpdate);
        console.log({dataUpdate, dataAkses, dto})
        const param = {data: [dto], schema:schemaAksesRaportSheet};
        const request = actions.update(param).then(async(dataRespon)=>{
            if(!dataRespon.success){
                throw new Error('Gagal, '+ dataRespon.message)
            }
            if(!dataRespon.detailResponse){
                throw new Error('Gagal pada sisi Tab'+ dataRespon.message)
            }
            const {success, data, detailResponse} = dataRespon;
            const currentData = Array.isArray(data)? data : [data]
            await DispatchingResponseToStore(success, currentData as AksesUpdateRaportSheetType[], detailResponse);
            return dataRespon

        }).catch(er=>er);

        toast.promise(request, {
            loading: 'Sedang memperbarui Akses update raport', 
            success: 'Berhasil memperbarui akses update raport',
            error:(err=>'Ops, ada yang salah. '+ err)
        })
        
    }
    return (
        <div className="p-1 min-h-svh">
            <h3 className="text-center text-2xl font-extrabold mb-5 uppercase">Akses Update Raport</h3>
            <div className="flex flex-col gap-2 justify-between">
                <div className="mx-auto mb-2 text-[12px] md:w-10/12 p-4 outline-1 rounded-2xl shadow-md shadow-sky-300">
                    Fitur ini digunakan untuk <strong>Membuka/Menutup</strong> akses fitur penyimpanan (tombol <Badge className="outline-1 bg-sky-600">Simpan</Badge>) di berbagai pengolahan nilai raport. Tujuannya adalah agar siapapun yang mencoba melakukan pembaruan, hanya bisa dilakukan jika status aksesnya terbuka.
                </div>
                <div className={cn("rounded-2xl shadow-lg shadow-sky-600 p-3 outline-1 flex flex-col items-center justify-between gap-2", dataAkses.editable ? 'shadow-green-500':'shadow-rose-500')}>
                    <div className="text-center">
                            Status: 
                            <div className={cn("text-3xl text-center font-bold", dataAkses.editable ? 'text-green-500':'text-rose-500')}>{dataAkses.editable ? 'Terbuka':'Tertutup'}</div>
                    </div>
                    <div className="text-center text-[12px]">
                        {
                            dataAkses?.editable ? (`Artinya setiap tombol simpan di fitur pengolahan akan muncul, siapapun yang mengaksesnya mempengaruhi perubahan data raport`):(`Artinya setiap tombol simpan di fitur pengolahan TIDAK muncul, tidak ada proses pembaruan/update data Raport. Fitur Buku Induk bisa diakses`)
                        }
                    </div>
                    <ButtonCommitAwesome disabled={state.isSubmitting} labelButton={state.isSubmitting? '..sedang update':dataAkses.editable?'Tutup Akses':'Buka Akses'} className="px-4 py-1" onClick={onSubmit}>
                        {
                            state.isSubmitting ? (
                                <Loader size={12} className="animate-spin"/>
                            ):
                            (
                                <KeySquareIcon size={12}/>
                            )
                        }
                    </ButtonCommitAwesome>
                </div>

            </div>
            
        </div>    
    )
}