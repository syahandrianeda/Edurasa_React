import { createSelector} from "@reduxjs/toolkit";
import type { StrukturAtpType, StrukturCpType, StrukturTpType } from "~/domain/trees-struktur-kurikulum";
import type { InterfaceMapel } from "~/types/mapel/mapel";
import { NilaiRaportCurrentJenjangSelector } from "./nilai-raport-selector";
import type { DeskripsiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";
import getOrCreateMap from "~/lib/getOrCreateMapper";
import type { DataKompetensiMaxMinERaport, DataNilaiERaport, KoleksiKompetensiERaport, KoleksiNilaiERaportDanKompetensinya } from "~/domain/e-raport/koleksi-tp-e-raport";
import type { TypeStrukturRefrenceDescription } from "~/domain/raport/types/TypeStrukturRefrenceDescription";

export type eRaportKurikulum = StrukturAtpType & StrukturTpType & StrukturCpType  &{
    kodeMapel:InterfaceMapel['kode']
}
export const eRaportKompetensiSelector = createSelector(
    [
        NilaiRaportCurrentJenjangSelector
        
    ],
    ( nilaiRaport): KoleksiKompetensiERaport[] => {
        
        const mapelMapper = new Map<string, {kompetensiSelected:Map<string, Map<number, {id:number, description:string, type:TypeStrukturRefrenceDescription}>>}>()
        for(const nilai of nilaiRaport){
            const hasDataDeskripsi = nilai.dataDeskripsi;
            if(hasDataDeskripsi){
                for(const dataDeskripsi of hasDataDeskripsi){
                    const currentMapper = getOrCreateMap(mapelMapper, dataDeskripsi.kode, ()=>(
                        {
                            kompetensiSelected: new Map<string, Map<number, {id:number, description:string, type:TypeStrukturRefrenceDescription}>>(),

                        }
                    ));
                    const currentKompetensi = getOrCreateMap(currentMapper.kompetensiSelected, dataDeskripsi.kompetensi_type, ()=>( new Map<number, {id:number, description:string, type:TypeStrukturRefrenceDescription}>()));
                    getOrCreateMap(currentKompetensi, dataDeskripsi.id_max, ()=>({
                        id: dataDeskripsi.id_max,
                        description: dataDeskripsi.description_max,
                        type: dataDeskripsi.kompetensi_type ?? '' as TypeStrukturRefrenceDescription,// as string
                    }))
                    getOrCreateMap(currentKompetensi, dataDeskripsi.id_min, ()=>({
                        id: dataDeskripsi.id_min,
                        description: dataDeskripsi.description_min,
                        type: dataDeskripsi.kompetensi_type ?? '' as TypeStrukturRefrenceDescription,
                    }))
                }

            }
            
        }

        return [...mapelMapper.entries()].map(([kodeMapel, dataKompetensi])=>{
            const kompetensi = [...dataKompetensi.kompetensiSelected.values()].flatMap(n=>[...n.values()]).filter(s=>Boolean(s.id))
            return {
                kodeMapel,
                dataKompetensi: kompetensi
            }
        })
    }
)

export const eRaportNilaiKompetensiSelector = createSelector(
    [
        NilaiRaportCurrentJenjangSelector
        
    ],
    ( nilaiRaport): KoleksiNilaiERaportDanKompetensinya[] => {
        
        const mapelMapper = new Map<string, {kompetensiSelected:Map<string, Map<number, {id:number, description:string, type:TypeStrukturRefrenceDescription}>>}>()
        for(const nilai of nilaiRaport){
            const hasDataDeskripsi = nilai.dataDeskripsi;
            if(hasDataDeskripsi){
                for(const dataDeskripsi of hasDataDeskripsi){
                    const currentMapper = getOrCreateMap(mapelMapper, dataDeskripsi.kode, ()=>(
                        {
                            kompetensiSelected: new Map<string, Map<number, {id:number, description:string, type:TypeStrukturRefrenceDescription}>>(),

                        }
                    ));
                    const currentKompetensi = getOrCreateMap(currentMapper.kompetensiSelected, dataDeskripsi.kompetensi_type, ()=>( new Map<number, {id:number, description:string, type:TypeStrukturRefrenceDescription}>()));
                    getOrCreateMap(currentKompetensi, dataDeskripsi.id_max, ()=>({
                        id: dataDeskripsi.id_max,
                        description: dataDeskripsi.description_max,
                        type: dataDeskripsi.kompetensi_type ?? '' as TypeStrukturRefrenceDescription,// as string
                    }))
                    getOrCreateMap(currentKompetensi, dataDeskripsi.id_min, ()=>({
                        id: dataDeskripsi.id_min,
                        description: dataDeskripsi.description_min,
                        type: dataDeskripsi.kompetensi_type ?? '' as TypeStrukturRefrenceDescription,
                    }))
                }

            }
            
        }

        const dataKompetensi =  [...mapelMapper.entries()].map(([kodeMapel, dataKompetensi])=>{
            const kompetensi = [...dataKompetensi.kompetensiSelected.values()].flatMap(n=>[...n.values()]).filter(s=>Boolean(s.id))
            return {
                kodeMapel,
                dataKompetensi: kompetensi
            }
        })

        const result = nilaiRaport.map(m=>{
            const dataDeskripsi = new Map<number, DeskripsiRaportAppType>(
                m?.dataDeskripsi
                    ?.filter(n => n.id_max != null)
                    .map(n => [n.id_max as number, n] as const) ?? []
            );
            const dataDeskripsiMin = new Map<number, DeskripsiRaportAppType>(
                m?.dataDeskripsi
                    ?.filter(n => n.id_min != null)
                    .map(n => [n.id_min as number, n] as const) ?? []
            );
            
            const dataNilai:DataNilaiERaport[] = dataKompetensi.map(komp=>{
                const dataKompetensiMaxMinERaport:DataKompetensiMaxMinERaport[] = komp.dataKompetensi.map(koleksi=>{
                    const isMax = dataDeskripsi.get(koleksi.id);
                    const isMin = dataDeskripsiMin.get(koleksi.id)

                    return {
                        ...koleksi,
                        // isMax, isMin
                        isMax:Boolean(isMax),
                        isMin:Boolean(isMin)
                    }
                })
                return {
                    ...komp,
                    nilai: m?.dataNilai?.[komp.kodeMapel] ?? null,
                    dataKompetensiMaxMinERaport
                }
            })
            return {
                id: m.idbaris,
                nama_siswa: m.namasiswa, 
                rombel: m.rombel,
                nisn: m.nisn,
                dataNilai,
                dataDeskripsi: m.dataDeskripsi
            

            }
        })

        return result
    }
)