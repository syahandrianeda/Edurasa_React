import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SettingRaportSheetType } from "~/types/raport/setting-raport-type";


export type SettingRaportSliceType = {
    data:SettingRaportSheetType[],
    name:'setting_raport',
    loaded:boolean
}

export const initialState:SettingRaportSliceType = {
    data: [],
    name:"setting_raport",
    loaded:false
}

const SettingRaportSlice = createSlice({
    name:'setting_raport',
    initialState,
    reducers:{
        upsertSettingRaport(state, action:PayloadAction<SettingRaportSheetType[]>){
            const newData = action.payload;
            const dataMap = new Map(
                state.data.map(item => [item.idbaris, item])
            );

            for (const item of newData) {
                dataMap.set(item.idbaris, {
                    ...dataMap.get(item.idbaris),
                    ...item,
                });
            }
            state.name = 'setting_raport'
            state.data = Array.from(dataMap.values());
            state.loaded=action.payload.length>0
                            
        }
    
    }
});

export const {upsertSettingRaport} = SettingRaportSlice.actions;
export default SettingRaportSlice.reducer