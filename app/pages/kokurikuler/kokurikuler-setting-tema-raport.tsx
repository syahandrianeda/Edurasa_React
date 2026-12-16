import { Grid, Settings } from "lucide-react"
import { useCallback, useMemo } from "react"
import ButtonCommitAwesome from "~/components/button-awesome/commit-button"
import { useModal } from "~/components/modals/modal-provider"
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import type { DataEditProfilLulusanDiKokurikulerKegiatanType } from "~/controllers/kokurikuler/modal/ModalEditProfilLulusanDiKegiatan"
import type { DataSubTemaDanKegiatanKokurikuler, DataTemaSubtemaDanKegiatanKokurikulerType, KegiatanKokurikulerType } from "~/domain/kokurikuller/DataTemaSubtemaDanKegiatanType"
import mainKokurikulerTema from "~/domain/kokurikuller/main-kokurikuler-tema"
import getFaseByRombel from "~/lib/get-fase-by-rombel"
import type { DataKokurikulerAppType, DataKokurikulerSheetType } from "~/types/kokurikuler/data-kokurikuler-sheet-type"
import type { KokurikulerKegiatanAppType, KokurikulerKegiatanSheetType } from "~/types/kokurikuler/kokurikuler-kegiatan-sheet-type"
import type { ProfilLulusanAppType } from "~/types/kokurikuler/profil-lulusan-sheet-type"

type Props = {
    tapel: string,
    // kokurikuler_kegiatan: KokurikulerKegiatanSheetType[],
    profilLulusan: ProfilLulusanAppType[]
    rombel: string,
    // data_kokurikuler: DataKokurikulerAppType[],
    dataTema?:DataTemaSubtemaDanKegiatanKokurikulerType

}
export default function KokurikulerSettingTemaRaportPage({tapel, profilLulusan, rombel, dataTema}:Props){
    const namaFase = getFaseByRombel(rombel);
    const {actions} = useModal<DataEditProfilLulusanDiKokurikulerKegiatanType>()
    
    const dataSubTema = dataTema?.dataSubtema.filter(s=>s.fase === namaFase);
    const handleModal = useCallback((subtema: DataSubTemaDanKegiatanKokurikuler, itemKegiatan: KegiatanKokurikulerType)=>{
        actions.open('EDIT PROFIL LULUSAN DI KEGIATAN', {subtema, itemKegiatan, profilLulusan})
    }, [profilLulusan]);

    return (
        <div className="p-1 relative">
            <div className="p-1">
                <h3 className="text-2xl font-extrabold uppercase text-center mb-0">Tema dan Kegiatan Kokurikuler</h3>
                <h4 className="text-xl font-extrabold uppercase text-center mb-0">{tapel}</h4>
                <h4 className="text-xl font-extrabold uppercase text-center mb-0">Tema Umum: {dataTema?.tema}</h4>
                <h4 className="text-xl font-extrabold uppercase text-center mb-7">Fase {namaFase}</h4>
                <TableWithScrolling>
                    <thead>
                        <TRowEdura>
                            <ThEdura>No</ThEdura>
                            <ThEdura>Fase</ThEdura>
                            <ThEdura>Tema</ThEdura>
                            <ThEdura>Judul Kegiatan</ThEdura>
                            <ThEdura>nama Kegiatan</ThEdura>
                            <ThEdura>Tujuan Akhir Kegiatan</ThEdura>
                            <ThEdura>Dimensi Lulusan</ThEdura>
                            <ThEdura className="text-wrap">Profil Lulusan</ThEdura>
                        </TRowEdura>
                    </thead>
                    <tbody>
                        {
                            dataSubTema?.map((subtema, iSub)=>
                                subtema.jenis_kegiatan.map((kegiatan,iKegiatan)=>
                                    kegiatan.dataKegiatan.map((itemKegiatan, iItem)=>
                                        <TRowEdura key={subtema.subtema_id+""+iSub+''+iKegiatan+''+iItem}>
                                            {
                                                iItem === 0 && iKegiatan === 0 && (
                                                    <>
                                                        <TdEdura rowSpan={kegiatan.dataKegiatan.length+subtema.jenis_kegiatan.length-1}>{iSub+1}</TdEdura>
                                                        <TdEdura className="text-wrap" rowSpan={kegiatan.dataKegiatan.length+subtema.jenis_kegiatan.length-1}>{subtema.fase}</TdEdura>
                                                        <TdEdura className="text-wrap" rowSpan={kegiatan.dataKegiatan.length+subtema.jenis_kegiatan.length-1}>{subtema.subtema}</TdEdura>
                                                    </>

                                                )

                                            }
                                            {
                                                iItem === 0 && (
                                                    <TdEdura className="text-wrap" rowSpan={kegiatan.dataKegiatan.length}>{kegiatan.jenis_kegiatan}</TdEdura>
                                                )
                                            }
                                            <TdEdura className="text-wrap">[{itemKegiatan.idbaris}] {itemKegiatan.nama_kegiatan}</TdEdura>
                                            <TdEdura className="text-wrap">{itemKegiatan.tujuan_akhir_kegiatan}</TdEdura>
                                            <TdEdura className="text-wrap min-w-48">
                                                {
                                                    itemKegiatan.profil_lulusan.length > 0  && (
                                                        <ol className="list-disc list-outside ps-4">
                                                            {
                                                                itemKegiatan.profil_lulusan.map((dimensi, iDimensi)=>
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
                                            <TdEdura>
                                                <ButtonCommitAwesome 
                                                    labelButton="" 
                                                    className="ps-1.5 pe-0 py-0 mx-auto" 
                                                    onClick={()=>handleModal(subtema, itemKegiatan)}>
                                                    <Settings size={12}/>
                                                </ButtonCommitAwesome></TdEdura>
                                        </TRowEdura>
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