import ButtonCommitAwesome from "~/components/button-awesome/commit-button"
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import type { KoleksiDataSubTemaKokurikuler, KoleksiTemaKokurikuler } from "~/domain/kokurikuller/koleksi-kokurikuler-sekolah"
import getFaseByRombel from "~/lib/get-fase-by-rombel"
import {useImmer} from 'use-immer';
import DtoKelompokokurikuler from "~/dtos/dto-kokurikuler-kelompok-kokurikuler"
import { schemaKelompokKokurikulerSheet, type KelompokKokurikulerSheetType } from "~/types/kokurikuler/kelompok-kokurikuler-type"
import { useAppSelector } from "~/context-reduct/hook"
import { useCrudKelompokKokurikuler } from "~/controllers/kokurikuler/crud/crud-kelompok-kokurikuler"
import { Loader } from "lucide-react"
import { useCallback, useEffect } from "react"
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store"
import type { KokurikulerTemaSheetType } from "~/types/kokurikuler/kokurikuler-tema-sheet-type"
import {toast} from 'sonner';
import { ShowToasterError, ShowToasterSuccess } from "~/lib/toaster"
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector"

type Props = {
    rombel:string
    tema?: KoleksiTemaKokurikuler,
}
export default function KelompokKokurikulerPage({tema, rombel}:Props){
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)
    const {state, actions} = useCrudKelompokKokurikuler();
    const currentUser = useAppSelector(state=>state.auth.user)
    const namaFase = getFaseByRombel(rombel)
    const dataSubTema = tema?.dataSubTema.filter(s=>s.fase === namaFase);
    //const dataSubTema: KoleksiDataSubTemaKokurikuler[] | undefined
    const [data, setData] = useImmer<KoleksiDataSubTemaKokurikuler[]>(dataSubTema ?? []);
    const handleChange = (iTema:number, iJenis:number, iKegiatan:number, checked:boolean)=>{
        setData(draft=>{
            const kegiatan = draft[iTema]?.data_jenis_kegiatan[iJenis]?.data_kegiatan[iKegiatan];
            if (!kegiatan) return;

            const indexRombel = kegiatan.member_rombel.indexOf(rombel);
            if (checked && indexRombel === -1) {
                kegiatan.member_rombel.push(rombel);
            } else if (!checked && indexRombel !== -1) {
                kegiatan.member_rombel.splice(indexRombel, 1);
            }
        });
    }
    useEffect(()=>{
        const updateData = tema?.dataSubTema.filter(s=>s.fase === namaFase) ?? [];
        setData(updateData);
    }, [rombel, tema?.dataSubTema])
    
    const onSubmit = useCallback(async()=>{

        if (!currentUser) {
            throw new Error("Pengguna aktif diperlukan untuk menyimpan kelompok kokurikuler.");
        }
        const konfirmasi = confirm('Anda yakin menyimpan ini?');
        if(!konfirmasi){
            ShowToasterSuccess('Anda membatalkan proses pengupdaten kegiatan');
            return;
        }
        const dto:KelompokKokurikulerSheetType[] = DtoKelompokokurikuler.arrayFromKoleksiDataSubTemaKokurikulerToKelompokKokurikulerSheetType(data, currentUser);
        console.log({dto})
        const currentRombelAja = dto.filter(s=>s.rombel === rombel)
        const param = {data:currentRombelAja, schema:schemaKelompokKokurikulerSheet}
        const request = actions.update(param).then(async(dataRespon)=>{
            if(!dataRespon.success){
                throw new Error('Gagal mengupdate data kegiatan kokurikuler, ' + dataRespon.message);
            }
            if(!dataRespon.detailResponse){
                throw new Error('Gagal pada sisi tab, '+ dataRespon.message);
            }
            const {success, data:dataAPi, detailResponse} = dataRespon;
            const realData = Array.isArray(dataAPi)? dataAPi: [dataAPi];
            await DispatchingResponseToStore(success, realData  as KelompokKokurikulerSheetType[], detailResponse);
            return dataRespon
        }).catch(er=> er);

        toast.promise(request, {
            loading:'sedang memgupdate data kegiatan kokurikuler di kelas Anda',
            success: 'Berhasil mengupdate data kegiatan pada kokurikuler di kelas Anda',
            error:(err)=>'Opus, '+String(err)
        })



    },[data, rombel])
    return (
        <div className="p-1 relative">
            <div className="p-1 min-h-dvh">
                <h3 className="text-2xl mb-0 font-extrabold text-center uppercase">Setting Kelompok Kokurikuler</h3>
                <h4 className="text-xl mb-7 font-extrabold text-center">"{tema?.tema || ' ... '}"</h4>
                <TableWithScrolling>
                    <thead>
                        <TRowEdura>
                            <ThEdura>No</ThEdura>
                            <ThEdura>fase</ThEdura>
                            <ThEdura>Tema</ThEdura>
                            <ThEdura>Judul Kegiatan</ThEdura>
                            <ThEdura>Nama Kegiatan</ThEdura>
                            <ThEdura>Tujuan Akhir Kegiatan</ThEdura>
                            <ThEdura>Pilih</ThEdura>
                        </TRowEdura>
                    </thead>
                    <tbody>
                        {
                            data.length === 0 && (
                                <TRowEdura>
                                    <TdEdura colSpan={7} className="text-center">Belum ada data</TdEdura>
                                </TRowEdura>
                            )
                        }
                        {
                            data?.map((subtema, iTema)=>
                                subtema.data_jenis_kegiatan.map((jenisKegiatan, iJenis)=>
                                    jenisKegiatan.data_kegiatan.map((kegiatan, iKegiatan)=>
                                        <TRowEdura key={subtema.tema+'_'+iJenis+'_'+iKegiatan}>
                                            {
                                                iJenis === 0 && iKegiatan == 0 && (
                                                    <>
                                                        <TdEdura className="text-wrap" rowSpan={subtema.data_jenis_kegiatan.length + jenisKegiatan.data_kegiatan.length-1}>{iTema+1}</TdEdura>
                                                        <TdEdura className="text-wrap" rowSpan={subtema.data_jenis_kegiatan.length + jenisKegiatan.data_kegiatan.length-1}>{subtema.fase}</TdEdura>
                                                        <TdEdura className="text-wrap" rowSpan={subtema.data_jenis_kegiatan.length + jenisKegiatan.data_kegiatan.length-1}>{subtema.subtema}</TdEdura>
                                                    </>

                                                )
                                            }
                                            {
                                                iKegiatan === 0 && (
                                                    <TdEdura className="text-wrap" rowSpan={jenisKegiatan.data_kegiatan.length}>{jenisKegiatan.jenis_kegiatan}</TdEdura>
                                                )
                                            }
                                            <TdEdura className="text-wrap">[{kegiatan.idbaris_kegiatan}] {kegiatan.nama_kegiatan}
                                                
                                            </TdEdura>
                                            <TdEdura className="text-wrap">
                                                {kegiatan.tujuan_akhir_kegiatan}
                                                 {
                                                    kegiatan.data_profil_lulusan.length > 0  && (
                                                        <ol className="list-disc list-outside ps-4">
                                                            {
                                                                kegiatan.data_profil_lulusan.map((dimensi, iDimensi)=>
                                                                    <li className="list-item" key={dimensi.dimensi+''+iDimensi}>
                                                                        <span className="font-bold">{dimensi.dimensi}</span>
                                                                        {
                                                                            dimensi.dataSubDimensi.length > 0 && (
                                                                                <ol className="list-disc ps-4">
                                                                                    {
                                                                                        dimensi.dataSubDimensi.map((sub, iSub)=>
                                                                                            <li className="list-item" key={sub.subdimensi+''+iSub+"iD"+iDimensi}>{sub.subdimensi}</li>
                                                                                        )
                                                                                    }
                                                                                </ol>
                                                                            )
                                                                        }
                                                                        
                                                                    </li>
                                                                )

                                                            }

                                                        </ol>
                                                    )
                                                }
                                            </TdEdura>
                                            <TdEdura className="text-center">
                                                <input 
                                                    type="checkbox"
                                                    disabled={state.isSubmitting}
                                                    checked={kegiatan.member_rombel.includes(rombel)}
                                                    onChange={event=>handleChange(iTema, iJenis, iKegiatan, event.currentTarget.checked)}

                                                />
                                            </TdEdura>
                                        </TRowEdura>
                                    )
                                )
                            )
                        }
                    </tbody>
                </TableWithScrolling>
            </div>
            {
                aksesSimpan.editable && (
                    <div className="sticky bottom-0 bg-linear-to-b from-sky-600 to-sky-300 rounded-t-2xl p-4 text-center">
                        {
                            data.length > 0 && (
                                    <ButtonCommitAwesome disabled={state.isSubmitting} className="px-4 py-0 text-[12px] mx-auto" labelButton="Simpan" onClick={onSubmit}>
                                        {
                                            state.isSubmitting && <Loader className="animate-spin self-center" size={12}/>
                                        }
                                    </ButtonCommitAwesome>

                            )
                        }
                    </div>

                )
            }

            
        </div>
    )
}