import { useMemo } from "react"
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import { Badge } from "~/components/ui/badge"
import { useAppSelector } from "~/context-reduct/hook"
import { MapelRaportCurrentRombel } from "~/context-reduct/selectores/mapel-rombel-selector"
import { MapelPureSelector } from "~/context-reduct/selectores/mapel-selector"
import type { JenisKurikulumType } from "~/domain/kurikulum/jenis-kurikulum-type"
import { KoleksiMapel } from "~/domain/mapel/koleksi-mapel"
import type { DataPerbandinganRiwayatTapelType } from "~/domain/raport/riwayat-raport/build-perbandingan-data-riwayat-tapel"
import type { RiwayatJenjangPerSemester } from "~/lib/get-riwayat-semester"
import getStringTapelByShortTapel from "~/lib/get-string-tapel-by-tapel-short"
import { getUniqueKeys, getUniqueValues } from "~/lib/get-unique-key-in-array-object"
import MapelPageRoute from "~/routes/kurikulum/mapel-route"
import BadgeKurikulum from "./badge-kurikulum"
import KompetensiFromDataDeskripsiHalamanIsiRaportBuilder from "~/domain/raport/raport-to-induk/build-kompetensi-from-deskripsi"
import SelTtdGuru from "~/components/ttd/sel-ttd-guru"


type Props = {
    dataPerbadingan: DataPerbandinganRiwayatTapelType[],
    riwayatTapelSelected?:RiwayatJenjangPerSemester
}


export default function RiwayatRekapNilaiRaport({dataPerbadingan, riwayatTapelSelected}:Props){
    const mapel = useAppSelector(MapelPureSelector);
    const data =useMemo(()=>{
        const onlyNotNull = dataPerbadingan.map(s=>{
            const dataNilai = s.dataRiwayat.dataNilai?.dataNilai
            if(dataNilai){
                return Object.fromEntries(Object.entries(dataNilai).filter(([kode, nilai])=>nilai!=null))
            }
            return undefined
        }).filter((nilai): nilai is { [k: string]: number | null | undefined } => nilai != null);
        const key = getUniqueKeys(onlyNotNull);
        const filteringKeyToMapelKode = key.map(kode=>{
            if(kode === 'PA'){
                //default PA adalah PAI, kalo ada yang kristen biarian aja, ini hanya untuk data header
                const foundPAI = mapel.find(s=>s.kode ==='PAI');
                return foundPAI
            }else{
                const found = mapel.find(s=>s.kode === kode);
                return found
            }
        }).filter(Boolean)
        
        
        
        const selectMapelNotNull = dataPerbadingan.map(m=>{
            const dataNilaiAsal = m.dataRiwayat.dataNilai?.dataNilai;
            const filteringDataNilai = Object.fromEntries(key.map(kode=>([kode, dataNilaiAsal?.[kode ==='PAI'?'PA':kode]])));
            const dataNilai = {...m.dataRiwayat.dataNilai, dataNilai:filteringDataNilai}
            
            const dataRiwayat = {...m.dataRiwayat, dataNilai}
            return {
                ...m,
                dataRiwayat
                
            }
        });
        const walikelas = getUniqueValues(dataPerbadingan.map(m=>m.dataRiwayat), 'walikelas')?.at(0)
        const rombel = getUniqueValues(dataPerbadingan.map(m=>m.dataRiwayat), 'rombel')?.at(0)
        const walikelas_nip = getUniqueValues(dataPerbadingan.map(m=>m.dataRiwayat), 'walikelas_nip')?.at(0)
        const kepsek = getUniqueValues(dataPerbadingan.map(m=>m.dataRiwayat), 'kepsek')?.at(0)
        const kepsek_nip = getUniqueValues(dataPerbadingan.map(m=>m.dataRiwayat), 'kepsek_nip')?.at(0)
        const ttm = getUniqueValues(
            dataPerbadingan
                .map(m=>m.dataRiwayat.dataNilai)
                .filter((nilai): nilai is NonNullable<typeof nilai> => nilai != null),
            'TITIMANGSA_RAPORT'
        )?.at(0)
        
        return {
            mapel: filteringKeyToMapelKode,
            data:selectMapelNotNull,
            rombel,
            walikelas,
            walikelas_nip,
            kepsek,
            kepsek_nip,
            ttm

        }

    },[dataPerbadingan, mapel]);
    
    return (
        <div className="mt-7">
            <TableWithScrolling className="text-10px">
                <thead>
                    <TRowEdura>
                        <ThEdura className="capitalize" rowSpan={2}>No</ThEdura>
                        <ThEdura className="capitalize" rowSpan={2}>Nama Murid</ThEdura>
                        <ThEdura className="capitalize" rowSpan={2}>Kelas</ThEdura>
                        <ThEdura className="capitalize" rowSpan={2}>Kurikulum</ThEdura>
                        <ThEdura className="capitalize" colSpan={data.mapel.length}>Data Raport Kelas {riwayatTapelSelected?.jenjang} {getStringTapelByShortTapel(riwayatTapelSelected?.tapel)} Semester {riwayatTapelSelected?.semester}</ThEdura>
                    </TRowEdura>
                    <TRowEdura>
                        {
                            data.mapel.map((mapel, iMapel)=>
                                <ThEdura className="text-wrap text-[8px] capitalize" key={mapel?.kode+'_'+iMapel}>
                                    {
                                        mapel?.kode_umum == 'PA'?'Pendidikan Agama':mapel?.nama
                                    }
                                </ThEdura>
                            )
                        }
                    </TRowEdura>
                </thead>
                <tbody>
                    {
                        data.data.map((siswa,iSiswa)=>
                            <TRowEdura key={siswa.id}>
                                <TdEdura>{iSiswa+1}</TdEdura>
                                <TdEdura>{siswa.pd_nama}</TdEdura>
                                <TdEdura className="text-center">{siswa.dataRiwayat.rombel}</TdEdura>
                                <TdEdura>
                                    <BadgeKurikulum data={siswa.dataRiwayat.kurikulum}/>
                                </TdEdura>
                                {
                                    Object.values(siswa.dataRiwayat.dataNilai.dataNilai).length===0 && <TdEdura/>
                                }
                                {
                                    Object.values(siswa.dataRiwayat.dataNilai.dataNilai).map((nilai, i)=>
                                        <TdEdura className="text-center" key={i+''+iSiswa}>{nilai?.toFixed(0)}</TdEdura>
                                    )
                                }
                            </TRowEdura>
                        )
                    }
                </tbody>
            </TableWithScrolling>
            <table className="mt-5 w-full border-0 outline-none">
                <tbody>
                    <tr>
                        <td className="text-center">
                            
                            <div className="flex flex-col justify-between w-full text-center relative min-h-42 ">
                                <div className="leading-5">
                                    <p>Mengetahui,</p>
                                    Kepala Sekolah
                                </div>
                                <div className="leading-5">
                                    <p className="font-bold underline mb-0">{data.kepsek as string}</p>
                                    <p className="text-base">NIP. {data.kepsek_nip as string}</p>
                                </div>
                            </div>
                        </td>
                        <td className="w-1/3"/>
                        <td className="text-center">
                            
                            <div className="flex flex-col justify-between w-full text-center relative min-h-42 ">
                                <div className="leading-5">
                                    <p contentEditable={true} spellCheck={false} suppressContentEditableWarning >Kota Depok, {data?.ttm ? (data?.ttm as Date).toLocaleDateString('id-ID', {dateStyle:'long'}) : new Date().toLocaleDateString('id-ID', {dateStyle:'long'})}</p>
                                    Wali Kelas {data.rombel as string}    
                                </div>
                                <div className="leading-5">
                                    <p className="font-bold underline mb-0">{data.walikelas as string}</p>
                                    {
                                        data.walikelas_nip === ''? (
                                            <p className="text-base text-center">-</p>
                                        ):(
                                            <p className="text-base">NIP. {data.walikelas_nip as string}</p>
                                        )
                                    }
                                </div>
                            </div>
                        </td>
                            
                        
                    </tr>
                
                </tbody>
            </table>
        </div>
    )
}