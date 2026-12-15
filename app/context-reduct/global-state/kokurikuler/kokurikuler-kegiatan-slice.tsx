import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { KokurikulerKegiatanSheetType } from "~/types/kokurikuler/kokurikuler-kegiatan-sheet-type"

export type KokurikulerkegiatanSliceType = {
    name: 'kokurikuler_kegiatan',
    data: KokurikulerKegiatanSheetType[],
    loaded: boolean
}

const initialState:KokurikulerkegiatanSliceType = {
    name:'kokurikuler_kegiatan',
    data: [],
    loaded: false
}

const kokuriklerKegiatan = createSlice ( {
    name: 'kokurikuler_kegiatan', 
    initialState, 
    reducers: {
        upsertKokurikulerKegiatan(state, action:PayloadAction<KokurikulerKegiatanSheetType[]>){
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
            state.name ="kokurikuler_kegiatan";
        
        }
    }
});

export const {upsertKokurikulerKegiatan}  = kokuriklerKegiatan.actions;
export default kokuriklerKegiatan.reducer;