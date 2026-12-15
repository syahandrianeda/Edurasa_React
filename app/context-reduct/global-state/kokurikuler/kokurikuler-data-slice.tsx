import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { DataKokurikulerSheetType } from "~/types/kokurikuler/data-kokurikuler-sheet-type"
import reducer from "../auth-slice";


export type KokurikulerDataSliceType = {
    name:'data_kokurikuler',
    data: DataKokurikulerSheetType[],
    loaded:boolean,
}

const initialState:KokurikulerDataSliceType = {
    name: 'data_kokurikuler',
    data: [],
    loaded: false
}

const KokurikulerDataSlice = createSlice({
    name: 'data_kokurikuler',
    initialState,
    reducers:{
        upsertKokurikulerData(state, action:PayloadAction<DataKokurikulerSheetType[]>){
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

            state.data = Array.from(dataMap.values());

            state.loaded = true;
            state.name ="data_kokurikuler";
        }
    }
});

export const {upsertKokurikulerData} = KokurikulerDataSlice.actions;
export default KokurikulerDataSlice.reducer;