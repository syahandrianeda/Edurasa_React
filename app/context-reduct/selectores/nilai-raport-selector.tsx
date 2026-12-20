import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import DtoNilaiRaport from "~/dtos/dto-nilai-raport-sheet";
import { getNumberFromString } from "~/lib/get-number";
import type { NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";
import type { NilaiEkskulSiswa } from "~/domain/ekstrakurikuler/ekstrakurikuler-type";
import getOrCreateMap from "~/lib/getOrCreateMapper";
import type { EkstrukurikulerBukuIndukType } from "~/types/buku-induk/buku-induk-sheet-type";

export const PureNilaiRaport = (state:RootState)=>state.nilaiRaport.data;
export const DtoNilaiRaportSelector = createSelector(
    [
        PureNilaiRaport
    ],
    (dto)=>dto.map(m=>{
        const data= DtoNilaiRaport.arrayFromSheetToNilaiRaportApp(m.data)
        return {
            ...m,
            data
        }
    })
)

/**
 * @returns: NilaiRaportAppType[]
 */
export const NilaiRaportCurrentJenjangSelector = createSelector(
    [
        DtoNilaiRaportSelector,
        (state:RootState)=>state.fokusRombel.value
    ],
    (dto, rombel)=>{
        if(!dto || dto.length === 0 || !rombel) return [];
        const jenjang = getNumberFromString(rombel);
        const test =  dto.filter(s=>s.jenjang === jenjang).flatMap(m=>m.data)
        return dto.filter(s=>s.jenjang === jenjang).flatMap(m=>m.data)
    }
)

/**
 * @returns: NilaiReportAppType[]
 */
export const NilaiRaportCurrentRombelSelector = createSelector(
    [
        DtoNilaiRaportSelector,
        (state:RootState) => state.fokusRombel.value
    ],
    (dto, rombel)=>{
        if(!dto || dto.length === 0 || !rombel) return [];
        const jenjang = getNumberFromString(rombel);
        const test =  dto.filter(s=>s.jenjang === jenjang).flatMap(m=>m.data.filter(s=>s.rombel === rombel))
        return dto.filter(s=>s.jenjang === jenjang).flatMap(m=>m.data.filter(s=>s.rombel === rombel))
    }
)

export const HeaderNilaiRaportCurrentRombel = createSelector(
    [
        DtoNilaiRaportSelector,
        (state:RootState)=>state.fokusRombel.value
    ],
    (dto, rombel)=>{
        if(!dto || dto.length === 0 || !rombel) return ;
        const jenjang = getNumberFromString(rombel);
        // const dataNilai =  dto.filter(s=>s.jenjang === jenjang).flatMap(m=>m.data.filter(s=>s.rombel === rombel))
        const dataIni =  dto.find(s=>s.jenjang === jenjang);//?.objKosong
        console.log({dataIni})
        return dto.find(s=>s.jenjang === jenjang)?.objKosong
    }
)

export const headerEkskulCurrentRombel = createSelector(
    [
        HeaderNilaiRaportCurrentRombel
    ],
    (data):EkstrukurikulerBukuIndukType|undefined=> {
        if(!data) return 
        const result:EkstrukurikulerBukuIndukType = Object.create(null);
        // const mapperNo = new Map<number, string[]>()
        for(const key of Object.keys(data)){
            if(key.includes('EKSKUL_')){
                console.log({key})
                const noUrut = getNumberFromString(key);
                // const currentMapper = getOrCreateMap(mapperNo, noUrut, ()=>([]));
                
                result[key as keyof EkstrukurikulerBukuIndukType] = ''

            }
        };
        if(Object.keys(result).length > 0){
            return result;
        }
        return
        // [...mapperNo.entries()].forEach(([no, key])=>{
        //      const keyName = `EKSKUL_${no}_NAMA` as keyof EkstrukurikulerBukuIndukType;
        //     const keyNilai = `EKSKUL_${no}_NILAI` as keyof EkstrukurikulerBukuIndukType;
        //     const keyKeterangan = `EKSKUL_${no}_KETERANGAN`as keyof EkstrukurikulerBukuIndukType;
        //     result.push(
        //         {
        //             [keyName]:'',
        //             [keyNilai]:'',
        //             [keyKeterangan]:''
        //         }
        //     )
        // })
        // return result
    }
)