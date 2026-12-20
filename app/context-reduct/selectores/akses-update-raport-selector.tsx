import DtoAksesUpdateRaport from "~/dtos/dto-akses-update-raport";
import type { RootState } from "../store";
import { createSelector } from "@reduxjs/toolkit";
import type { AksesUpdateRaportAppType } from "~/types/akses-raport/akses-raport-sheet-type";
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";

export const PureAksesUpdateSelector = (state:RootState)=>state.aksesUpdateReducer.data;

export const DtoPureAksesUpdateSelector = createSelector(
    [
        PureAksesUpdateSelector
    ],
    (dto)=>DtoAksesUpdateRaport.arrayFromSheet(dto)
)

export const AksesUpdateRaporCurrentRombel = createSelector(
    [
        DtoPureAksesUpdateSelector,
        (state:RootState)=>state.fokusRombel.value
    ],
    (data,rombel):AksesUpdateRaportAppType =>{
        const tapel = currentTapel({variant:'short'}) as string;
        const numberTapel = Number(tapel);
        const semester = currentTapelProperties({variant:'getSemester'}) as number
        
        const found =  data.find(s=>s.rombel === (rombel??'') && s.tapel=== numberTapel && s.semester === semester)
        if(found){
            return found
        }
        return {
            idbaris: 0,
            rombel:rombel ?? '',
            editable:true,
            user_id:0,
            oleh:'Belum disimpan',
            edited_by: 'Belum Disimpan',
            tapel: numberTapel,
            semester
        }
    }
)