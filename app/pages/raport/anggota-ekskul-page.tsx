import type { EkskrakurikurikulerDataType, EkskulAppType } from "~/domain/ekstrakurikuler/ekstrakurikuler-type"
import TableOlahEkskul from "./compt-olah-ekskul/tabel-olah-ekskul"
import ButtonSaveAwesome from "~/components/button-awesome/save-button"
import { useCallback, useEffect, useState } from "react"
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
import { getUniqueKeys } from "~/lib/get-unique-key-in-array-object"
import type { EkstrukurikulerBukuIndukType } from "~/types/buku-induk/buku-induk-sheet-type"
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector"
import { useAppSelector } from "~/context-reduct/hook"

type Props = {
    initialDataEkskul:EkskrakurikurikulerDataType[],
    options: EkskulAppType[],
    rombel: string,
    headerEkskulSheet?:EkstrukurikulerBukuIndukType
}
export default function AnggotaEkstrakurikulerPage({initialDataEkskul, options, headerEkskulSheet, rombel}:Props){
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)
    const {actions, state} = useCrudNilaiRaport()
    const [ekskulSelected, setEkskulSelected] = useState<EkskulAppType>();
    const [data, setData] = useImmer<EkskrakurikurikulerDataType[]>(initialDataEkskul);

        useEffect(()=>{
            setData(initialDataEkskul);
        },[initialDataEkskul, rombel]);
        
    const header = getUniqueKeys(data);
    console.log({header, headerEkskulSheet, data, initialDataEkskul});
    const statusSaveServer = data.every(s=>s.idbaris !==0) && isEqualArrayObject(initialDataEkskul, data) && data.some(s=>s.nilaiEkskul.length !== 0);
    const onSubmit = useCallback(async()=>{
        
        const konfirmasi = confirm('Anda yakin akan menyimpan daftar anggota ekstrakurikuler ini?');
        if(!konfirmasi){
            ShowToasterError('Membatalkan pengupdate-an');
            return;
        }
        
        // const dto = DtoNilaiEkskul.arrayFromEkstrakurikulerDataToSheet(data);
        console.log('onSubmit', {headerEkskulSheet, data})
        const dto = DtoNilaiEkskul.arrayFromOahEkskulToSheet(data, headerEkskulSheet);
       
        toast.promise(
            actions.update({data:dto, rombel, schema:schemaNilaiRaport}),{
                loading:'Sedang mengupdate anggota eksrakurikuler',
                success:(dataRespon)=>{
                    if(!dataRespon.success){
                        return 'Gagal mengupdate data, lihat pesan error di console'
                    }
                    const {success, data, detailResponse} = dataRespon;
                    DispatchingResponseToStore(success, data as NilaiRaportSheetType[], detailResponse!, rombel)
                    return 'Berhasil mengupdate anggota eksrakurikuler';
                }
            }
        )
        
        
    },[headerEkskulSheet, data])
    return (
        <div className="p-1 relative">
            <BadgeSourceSetting isFromServer={statusSaveServer} className="sticky top-14 z-50"/>
            <div className="p-1 min-h-dvh">
                <h3 className="text-2xl mb-0 font-extrabold uppercase text-center">Pengaturan Anggota</h3>
                <h4 className="text-xl mb-0 font-extrabold uppercase text-center"> Ekstrakurikuler {ekskulSelected?.nama ?? ('Pilih Ekstrakurikuler dulu')}</h4>
                <h4 className="text-lg mb-7 font-extrabold uppercase text-center">Kelas {rombel}</h4>
                <details
                        className="group rounded-md border bg-slate-100 mb-7"
                        title="Klik untuk membuka/menutup informasi selengkapnya"
                    >
                        <summary className="flex cursor-pointer list-none items-center gap-3 p-1 [&::-webkit-details-marker]:hidden">
                            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-sky-300/50 text-md font-semibold pb-1">
                                🤔
                            </span>
            
                            <span className="flex-1 text-xs font-medium">Baca Petunjuk (klik ini)</span>
            
                            <span
                                aria-hidden="true"
                                className="text-muted-foreground transition-transform group-open:rotate-180"
                            >
                                🔽
                            </span>
                        </summary>
            
                        <div className="space-y-2 border-t p-1 text-sm leading-normal rounded-b-2xl bg-sky-50">
                            <div className="text-[10px] p-2 border rounded-2xl my-2 md:w-2/3 mx-auto bg-white shadow-md shadow-sky-600">
                                <ol className="list-disc list-outside ps-6">
                                    <li>Silakan pilih nama ekstrakurikuler yang akan didaftarkan anggotanya</li>
                                    <li>Pilih siswa untuk menjadi anggota pada masing-masing ekstrakurikuler</li>
                                    <li>Tiap siswa hanya dibatasi mengikuti paling banyak 3 ekstrakurikuler, Anda tidak bisa menambahkan ekstrakurikuler lagi pada siswa tersebut</li>
                                    <li>Setelah menilih anggota untuk tiap ekstrakurikuler, Anda bisa menyimapnnay ke server (tanpa harus simpan server tiap menambahkan anggota)</li>
                                </ol>
                            </div>
                        </div>
                </details>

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
                {
                    aksesSimpan.editable && (
                        <ButtonSaveAwesome disabled={state.isSubmitting} labelButton="Simpan" className="px-4 py-0" onClick={onSubmit}>
                            {
                                state.isSubmitting && <Loader size={8} className="animate-spin"/>
                            }
                        </ButtonSaveAwesome>

                    )
                }
            </div>

        </div>
    )
}