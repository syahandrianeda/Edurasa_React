import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { KktpSheetType } from "~/types/kktp/kktp-sheet";

type KktpSliceType = {
    data:KktpSheetType[],
    name:'kkmkktp',
    loaded:boolean
}

const initialState:KktpSliceType = {
    data:[],
    name:'kkmkktp',
    loaded:false
}

const KktpSlicer = createSlice({
    name:'kkmkktp',
    initialState,
    reducers: {
        upsertKktp( state, action: PayloadAction<KktpSheetType[]> ) {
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
                    
                state.name = 'kkmkktp'
                state.data = Array.from(dataMap.values());
                state.loaded= newData.length>0
                },
    }
});
export const {upsertKktp} = KktpSlicer.actions;
export default KktpSlicer.reducer