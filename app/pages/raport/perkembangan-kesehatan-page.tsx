import { LoaderCircle } from "lucide-react"
import { useCallback, useEffect } from "react";
import { useImmer } from "use-immer"
import ButtonSaveAwesome from "~/components/button-awesome/save-button"
import { useCrudNilaiRaport } from "~/controllers/raport/crud/crud-nilai-raport"
import type { NilaiRaportAppType, NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";
import TablePerkebanganKesehatan from "./kesehatan/tapel-perkembangan-ksesehatan";
import BadgeSourceSetting from "./comp/badge-source-setting";
import { isEqualArrayObject } from "~/lib/isEqualArrayObject";
import { ShowToasterError } from "~/lib/toaster";
import DtoNilaiRiwayatKesehatan from "~/dtos/dto-nilai-riwayat-kesehatan";
import {toast} from 'sonner';
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store";
import { schemaNilaiRaport } from "~/domain/enloaded/schema-sheet/schema-sheet-nilai-raport";
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector";
import { useAppSelector } from "~/context-reduct/hook";
type Props = {
    data: Pick<NilaiRaportAppType, "idbaris"|"idsiswa"|"namasiswa"|"dataKesehatan">[],
    rombel: string
}
export default function PerkembanganKesehatanPage({data, rombel}:Props){
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)
    const {state, actions} = useCrudNilaiRaport();
    const [kesehatan, setKesehatan] = useImmer<Pick<NilaiRaportAppType, "idbaris"|"idsiswa"|"namasiswa"|"dataKesehatan">[]>(data)

    useEffect(()=>{
        setKesehatan(data);
    } ,[data, setKesehatan]);

    
    const onSubmit = useCallback(()=>{
        const konfirmasi = confirm(`Anda yakin akan menyimpan data kesehatan seluruh siswa ini?`);
        
        if(!konfirmasi) {
            ShowToasterError('Submit dibatalkan');
            return;
        }
        const dto = DtoNilaiRiwayatKesehatan.arrayFromRaportAppTypNilaiRaportSheetType(kesehatan)
         
        toast.promise(
            actions.update({data:dto, rombel, schema:schemaNilaiRaport}),{
                loading:'Sedang mengupdate riwayat kesehatan',
                success:(dataRespon)=>{
                    if(!dataRespon.success){
                        console.log({dataRespon})
                        return 'Gagal mengupdate data, lihat pesan error di console'
                    }
                    const {success, data, detailResponse} = dataRespon;
                    DispatchingResponseToStore(success, data as NilaiRaportSheetType[], detailResponse!)
                    return 'Berhasil memperbarui data riwayat kesehatan';
                }
            }
        )
    },[kesehatan, actions])
    const statusSaveServer = kesehatan.every(s=>s.idbaris !== 0) && isEqualArrayObject(kesehatan, data) ;
    
    return (
        <div className="p-1 relative">
            <BadgeSourceSetting isFromServer={statusSaveServer} className="sticky top-14 z-50"/>
            <div className="min-h-dvh mb-7">
                <h3 className="text-2xl mb-0 text-center uppercase font-extrabold">Riwayat Kesehatan</h3>
                <h3 className="text-xl mb-7 text-center uppercase font-extrabold">Kelas {rombel}</h3>
                <TablePerkebanganKesehatan data={kesehatan} setData={setKesehatan} isSubmitting={state.isSubmitting}/>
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