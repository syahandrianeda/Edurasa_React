import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type";

export type SettingPredikatSliceTYpe = {
    data: SettingPredikatSheetType[],
    name: 'setting_predikat',
    loaded: boolean
}

const initialState:SettingPredikatSliceTYpe = {
    data: [],
    name: "setting_predikat",
    loaded: false
}

const SettingPredikatSlice = createSlice({
    name:'setting_predikat',
    initialState, 
    reducers: {
        upsertSettingPredikat(state, action:PayloadAction<SettingPredikatSheetType[]>){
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
                        // state.name = 
                        state.data = Array.from(dataMap.values());
                        state.loaded=action.payload.length>0
        }
    }

});

export const {upsertSettingPredikat} = SettingPredikatSlice.actions;
export default SettingPredikatSlice.reducer;