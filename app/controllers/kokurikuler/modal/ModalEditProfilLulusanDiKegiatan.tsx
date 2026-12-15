import { useImmer } from "use-immer"
import { useCallback, useMemo, type ChangeEvent } from "react"
import { useModal } from "~/components/modals/modal-provider"
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import { useAppSelector } from "~/context-reduct/hook"
import type { DataSubTemaDanKegiatanKokurikuler, KegiatanKokurikulerType } from "~/domain/kokurikuller/DataTemaSubtemaDanKegiatanType"
import getOrCreateMap from "~/lib/getOrCreateMapper"
import type { UserFriends, UserPtk } from "~/types"
import type { ProfilLulusanAppType, ProfilLulusanSheetType } from "~/types/kokurikuler/profil-lulusan-sheet-type"
import { ModalFooterEdura } from "~/components/modals/modal-components";
import { schemaDataKokurikulerSheet, type DataKokurikulerAppType, type DataKokurikulerSheetType } from "~/types/kokurikuler/data-kokurikuler-sheet-type"
import DtoKokurikulerData from "~/dtos/dto-kokurikuler-data"
import ButtonSaveAwesome from "~/components/button-awesome/save-button"
import { useCrudDataKokurikuler } from "../crud/crud-data-kokurikuler"
import { Loader } from "lucide-react"
import { ShowToasterSuccess } from "~/lib/toaster"
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store";
import {toast} from 'sonner';

export type DataEditProfilLulusanDiKokurikulerKegiatanType = {
    subtema: DataSubTemaDanKegiatanKokurikuler, 
    itemKegiatan: KegiatanKokurikulerType
    profilLulusan: ProfilLulusanAppType[]
}

type DataSubDimensiChange = ProfilLulusanSheetType & {
    hasChecked:boolean,
    byUser_id: number|null,
    user:UserFriends|null,
    data_kokurikuler_id: number|null,
    disabledCurrentUser:boolean,

}
type ProfilLulusanHasChangeCurrentUser = Omit<ProfilLulusanAppType,"dataSubDimensi"> & {
    dataSubDimensi : DataSubDimensiChange[]
}

export default function ModalEditProfilLulusanDiKegiatan(){
    const userAktif = useAppSelector(state=>state.auth.user);
    const {state, actions} = useModal<DataEditProfilLulusanDiKokurikulerKegiatanType>();
    const {state:stateApi, actions:api} = useCrudDataKokurikuler();

    if(!userAktif || !state.payload) return;

    const {subtema, itemKegiatan, profilLulusan} = state.payload;
    const currentUser = userAktif.id;
    const currentJenisKegiatan = subtema.jenis_kegiatan.find(s=>s.dataKegiatan.some(s=>s.idbaris === itemKegiatan.idbaris))!
    const {idbaris:idbaris_kegiatan, nama_kegiatan, tujuan_akhir_kegiatan } = itemKegiatan;
    const {jenis_kegiatan, dataKegiatan } =  currentJenisKegiatan
    
    const isSelectedHistoryByUser = useCallback((par:number) =>{
    const result = new Map<number, {
                                        isoWnCurrentuser:boolean, 
                                        disabledEditedByCurrentUser:boolean,
                                        user?:UserFriends, 
                                        profilLulusanThisUserSelected:ProfilLulusanAppType[],
                                        data_kokurikuler_id: number|null
                                    }>();
        for(const pfByUser of itemKegiatan.profil_lulusan_byUser){
            const {user, data_kokurikuler_id, subdimensi_id, profil_lulusan_user} = pfByUser;
            const findUser = ''
            const isoWnCurrentuser = user?.id === currentUser;
            const disabledEditedByCurrentUser = !isoWnCurrentuser && Boolean(user); 
            for(const inThisPfId of profil_lulusan_user){
                const {dimensi, kode_dimensi, dataSubDimensi} = inThisPfId
                for(const subDimensi of dataSubDimensi){
                    const {idbaris, dimensi, subdimensi, kode_dimensi, kode_subdimens, fokus_capaian} = subDimensi;
                    const currentPfuser = getOrCreateMap(result, idbaris, ()=>(
                        {
                            isoWnCurrentuser,
                            disabledEditedByCurrentUser,
                            user,
                            profilLulusanThisUserSelected: [],
                            data_kokurikuler_id
                        }
                    ));

                    currentPfuser.profilLulusanThisUserSelected.push(inThisPfId)
                }
            }
        }

        return result.get(par)
        
    },[itemKegiatan,  currentUser]);

    const dataProfileWithDataKokurikuler:ProfilLulusanHasChangeCurrentUser[] = useMemo(()=>{
        return profilLulusan.map(pf=>{
            const {dataSubDimensi:source} = pf;
            const dataSubDimensi = source.map(itemSubdimensi=>{
                const hastory = isSelectedHistoryByUser(itemSubdimensi.idbaris);
                const hasChecked = Boolean(hastory?.user) || false;
                const byUser_id = hastory?.user?.id ?? null;
                const user = hastory?.user || null;
                const data_kokurikuler_id = hastory?.data_kokurikuler_id ?? null;
                const disabledCurrentUser = hastory?.disabledEditedByCurrentUser || false;

                return {
                    ...itemSubdimensi,
                    hasChecked,
                    byUser_id,
                    user,
                    data_kokurikuler_id,
                    disabledCurrentUser
                }
            })
            return {
                ...pf,
                dataSubDimensi

            }
        });
    },[isSelectedHistoryByUser, profilLulusan])

    const [dataOlah, setDataOlah] = useImmer<ProfilLulusanHasChangeCurrentUser[]>(dataProfileWithDataKokurikuler)
    
    const handleChange = (e:ChangeEvent<HTMLInputElement>, idbarisPf:number)=>{
        const {checked} = e.currentTarget;
        setDataOlah(draft=>{
            for(const profil of draft){
                const subdimensi = profil.dataSubDimensi.find(item=>item.idbaris === idbarisPf);
                if(!subdimensi) continue;
                const hasData = subdimensi.data_kokurikuler_id
                subdimensi.hasChecked = checked;


                if(checked  ){
                    if(!hasData){
                        subdimensi.byUser_id = currentUser;
                        subdimensi.user = userAktif

                    }
                }else{
                    if(!hasData){
                        subdimensi.byUser_id = null;
                        subdimensi.user = null
                    }
                }
               
                return;
            }
        })
    }
    const onSubmit = useCallback(async()=>{
        const konfirmasi = confirm('Anda yakin?');
        if(!konfirmasi){
            ShowToasterSuccess('Anda membatalkan perintah simpan')
            // actions.close()
            return;
        }
        const dataLamaEdited = dataOlah.filter(s=>s.dataSubDimensi.some(s=>s.byUser_id === currentUser)).map(m=>({...m, dataSubDimensi:m.dataSubDimensi.filter(s=>s.byUser_id === currentUser && Boolean(s.data_kokurikuler_id))}))
        const dataBaruEdited = dataOlah.filter(s=>s.dataSubDimensi.some(s=>s.byUser_id === currentUser)).map(m=>({...m, dataSubDimensi:m.dataSubDimensi.filter(s=>s.byUser_id === currentUser && !Boolean(s.data_kokurikuler_id))}))
        const kolesiIdBaru = dataBaruEdited.flatMap(m=>m.dataSubDimensi.filter(s=>s.hasChecked).map(s=>s.idbaris));
        const koleksiIdLamaEdited = new Map<number, {idbaris:number, profil_lulusan_id:number[]}>();
        for(const itemLama of dataLamaEdited){
            const {dataSubDimensi, dimensi, kode_dimensi} = itemLama;
            for(const itemProfilLulusan of dataSubDimensi){
                const {idbaris, hasChecked, data_kokurikuler_id} = itemProfilLulusan;
                const currentMapIdbarisData = getOrCreateMap(koleksiIdLamaEdited, data_kokurikuler_id, ()=>({
                    idbaris: data_kokurikuler_id || 0,
                    profil_lulusan_id: []
                }));
                if(hasChecked){
                    currentMapIdbarisData.profil_lulusan_id.push(idbaris);
                }
            }
        };
        
        const dataIdLama= Array.from(koleksiIdLamaEdited.values());

        const arrayObjekBaru:DataKokurikulerAppType[]  = [
            {
                idbaris:0,
                profil_lulusan_id:kolesiIdBaru,
                user_id: userAktif.id,
                idbaris_kegiatan,
                idbaris_tema: subtema.subtema_id,
                subtema: subtema.subtema,
                tema: subtema.tema,
                nama_kegiatan, 
                tujuan_akhir_kegiatan,
                jenis_kegiatan,
                fase: subtema.fase,
            }
        ];

        const arrayObjekDataKokurikulerLama:DataKokurikulerAppType[] = dataIdLama.map(m=>{
            
            return {
                ...m,
                user_id: userAktif.id,
                idbaris_kegiatan,
                idbaris_tema: subtema.subtema_id,
                subtema: subtema.subtema,
                tema: subtema.tema,
                nama_kegiatan, 
                tujuan_akhir_kegiatan,
                jenis_kegiatan,
                fase: subtema.fase,
            }
        });

        const arrayBaruParam = arrayObjekDataKokurikulerLama.concat(arrayObjekBaru);
        const dto = DtoKokurikulerData.arrayFromAppToSheet(arrayBaruParam)
        console.log({arrayBaruParam,dto})
        // console.log({dataOlah, dataChangeByCurrentUser, itemKegiatan, subtema, dataBaruEdited,dataLamaEdited});
        const requeset = api.update({data:dto, schema:schemaDataKokurikulerSheet}).then(async(dataRespon)=>{
            if(!dataRespon.success){
                throw new Error('Gagal mengupdate data, '+ dataRespon?.message)
            }

            if(!dataRespon.detailResponse){
                throw new Error('Database bermasalah, periksa sumber spreadsheet: '+ dataRespon?.message);
            }
            const {success, data, detailResponse} = dataRespon;

            await DispatchingResponseToStore(success, data as DataKokurikulerSheetType[], detailResponse);
            
            actions.close();

            return dataRespon
        }).catch(er=>{
            throw er
        });

        toast.promise(requeset, {
            loading: 'Sedang mengupdate data Profil Lulusan di kegiatan ' + itemKegiatan.nama_kegiatan,
            success: 'Berhasil mengupdate data',
            error: (er) => er
        })
    
    },[
        dataOlah, itemKegiatan, subtema, currentUser
    ])
    return (
        <>
            <div className="p-2 border h-[calc(100%-8rem)] bg-white dark:text-black overflow-y-auto scrol-h-custom">
                <h4 className="text-center font-extrabold uppercase text-xl mb-0">Pengaturan Dimensi Lulusan (Profil Lulusan)</h4>
                <h4 className="text-center font-extrabold uppercase text-xl mb-5">Tema: {subtema.subtema}</h4>
                
                <div className="mb-1 leading-none text-[12px]">Nama Kegiatan: 
                    <p className="font-bold">{itemKegiatan.nama_kegiatan}</p>
                </div>
                <div className="mb-2 leading-none text-[12px]">Tujuan Akhir Kegiatan: <p className="font-bold">{itemKegiatan.tujuan_akhir_kegiatan}</p></div>
                <TableWithScrolling inModal={true} className="w-10/12 mx-auto">
                    <thead>
                        <TRowEdura>
                            <ThEdura>No.</ThEdura>
                            <ThEdura>Dimensi Lulusan</ThEdura>
                            <ThEdura>Subdimensi Lulusan</ThEdura>
                            <ThEdura>Pilih</ThEdura>
                            <ThEdura>Oleh</ThEdura>
                        </TRowEdura>
                    </thead>
                    <tbody>
                        {
                            dataOlah.map((pl, iPl)=>
                                pl.dataSubDimensi.map((sd, iSd)=>
                                    <TRowEdura key={pl.dimensi+''+iPl+''+iSd}>
                                        {
                                            iSd === 0 && (
                                                <>
                                                    <TdEdura rowSpan={pl.dataSubDimensi.length} className="text-center">{iPl+1}</TdEdura>
                                                    <TdEdura rowSpan={pl.dataSubDimensi.length}  className="text-wrap">{pl.dimensi}</TdEdura>
                                                </>
                                            )
                                        }
                                        {

                                        }
                                        <TdEdura className="text-wrap">{sd.subdimensi}</TdEdura>
                                        <TdEdura className="text-center">
                                            <input 
                                                type="checkbox" 
                                                checked={sd.hasChecked}
                                                disabled={sd.disabledCurrentUser || stateApi.isSubmitting}
                                                onChange={(e)=>handleChange(e, sd.idbaris)}
                                                />
                                        </TdEdura>
                                        <TdEdura>{sd.user?.name}</TdEdura>
                                    </TRowEdura>
                                )
                            )
                        }
                    </tbody>
                </TableWithScrolling>


            </div>
            <ModalFooterEdura>
                <ButtonSaveAwesome disabled={stateApi.isSubmitting} labelButton="Simpan" className="px-4 py-0" onClick={onSubmit}>
                    {
                        stateApi.isSubmitting && (
                            <Loader className="animate-spin self-center" size={12}/>
                        )
                    }
                </ButtonSaveAwesome>
            </ModalFooterEdura>
        </>
    )
}