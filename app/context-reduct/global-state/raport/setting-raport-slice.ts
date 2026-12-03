import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SettingRaportSheetType } from "~/types/raport/setting-raport-type";

export type DataSettingRaportSlice = {
    data: SettingRaportSheetType[],
    jenjang: number
}
export type SettingRaportSliceType = {
    data:DataSettingRaportSlice[],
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
        upsertSettingRaport(state, action:PayloadAction<DataSettingRaportSlice>){
            const index = state.data.findIndex(s=>s.jenjang === action.payload.jenjang);

                if(index === -1){
                    state.data.push(action.payload);
                    return;
                }
                
                const dataTab = state.data[index]
                
                action.payload.data.forEach(newItem => {
                    const itemIndex = dataTab.data.findIndex(
                        item => item.idbaris === newItem.idbaris
                    );

                    if (itemIndex === -1) {
                        dataTab.data.push(newItem);
                    } else {
                        dataTab.data[itemIndex] = newItem;
                    }
                });
                            
        }
    
    }
});

export const {upsertSettingRaport} = SettingRaportSlice.actions;
export default SettingRaportSlice.reducer