import DtoSettingPredikat from "~/dtos/dto-setting-predikat";
import type { RootState } from "../store";
import { createSelector } from "@reduxjs/toolkit";

export const PureSettingPredikatSelector = (state:RootState)=>state.settingPredikat.data;

export const SettingPredikatSelector = createSelector( [
    PureSettingPredikatSelector
], (data)=>DtoSettingPredikat.arrayFromSheet(data));

export const SettingPredikatCurrentRombel = createSelector(
    [
        SettingPredikatSelector,
        (state:RootState)=>state.fokusRombel.value
    ],
    (data, rombel)=>{
        if( !rombel) return [];

        return data.filter(s=>s.rombel === rombel);
    }
)
