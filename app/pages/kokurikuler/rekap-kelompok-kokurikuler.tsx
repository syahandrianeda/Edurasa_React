import ButtonCommitAwesome from "~/components/button-awesome/commit-button"
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import type { KoleksiDataSubTemaKokurikuler, KoleksiTemaKokurikuler } from "~/domain/kokurikuller/koleksi-kokurikuler-sekolah"
import getFaseByRombel from "~/lib/get-fase-by-rombel"
import {useImmer} from 'use-immer';
import DtoKelompokokurikuler from "~/dtos/dto-kokurikuler-kelompok-kokurikuler"
import { schemaKelompokKokurikulerSheet, type KelompokKokurikulerAppType, type KelompokKokurikulerSheetType } from "~/types/kokurikuler/kelompok-kokurikuler-type"
import { useAppSelector } from "~/context-reduct/hook"
import { useCrudKelompokKokurikuler } from "~/controllers/kokurikuler/crud/crud-kelompok-kokurikuler"
import { Loader } from "lucide-react"
import { useCallback, useEffect } from "react"
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store"
import type { KokurikulerTemaSheetType } from "~/types/kokurikuler/kokurikuler-tema-sheet-type"
import {toast} from 'sonner';
import { ShowToasterError, ShowToasterSuccess } from "~/lib/toaster"

type Props = {
    rombel:string
    tema?: KoleksiTemaKokurikuler,
    dataRekap: (KelompokKokurikulerAppType & { data: KoleksiTemaKokurikuler[]})[]
}
export default function RekapKelompokKokurikulePage({tema, rombel, dataRekap}:Props){
    const {state, actions} = useCrudKelompokKokurikuler();
    const currentUser = useAppSelector(state=>state.auth.user)
    const namaFase = getFaseByRombel(rombel)
    const dataSubTema = tema?.dataSubTema
    //const dataSubTema: KoleksiDataSubTemaKokurikuler[] | undefined
   
    return (
        <div className="p-1 relative">
            <div className="p-1 min-h-dvh">
                <h3 className="text-2xl mb-0 font-extrabold text-center uppercase">Daftar Kelompok Kokurikuler</h3>
                <h4 className="text-xl mb-0 font-extrabold text-center uppercase">"{tema?.tema || ' ... '}"</h4>
                <h4 className="text-xl mb-7 font-extrabold text-center">Refrensi untuk e raport</h4>
                <TableWithScrolling>
                    <thead>
                        <TRowEdura>
                            <ThEdura>No</ThEdura>
                            <ThEdura>Kelas</ThEdura>
                            <ThEdura>Fase</ThEdura>
                            <ThEdura>Tema</ThEdura>
                            <ThEdura>Jenis Kegiatan</ThEdura>
                            <ThEdura>Kegiatan</ThEdura>
                            <ThEdura>Dimensi Lulusan</ThEdura>
                        </TRowEdura>
                    </thead>
                    <tbody>
                        {
                            dataRekap.length === 0 && (
                                <TRowEdura>
                                    <TdEdura colSpan={7} className="text-center">Tidak ada data</TdEdura>
                                </TRowEdura>
                            )
                        }
                        {
                            dataRekap.map((rekap, iRekap)=>
                                rekap.data.map((itemData, iData)=>
                                    itemData.dataSubTema.map((sub, iSub)=>
                                        sub.data_jenis_kegiatan.map((jk, iJk)=>
                                            jk.data_kegiatan.map((kegiatan, ikg)=>
                                                <TRowEdura key={ikg+''+iJk+"_"+iSub+"_"+iData+'_'+iRekap}>
                                                    
                                                    {
                                                        iSub === 0 && iJk === 0 && ikg === 0 && (
                                                            <>
                                                                <TdEdura  className="text-lg font-bold text-center" rowSpan={rekap.data.map(st=>st.dataSubTema.map(jj=>jj.data_jenis_kegiatan.map(kk=>kk.data_kegiatan.length).reduce((a,b)=>a+b)).reduce((a,b)=>a+b)).reduce((a,b)=>a+b)}>{iRekap+1}</TdEdura>
                                                                <TdEdura className="text-lg font-bold text-center" rowSpan={rekap.data.map(st=>st.dataSubTema.map(jj=>jj.data_jenis_kegiatan.map(kk=>kk.data_kegiatan.length).reduce((a,b)=>a+b)).reduce((a,b)=>a+b)).reduce((a,b)=>a+b)}>{rekap.rombel}</TdEdura>
                                                                <TdEdura rowSpan={rekap.data.map(st=>st.dataSubTema.map(jj=>jj.data_jenis_kegiatan.map(kk=>kk.data_kegiatan.length).reduce((a,b)=>a+b)).reduce((a,b)=>a+b)).reduce((a,b)=>a+b)} className="text-wrap text-lg font-bold text-center">{sub.fase}</TdEdura>
                                                            </>
                                                        )
                                                    }
                                                    {
                                                         iJk === 0 && ikg === 0 && (
                                                            <>
                                                                <TdEdura rowSpan={sub.data_jenis_kegiatan.map(kk=>kk.data_kegiatan.length).reduce((a,b)=>a+b)} className="text-wrap">{sub.subtema}</TdEdura>
                                                            </>
                                                        )
                                                    }
                                                    {
                                                          ikg === 0 && (
                                                             
                                                             <TdEdura rowSpan={jk.data_kegiatan.length} className="text-wrap">{jk.jenis_kegiatan}</TdEdura>
                                                         )
                                                    }
                                                    <TdEdura className="text-wrap">[{kegiatan.idbaris_kegiatan}] {kegiatan.nama_kegiatan}</TdEdura>
                                                    <TdEdura  className="text-wrap text-[10px]">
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
                                                </TRowEdura>
                                            )
                                        )
                                    )
                                )
                            )
                        }
                    </tbody>
                </TableWithScrolling>
            </div>
        </div>
    )
}