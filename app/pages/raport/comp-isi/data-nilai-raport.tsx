import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import { useAppSelector } from "~/context-reduct/hook";
import { DtoMapelSelector } from "~/context-reduct/selectores/mapel-selector";
import {Fragment, useCallback, useMemo} from 'react';
import type { InterfaceMapel } from "~/types/mapel/mapel";
import type { SiswaType } from "~/types/siswa";
import getOrCreateMap from "~/lib/getOrCreateMapper";
import { MapelRaportCurrentRombel } from "~/context-reduct/selectores/mapel-rombel-selector";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import type { HalamanIsiRaportType } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType";

type Props = {
    dataRaport:HalamanIsiRaportType | null
}
type DataMapelUI = {
    noUrut:number,
    data:jp_mapelApp
}
type KoleksiMapelUi = {
    kelompok:string,
    dataMapel:DataMapelUI[]
}
export default function DataNilaiRaport({dataRaport}:Props){
    const dataNilai = dataRaport?.dataNilai
    // const mapelSelector = useAppSelector(MapelRaportCurrentRombel)?.data;
    // const koleksiMapel:KoleksiMapelUi[] = useMemo(()=>{
    //     if(!mapelSelector) return [];
    //     const mapelSiswa = mapelSelector?.filter(s=>s.data_students.some(peserta=>peserta.id === siswa?.id));
    //     const mapperKelompok = new Map<string, DataMapelUI[]>();
    //     let no:number = 1
    //     for(const mapel of mapelSiswa){
    //         const currentMapel = getOrCreateMap(mapperKelompok, mapel.source.grup, ()=>([]));
    //         currentMapel.push({
    //             noUrut:no,
    //             data:mapel
    //         })
    //         no++;
    //     }
    //     return [...mapperKelompok.entries()].map(([kelompok, dataMapel])=>{
    //         return {
    //             kelompok, 
    //             dataMapel
    //         }
    //     })
    // }, [mapelSelector, siswa]);

    return(
        <TableWithScrolling className="w-full">
            <thead>
                <TRowEdura>
                    <ThEdura className="">No</ThEdura>
                    <ThEdura className="w-3/12">Mata Pelajaran</ThEdura>
                    <ThEdura className="">Nilai Akhir</ThEdura>
                    <ThEdura className="w-7/12">Capaian Pembelajaran</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    dataNilai?.map((kelompok, iKelompok)=>
                        <Fragment key={kelompok.namaGrup}>
                            <TRowEdura>
                                <TdEdura colSpan={4} className="font-bold">Kelompok {kelompok.namaGrup}</TdEdura>
                            </TRowEdura>
                            {
                                kelompok.data.map((mapel, iMapel)=>
                                    <TRowEdura key={mapel.noUrut}>
                                        <TdEdura>{mapel.noUrut}</TdEdura>
                                        <TdEdura>{mapel.mapelName}</TdEdura>
                                        <TdEdura className="text-center">{mapel.nilaiRaportMapel}</TdEdura>
                                        {/* <TdEdura className="text-wrap  text-[10px]"><div className="line-clamp-4">{mapel.deskripsiRaportMapel?.replace(/\r\n|\r/g, '\n')}</div></TdEdura> */}
                                        <TdEdura className="text-wrap  text-[10px]">{mapel.deskripsiRaportMapel?.replace(/\r\n|\r/g, '\n')}</TdEdura>
                                    </TRowEdura>
                                )
                            }
                        </Fragment>
                    )
                }
                {/* {
                    dataNilai.map((mapel, iMapel)=>
                        mapel.dataMapel.map((dataMapel, iData)=>

                        <Fragment key={mapel.kelompok + iMapel + dataMapel.noUrut + iData}>
                            {
                                iData === 0 && (
                                    <TRowEdura>
                                        <TdEdura colSpan={4}>Kelompok {mapel.kelompok}</TdEdura>
                                    </TRowEdura>
                                )
                            }
                            <TRowEdura>
                                <TdEdura className="text-center">{dataMapel.noUrut}.</TdEdura>
                                <TdEdura className="text-wrap">{dataMapel.data.nama_mapel}</TdEdura>
                                <TdEdura/>
                                <TdEdura/>
                            </TRowEdura>
                        </Fragment>
                        )
                    )
                } */}
            </tbody>
        </TableWithScrolling>
    )
}