import DtoSettingRaport from "~/dtos/dto-setting-raport";
import type { RootState } from "../store";
import { createSelector } from "@reduxjs/toolkit";
import { getNumberFromString } from "~/lib/get-number";



export const PureSettingRaportSelector = (state:RootState)=>state.settingRaport.data;
export const CurrentSettingRaportJenjang = createSelector(
    [
        PureSettingRaportSelector,
        (state:RootState)=>state.fokusRombel.value
    ],
    (setting, rombel)=>{
        if(!setting || !rombel) return [];
        const jenjang = getNumberFromString(rombel);
        const dataSettingJenjang = setting.find(s=>s.jenjang === jenjang);
        if(dataSettingJenjang){
            const {data} = dataSettingJenjang;
            return data.map(item => DtoSettingRaport.fromSheet(item))
        }
        return []
    }
)

export const CurrentSettingRaportRombel = createSelector(
    [
        PureSettingRaportSelector,
        (state:RootState)=>state.fokusRombel.value
    ], 
    (setting, rombel)=>{
        if(!setting || !rombel) return;
        const jenjang = getNumberFromString(rombel);
        const dataSettingJenjang = setting.find(s=>s.jenjang === jenjang);
        if(dataSettingJenjang){
            const {data} = dataSettingJenjang;
            const dataRombel = data.find(s=>s.rombel === rombel)
            if(dataRombel){
                return DtoSettingRaport.fromSheet(dataRombel)
            }
        }
        return
    }
)
// export const SettingRaportSelector = createSelector(
//     [
//         PureSettingRaportSelector
//     ],
//     (dto)=>DtoSettingRaport.arrayFromSheet(dto)
// )


// export const CurrentSettingRaportJenjang = createSelector([
//     SettingRaportSelector,
//     (state:RootState)=>state.fokusRombel.value
// ],
// (setting, rombel)=>{
//     if(!setting || !rombel) return ;

//     return setting.find(s=>s.rombel === rombel);
// }
// )