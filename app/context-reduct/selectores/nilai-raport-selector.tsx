import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import DtoNilaiRaport from "~/dtos/dto-nilai-raport-sheet";
import { getNumberFromString } from "~/lib/get-number";
import type { NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";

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