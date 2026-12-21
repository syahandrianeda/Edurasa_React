import { createSelector} from "@reduxjs/toolkit";
import type { RootState } from "../store";
import DTOSheetRekapSkorKdAsli from "~/dtos/dto-sheet-rekap-skor-kd-asli";
import type { DataSheetSkorKdKategoriAsesmenAppType } from "~/types/penilaian/DataSheetSkorKdKategoriAsesmenAppType";
import { numberFormatRekapSpreadSheet } from "~/lib/helper-format-number-koreksian";
import { getNumberFromString } from "~/lib/get-number";

export const pureSheetRekapAsliHarian          = (state:RootState)=>state.harian.data;
export const pureSheetRekapAsliMidSemester     = (state:RootState)=>state.midSemester.data;;
export const pureSheetRekapAsliAkhirSemester   = (state:RootState)=>state.akhirSemester.data;;
export const pureSheetRekapAsliUs              = (state:RootState)=>state.akhirSemester.data;;

export type DataSheetSkorKdSelectorType = {
    rekapHarian: DataSheetSkorKdKategoriAsesmenAppType[],
    rekapMidSemester: DataSheetSkorKdKategoriAsesmenAppType[],
    rekapUs: DataSheetSkorKdKategoriAsesmenAppType[],
    rekapAkhirSemester: DataSheetSkorKdKategoriAsesmenAppType[],
}
export const dtoSheetRekapAsli = createSelector(
    [
        pureSheetRekapAsliHarian,       
        pureSheetRekapAsliMidSemester,  
        pureSheetRekapAsliAkhirSemester,
        pureSheetRekapAsliUs           
    ],
    (harian, midSemester, akhirSemester, us):DataSheetSkorKdSelectorType=>{
        const rekapHarian = DTOSheetRekapSkorKdAsli.arrayFromSheet(harian.flatMap(m=>m.data));
        const rekapMidSemester = DTOSheetRekapSkorKdAsli.arrayFromSheet(midSemester.flatMap(m=>m.data));
        const rekapAkhirSemester = DTOSheetRekapSkorKdAsli.arrayFromSheet(akhirSemester.flatMap(m=>m.data));
        const rekapUs = DTOSheetRekapSkorKdAsli.arrayFromSheet(us.flatMap(m=>m.data));
        return {
            rekapHarian,
            rekapMidSemester,
            rekapUs,
            rekapAkhirSemester,
        }
    }
)

export const schemaRekapNilaiSelector = createSelector(
    [
        pureSheetRekapAsliHarian,       
        pureSheetRekapAsliMidSemester,  
        pureSheetRekapAsliAkhirSemester,
        pureSheetRekapAsliUs,
        (state:RootState)  => state.fokusRombel.value
    ],
    (harians,mids, akhirs, uss, rombel)=> {
        const jenjang = getNumberFromString(rombel) ?? 0;
        const harian = harians.find(s=>s.jenjang)
        const mid = mids.find(s=>s.jenjang)
        const akhir  = akhirs.find(s=>s.jenjang === jenjang);
        const us = uss.find(s=>s.jenjang);


        const keyHarian= harian?.objekKosong ?? {};
        const keyMid= mid?.objekKosong ?? {} ;
        const keyAkhir= akhir?.objekKosong ?? {};
        const keyUs= us?.objekKosong ?? {};
        const schemaHarian:Record<string, string>= Object.fromEntries(Object.entries(keyHarian).map(([m,v])=>{
            const format = numberFormatRekapSpreadSheet(m)
            return [
                m,
                format
            ]
        }));
        const schemaMid:Record<string, string>= Object.fromEntries(Object.entries(keyMid).map(([m,_])=>{
            const format = numberFormatRekapSpreadSheet(m)
            return [
                m,
                format
            ]
        }));
        const schemaAkhir:Record<string, string>= Object.fromEntries(Object.entries(keyAkhir).map(([m,_])=>{
            const format = numberFormatRekapSpreadSheet(m)
            return [
                m,
                format
            ]
        }));
        const schemaUs:Record<string, string>= Object.fromEntries(Object.entries(keyUs).map(([m,_])=>{
            const format = numberFormatRekapSpreadSheet(m)
            return [
                m,
                format
            ]
        }));
        return {
            harian: schemaHarian,
            mid_semester: schemaMid,
            akhir_semester: schemaAkhir,
            us: schemaUs
        }
    }
)