import type { Updater } from "use-immer"
import { TdEdura, TdEduraFreeze, ThEdura, THEduraFreeze, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import type { DataRekapRaportOlahNilaiView } from "~/domain/raport/types/rekap-raport-olah-nilai-view"
import {
    calculateOlahNilaiRanks,
    calculateOlahNilaiSummary
} from "~/domain/raport/infrastructures/builder/olahNilaiRekapRaportCalculations"
import { cn } from "~/lib/utils"
import type { jp_mapelApp, jp_mapelAppWithKkm } from "~/types/mapel/jp_mapel"
import type { SourceOlahRaport } from "../toolbar/context/olah-nilai-context"
import { useCallback, useMemo, type ChangeEvent } from "react"
import type { ResultRekapFooterOlahNilai } from "~/domain/raport/infrastructures/builder/SummaryOlahNilaiRekapRaportBuilder"
import SummaryOlahNilaiRekapRaport from "~/domain/raport/infrastructures/builder/SummaryOlahNilaiRekapRaportBuilder"
import type { UserPtk } from "~/types"
import { Loader } from "lucide-react"
import type { KktpSheetType } from "~/types/kktp/kktp-sheet"

type Props = {
    dataRekap: DataRekapRaportOlahNilaiView[], 
    updateDataRekap: Updater<DataRekapRaportOlahNilaiView[]>,
    typeSource: SourceOlahRaport,
    dataMapel: jp_mapelAppWithKkm[],
    user:UserPtk|null,
    isSubmitting:boolean
}

export default function TableOlahNilaiRekapRaport({dataRekap, dataMapel, updateDataRekap, typeSource, user, isSubmitting}:Props){
    
    const isGuruMapel = user?.jabatan === 'Guru Mapel';
    const mapelAmpu = user?.kode_mapel_ampu;

    const handleChangeNilai = ( e: ChangeEvent<HTMLInputElement>, siswaId: DataRekapRaportOlahNilaiView["dataSiswa"]["data"]["id"], kodeMapel: jp_mapelApp["kode"] ) => {
        if (typeSource !== "raportSiap") return;

        const inputValue = e.currentTarget.value;
        const nilai = inputValue === "" ? null : e.currentTarget.valueAsNumber;
        

        if (nilai !== null && !Number.isFinite(nilai)) return;

        updateDataRekap(draft => {
            const siswa = draft.find(data => data.dataSiswa.data.id === siswaId);
            const dataNilai = siswa?.dataNilai.find(item => item.mapel.kode === kodeMapel);

            if (!siswa || !dataNilai?.asMember) return;

            dataNilai.nilai = nilai;

            for (const data of draft) {
                Object.assign(data, calculateOlahNilaiSummary(data.dataNilai));
            }

            const ranks = calculateOlahNilaiRanks(draft);
            for (const data of draft) {
                data.rangking = ranks.get(data.dataSiswa.data.id) ?? null;
            }
        });
    }

    const isAllowedEditByUser = useCallback((kode:string)=>{
        if(isGuruMapel){
            if(kode === mapelAmpu){
                return false;
            }
            return true
        }
        return false;
    },[])
    const dataFooter:ResultRekapFooterOlahNilai[] = useMemo(()=>{
        
        return SummaryOlahNilaiRekapRaport.buildFooterRekap(dataMapel, dataRekap);

    }, [dataRekap, dataMapel]);


    if(dataRekap.length === 0){
        return <Loader className="animate-spin mx-auto" size={24}/>
    }

    return (
        <TableWithScrolling className="text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={2}>No</ThEdura>
                    <ThEdura rowSpan={2}>Token</ThEdura>
                    <ThEdura rowSpan={2}>NIS</ThEdura>
                    <ThEdura rowSpan={2}>NISN</ThEdura>
                    <THEduraFreeze stateFreeze={true} rowSpan={2}>Nama Murid</THEduraFreeze>
                    <ThEdura colSpan={dataMapel.length}>Nilai Mata Pelajaran</ThEdura>
                    <ThEdura rowSpan={2} className="text-wrap">Jumlah Nilai</ThEdura>
                    <ThEdura rowSpan={2} className="text-wrap">Rata rata</ThEdura>
                    <ThEdura rowSpan={2}>Rangking</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    {
                        dataMapel.map((mapelHeader, iHeder)=>
                            <ThEdura className="text-wrap max-w-24" key={mapelHeader.kode + iHeder}><div className="flex flex-col"><span>{mapelHeader.kode}</span><span>{mapelHeader.kkm}</span> </div></ThEdura>
                        )
                    }
                </TRowEdura>
            </thead>
            <tbody>
                {
                    dataRekap.length === 0 && (
                        <TRowEdura>
                            <TdEdura className="text-center" colSpan={dataMapel.length+8}> Belum Ada Data</TdEdura>
                        </TRowEdura>
                    )
                }
                {
                    dataRekap?.map((dataNilai, iNilai)=>
                        <TRowEdura key={dataNilai.dataSiswa?.data?.id +' '+ iNilai}>
                            <TdEdura className="text-center">{iNilai+1}</TdEdura>
                            <TdEdura className="text-center">{dataNilai.dataSiswa.data.id}</TdEdura>
                            <TdEdura className="text-center">{dataNilai.dataSiswa.data.nis}</TdEdura>
                            <TdEdura className="text-center">{dataNilai.dataSiswa.data.nisn}</TdEdura>
                            <TdEduraFreeze stateFreeze={true} className="text-start">{dataNilai.dataSiswa.data.pd_nama}</TdEduraFreeze>
                            {
                                dataNilai.dataNilai.length === 0 ? (<TdEdura/>): (dataNilai.dataNilai.map((nilai, iNilai)=>
                                        <TdEdura key={nilai.mapel.kode + iNilai} className={cn("text-center min-w-14", !nilai.asMember? 'bg-slate-300':nilai.nilai != null && dataMapel[iNilai]?.kkm != null && dataMapel[iNilai].kkm > nilai.nilai ?'bg-rose-200':'', typeSource==='raportSiap'? 'p-0':'p-1')}>
                                            {
                                                (typeSource === 'raportAsal' && nilai.asMember) && nilai.nilai?.toFixed(0)
                                            }
                                            {
                                                (typeSource==='raportSiap' && nilai.asMember) && (
                                                    <>
                                                    <span className="sr-only">{nilai.nilai?.toFixed(0)}</span> 
                                                    <input 
                                                        type="number"
                                                        value={nilai.nilai == null ? "" : nilai.nilai.toFixed(0)}
                                                        onChange={e => handleChangeNilai(
                                                            e,
                                                            dataNilai.dataSiswa.data.id,
                                                            nilai.mapel.kode
                                                        )}
                                                        className="w-full text-center m-0 p-1 bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"
                                                        disabled={isAllowedEditByUser(nilai.mapel.kode) || isSubmitting}
                                                        />
                                                    </>
                                                )
                                            }

                                        </TdEdura>
                                    )
                                )
                            }
                            <TdEdura className="text-center font-bold">{dataNilai.jumlahNilai}</TdEdura>
                            <TdEdura className="text-center font-bold">{dataNilai.rerata}</TdEdura>
                            <TdEdura className="text-center font-bold">{dataNilai.rangking}</TdEdura>
                        </TRowEdura>
                    )
                }
            </tbody>
            {
                dataRekap.length > 0 && (
                    <tfoot className="print:table-row-group">
                        {
                            dataFooter.map((data, iLabel)=>
                                <TRowEdura key={iLabel}>
                                    
                                    <ThEdura colSpan={5}>{data.label}</ThEdura>
                                    {
                                        data.dataLabel.map((dataMapel, idataMapel)=>
                                            <ThEdura key={idataMapel}>{dataMapel.value}</ThEdura>
                                        )
                                    }
                                    <ThEdura colSpan={3}/>



                                </TRowEdura>
                            )
                        }
                    </tfoot>
                )
            }

        </TableWithScrolling>
    )
}