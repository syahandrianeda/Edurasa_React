import { Fragment, useCallback, useMemo, type ChangeEvent } from "react";
import { TdEdura, TdEduraFreeze, ThEdura, THEduraFreeze, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import { calculateOlahNilaiRanks, calculateOlahNilaiSummary } from "~/domain/raport/infrastructures/builder/olahNilaiRekapRaportCalculations";
import { currentTapelProperties } from "~/lib/current-tapel";
import { getLetters } from "~/lib/get-letters";
import { getNumberFromString } from "~/lib/get-number";
import { getRiwayatSemesterWithJenjang } from "~/lib/get-riwayat-semester";
import { cn } from "~/lib/utils";
import type { jp_mapelApp, jp_mapelAppWithKkm } from "~/types/mapel/jp_mapel";
import type { OlahNilaiPerbandinganDataType } from "~/types/raport/OlahNilaiPerbandingan";
import type { Updater } from "use-immer"
import { Loader } from "lucide-react";
type Props = {
    rombel:string,
    data: OlahNilaiPerbandinganDataType[],
    updateDataRekap: Updater<OlahNilaiPerbandinganDataType[]>,
    dataMapel: jp_mapelAppWithKkm[],
    isGuruMapel:boolean,
    mapelAmpu:string,
    isSubmitting:boolean
    
}
export default function TableOlahNilaiPerbandingan({rombel, data, updateDataRekap, isGuruMapel, mapelAmpu, isSubmitting,  dataMapel}:Props){
    const jenjang = getNumberFromString(rombel);
    const currentSemester = currentTapelProperties({variant:'getSemester'})
    const riwayatTapel = getRiwayatSemesterWithJenjang(jenjang,new Date());
    const nameRombel = getLetters(rombel);
    const lastRiwayatTapel  = riwayatTapel.at(0);
     const isAllowedEditByUser = useCallback((kode:string)=>{
            if(isGuruMapel){
                if(kode === mapelAmpu){
                    return false;
                }
                return true
            }
            return false;
        },[])
    const semesterSebelumnya= lastRiwayatTapel ? lastRiwayatTapel?.semester : '';
    const kelasSebelumnya = lastRiwayatTapel ? lastRiwayatTapel?.jenjang  + nameRombel: "";

    const handleChangeNilai = ( e: ChangeEvent<HTMLInputElement>, siswaId: OlahNilaiPerbandinganDataType["dataSiswa"]["data"]["id"], kodeMapel: jp_mapelApp["kode"] ) => {
        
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
    
    if(data.length === 0){
        return <Loader className="animate-spin" size={8}/>
    }
    return (
        <TableWithScrolling className="text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={dataMapel.length === 0 ? 1: 3}>No</ThEdura>
                    <ThEdura rowSpan={dataMapel.length === 0 ? 1: 3}>Token</ThEdura>
                    <THEduraFreeze stateFreeze={true} rowSpan={dataMapel.length === 0 ? 1: 3}>Nama Murid</THEduraFreeze>
                    <ThEdura colSpan={dataMapel.length===0?1: 2}>Rangking</ThEdura>
                    
                    <ThEdura colSpan={dataMapel.length === 0 ? 1: dataMapel.length * 2}>Perbandingan Nilai</ThEdura>
                </TRowEdura>
                {
                    dataMapel.length > 0 && (
                        <TRowEdura>
                            <ThEdura rowSpan={2}>{kelasSebelumnya}/{semesterSebelumnya}</ThEdura>
                            <ThEdura rowSpan={2}>{rombel}/{currentSemester}</ThEdura>
                            {
                                dataMapel.map((mapel, iMapel)=>
                                    <ThEdura key={mapel.kode+iMapel} colSpan={2}>
                                        <div className="flex flex-col">
                                            <span>{mapel.kode}</span>
                                            <span>{mapel.kkm}</span>
                                        </div>
                                        
                                    </ThEdura>
                                )
                            }
                        </TRowEdura>
                    )
                }
                {
                    dataMapel.length > 0 && (
                        <TRowEdura>
                            {
                                dataMapel.map((mapel, iMapel)=>
                                    <Fragment key={mapel.kode + iMapel}>
                                        <ThEdura className="text-wrap">{kelasSebelumnya}/{semesterSebelumnya}</ThEdura>
                                        <ThEdura className="text-wrap">{rombel}/{currentSemester}</ThEdura>
                                    </Fragment>
                                )

                            }
                        </TRowEdura>
                    )
                }
            </thead>
            <tbody>
                {
                    data.length === 0 ? (
                        <TRowEdura>
                            <TdEdura colSpan={5} className="text-center">Belum Ada Data</TdEdura>
                        </TRowEdura>
                    ):(
                        data.map((item, iItem)=>
                            <TRowEdura key={item.dataSiswa.data.id}>
                                <TdEdura className="text-center">{iItem + 1}.</TdEdura>
                                <TdEdura className="text-center">{item.dataSiswa.data.id}</TdEdura>
                                <TdEduraFreeze stateFreeze={true} className="text-start">{item.dataSiswa.data.pd_nama}</TdEduraFreeze>
                                <TdEdura className="bg-purple-200 text-center">{item.rangkingSebelumnya}</TdEdura>
                                <TdEdura className="bg-green-100 text-center">{item.rangking}</TdEdura>
                                {
                                    item.dataNilai.length === 0 && <TdEdura/>
                                }
                                {
                                    item.dataNilai.map((nilai, iNilai)=>
                                        <Fragment key={nilai.mapel.kode + iNilai}>
                                            <TdEdura className={cn("text-center", !nilai.asMember ?"bg-slate-300":"bg-sky-300")}>{nilai.nilaiSebelumnya}</TdEdura>
                                            <TdEdura className={cn("text-center min-w-14 p-0", !nilai.asMember? 'bg-slate-300':nilai.nilai != null && dataMapel[iNilai]?.kkm != null && dataMapel[iNilai].kkm > nilai.nilai ?'bg-rose-200':'')}>
                                                {
                                                    nilai.asMember && (
                                                        <input 
                                                                type="number"
                                                                value={nilai.nilai == null ? "" : nilai.nilai.toFixed(0)}
                                                                onChange={e => handleChangeNilai(
                                                                    e,
                                                                    item.dataSiswa.data.id,
                                                                    nilai.mapel.kode
                                                                )}
                                                                className="w-full text-center m-0 p-1 bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"
                                                                disabled={isAllowedEditByUser(nilai.mapel.kode) || isSubmitting}
                                                                />
                                                    )
                                                }
                                            </TdEdura>
                                        </Fragment>
                                    )
                                }
                            </TRowEdura>
                        )
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}
