import { createSelector} from "@reduxjs/toolkit";
import type { RootState } from "../store";
import DtoResponTagihanSiswa from "~/dtos/dto-resspon-tagihan";
import { getNumberFromString } from "~/lib/get-number";
import type { NilaiSiswaAppType } from "~/types/penilaian/nilai-siswa-app-type";
import switichingNameFormatSheet from "~/lib/switching-name-format-numbering-spreadsheet";

export const pureResponTagihan = (state:RootState)=> state.responTagihan;

export const schemaResponTagihanCurrentJenjang = createSelector(
    [
        pureResponTagihan,
        (state:RootState)=>state.fokusRombel.value
    ],
    (data, rombel)=>{
        if(!rombel) return ;
        const jenjang = getNumberFromString(rombel);
        const found =  data.data.find(s=>s.jenjang === jenjang);
        if(!found) return ;
        const obj:Record<string, string> = Object.fromEntries(Object.entries(found.objKosong).map(([key, value])=>{
            const format= switichingNameFormatSheet(key);
            return [
                key,
                format
            ]
        }))
        return obj
    }
)
export const responTagihanCurrentJenjang = createSelector(
    [
        pureResponTagihan,
        (state:RootState)=>state.fokusRombel.value
    ],
    (data, rombel)=>{
        if(!data||! rombel) return [];
        let result:NilaiSiswaAppType[]=[]
        const jenjang = getNumberFromString(rombel);
        const currentData = data.data.find(s=>s.jenjang === jenjang);
        if(currentData){
            result = DtoResponTagihanSiswa.arrayFromSheetToApp(currentData.data);
        }
        
        return result;
    }
)
export const responTagihanCurrentRombel = createSelector(
    [
        pureResponTagihan,
        (state:RootState)=>state.fokusRombel.value
    ],
    (data, rombel)=>{
        if(!data||! rombel) return [];
        let result:NilaiSiswaAppType[]=[]
        const jenjang = getNumberFromString(rombel);
        const currentData = data.data.find(s=>s.jenjang === jenjang);
        if(currentData){
            result = DtoResponTagihanSiswa.arrayFromSheetToApp(currentData.data.filter(s=>s.rombel === rombel));
        }
        return result;
    }
)