import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { KokurikulerKegiatanSheetType } from "~/types/kokurikuler/kokurikuler-kegiatan-sheet-type";
import type { KokurikulerTemaSheetType } from "~/types/kokurikuler/kokurikuler-tema-sheet-type";

export type KokurikulerTemaSliceType = {
    name:'kokurikuler_tema',
    data: KokurikulerTemaSheetType[],
    loaded: boolean
}

const initialState: KokurikulerTemaSliceType = {
    name: 'kokurikuler_tema',
    data: [],
    loaded:false
}

const KokurikulerTemaSlice = createSlice({
    name: 'kokurikuler_tema',
    initialState,
    reducers: {
        upsertKokurikulerTema(state, action:PayloadAction<KokurikulerTemaSheetType[]>){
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
            state.name ="kokurikuler_tema";
        }
    }
});

export const {upsertKokurikulerTema} = KokurikulerTemaSlice.actions;
export default KokurikulerTemaSlice.reducer;