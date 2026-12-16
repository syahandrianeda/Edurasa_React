import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { KelompokKokurikulerSheetType } from "~/types/kokurikuler/kelompok-kokurikuler-type"

export type KelompokKokurikulerSliceType = {
    name    : 'kelompok_kokurikuler',
    data    : KelompokKokurikulerSheetType[],
    loaded  : boolean
}

const initialState:KelompokKokurikulerSliceType = {
    name    :'kelompok_kokurikuler',
    data    : [],
    loaded  : false
}

const KelompokKokurikulerSlice = createSlice(
    {
        name: 'kelompok_kokurikuler',
        initialState, 
        reducers: {
            upsertKelompokKokurikuler(state, action:PayloadAction<KelompokKokurikulerSheetType[]>){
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
                state.name ="kelompok_kokurikuler";

            }
        }
    }
)

export const {upsertKelompokKokurikuler} = KelompokKokurikulerSlice.actions;
export default KelompokKokurikulerSlice.reducer;