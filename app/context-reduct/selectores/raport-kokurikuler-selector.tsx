import { createSelector} from "@reduxjs/toolkit";
import type { RootState } from "../store";
import DtoRaportKokurikuler from "~/dtos/dto-raport-kokurikuler";
import { getNumberFromString } from "~/lib/get-number";


export const PureRaportKokurikulerSelector = (state:RootState)=>state.raportKokurikuler.data;

export const DtoRaportKokurikulerSelector = createSelector(
    [
        PureRaportKokurikulerSelector
    ],
    (dto)=>dto.map(m=>{
        const data = DtoRaportKokurikuler.arrayFromSheet(m.data)
        return {
            ...m,
            data
        }
    })
)

export const RaportKokurikulerCurrentRombelSelector = createSelector(
    [
        DtoRaportKokurikulerSelector,
        (state:RootState)=>state.fokusRombel.value
    ],
    (data, rombel)=>{
        if(!rombel) return [];

        const jenjang = getNumberFromString(rombel);
        const foundDataJenjang = data.find(s=>s.jenjang === jenjang)
        if(!foundDataJenjang) return []

        return foundDataJenjang.data.filter(s=>s.rombel === rombel);
    }
)