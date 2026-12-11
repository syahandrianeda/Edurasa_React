import type { EkskrakurikurikulerDataType, EkskulAppType } from "~/domain/ekstrakurikuler/ekstrakurikuler-type"
import TableOlahEkskul from "./compt-olah-ekskul/tabel-olah-ekskul"
import ButtonSaveAwesome from "~/components/button-awesome/save-button"
import { useEffect, useState } from "react"
import { SelectionNavigator } from "~/components/selects/selection-navigator"
import { useImmer } from "use-immer"
import BadgeSourceSetting from "./comp/badge-source-setting"
import { isEqualArrayObject } from "~/lib/isEqualArrayObject"
import DtoNilaiEkskul from "~/dtos/dto-nilai-ekskul"
import { ShowToasterError } from "~/lib/toaster";
import {toast} from 'sonner';
import { useCrudNilaiRaport } from "~/controllers/raport/crud/crud-nilai-raport"
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store"
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type"
import { Loader } from "lucide-react";
import { schemaNilaiRaport } from "~/domain/enloaded/schema-sheet/schema-sheet-nilai-raport"

type Props = {
    initialDataEkskul:EkskrakurikurikulerDataType[],
    options: EkskulAppType[],
    rombel: string
}
export default function AnggotaEkstrakurikulerPage({initialDataEkskul, options, rombel}:Props){
    const {actions, state} = useCrudNilaiRaport()
    const [ekskulSelected, setEkskulSelected] = useState<EkskulAppType>();
    const [data, setData] = useImmer<EkskrakurikurikulerDataType[]>(initialDataEkskul);

        useEffect(()=>{
            setData(initialDataEkskul);
        },[initialDataEkskul, rombel]);
        console.log({initialDataEkskul, data})
        
    const statusSaveServer = data.every(s=>s.idbaris !==0) && isEqualArrayObject(initialDataEkskul, data) && data.some(s=>s.nilaiEkskul.length !== 0);
    const onSubmit = async()=>{
        
        const konfirmasi = confirm('Anda yakin akan menyimpan daftar anggota ekstrakurikuler ini?');
        if(!konfirmasi){
            ShowToasterError('Membatalkan pengupdate-an');
            return;
        }
        
        const dto = DtoNilaiEkskul.arrayFromEkstrakurikulerDataToSheet(data);
        
        const schema= {
            idbaris:'number',
            idsiswa: 'number',
            EKSKUL_1_NAMA:'text',
            EKSKUL_2_NAMA:'text',
            EKSKUL_3_NAMA:'text',
            EKSKUL_1_NILAI:'text',
            EKSKUL_2_NILAI:'text',
            EKSKUL_3_NILAI:'text',
            EKSKUL_1_KETERANGAN:'text',
            EKSKUL_2_KETERANGAN:'text',
            EKSKUL_3_KETERANGAN:'text',
        }
        toast.promise(
            actions.update({data:dto, rombel, schema:schemaNilaiRaport}),{
                loading:'Sedang mengupdate anggota eksrakurikuler',
                success:(dataRespon)=>{
                    if(!dataRespon.success){
                        return 'Gagal mengupdate data, lihat pesan error di console'
                    }
                    const {success, data, detailResponse} = dataRespon;
                    DispatchingResponseToStore(success, data as NilaiRaportSheetType[], detailResponse!)
                    return 'Berhasil mengupdate anggota eksrakurikuler';
                }
            }
        )
        
        
    }
    return (
        <div className="p-1 relative">
            <BadgeSourceSetting isFromServer={statusSaveServer} className="sticky top-14 z-50"/>
            <div className="p-1 min-h-dvh">
                <h3 className="text-2xl mb-0 font-extrabold uppercase text-center">Pengaturan Anggota</h3>
                <h4 className="text-xl mb-0 font-extrabold uppercase text-center"> Ekstrakurikuler {ekskulSelected?.nama ?? ('Pilih Ekstrakurikuler dulu')}</h4>
                <h4 className="text-lg mb-7 font-extrabold uppercase text-center">Kelas {rombel}</h4>
                <div className="text-[10px] p-2 border rounded-2xl my-2 md:w-2/3 mx-auto">
                    <ol className="list-disc list-outside ps-6">
                        <li>Silakan pilih nama ekstrakurikuler yang akan didaftarkan anggotanya</li>
                        <li>Pilih siswa untuk menjadi anggota pada masing-masing ekstrakurikuler</li>
                        <li>Tiap siswa hanya dibatasi mengikuti paling banyak 3 ekstrakurikuler, Anda tidak bisa menambahkan ekstrakurikuler lagi pada siswa tersebut</li>
                        <li>Setelah menilih anggota untuk tiap ekstrakurikuler, Anda bisa menyimapnnay ke server (tanpa harus simpan server tiap menambahkan anggota)</li>
                    </ol>
                </div>
                <TableOlahEkskul isSubmitting={state.isSubmitting} data={data} updateData={setData} ekskul_name={ekskulSelected?.nama ?? ''}/>
            </div>
            <div className="border print:hidden z-50 sticky bottom-0 flex flex-row justify-evenly items-center rounded-t-xl p-2 bg-linear-to-b from-sky-400 via-rose-200 to-purple-500 gap-2">
                <SelectionNavigator
                    options={options}
                    value={ekskulSelected}
                    getLabel={(item)=>item?.nama ?? ''}
                    getValue={(item)=>item?.nama ?? ''}
                    onValueChange={setEkskulSelected}
                />
                <ButtonSaveAwesome disabled={state.isSubmitting} labelButton="Simpan" className="px-4 py-0" onClick={onSubmit}>
                    {
                        state.isSubmitting && <Loader size={8} className="animate-spin"/>
                    }
                </ButtonSaveAwesome>
            </div>

        </div>
    )
}