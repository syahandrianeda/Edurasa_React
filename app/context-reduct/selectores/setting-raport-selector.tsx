import DtoSettingRaport from "~/dtos/dto-setting-raport";
import type { RootState } from "../store";
import { createSelector } from "@reduxjs/toolkit";


export const PureSettingRaportSelector = (state:RootState)=>state.settingRaport.data;
export const SettingRaportSelector = createSelector(
    [
        PureSettingRaportSelector
    ],
    (dto)=>DtoSettingRaport.arrayFromSheet(dto)
)


export const CurrentSettingRaportJenjang = createSelector([
    SettingRaportSelector,
    (state:RootState)=>state.fokusRombel.value
],
(setting, rombel)=>{
    if(!setting || !rombel) return ;

    return setting.find(s=>s.rombel === rombel);
}
)