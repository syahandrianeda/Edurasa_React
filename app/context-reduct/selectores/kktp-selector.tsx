import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import DtoKktp from "~/dtos/dto-kktp";
import { getNumberFromString } from "~/lib/get-number";

export const PureKktp = (state:RootState)=>state.kktp.data;

export const KktpSelector = createSelector([
    PureKktp
], (kktpAsal)=>{
    return DtoKktp.arrayFromApi(kktpAsal) ;
});

export const KktpCurrentJenjangSelector = createSelector([
    KktpSelector,
    (state:RootState) =>state.fokusRombel.value
], (kktp, rombel)=>{
    if(!rombel) return [];
    const jenjang = getNumberFromString(rombel);
    return kktp.filter(s=>s.jenjang === jenjang);
})