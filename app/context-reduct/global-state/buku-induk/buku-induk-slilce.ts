import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BukuIndukSheetType } from "~/types/buku-induk/buku-induk-sheet-type";

export type DataBukuIndukSliceType = {
    data:BukuIndukSheetType[],
    tapel:number,
    objekKosong?:Record<string, any>,
}

export type BukuIndukSliceType = {
    data:DataBukuIndukSliceType[],
    name:'bukuInduk',
    loaded:boolean
}

const initialState:BukuIndukSliceType = {
    data: [],
    name:'bukuInduk',
    loaded:false
}

const BukuIndukSlice = createSlice({
    name:'bukuInduk',
    initialState,
    reducers:{
        upsertBukuInduk(state, action:PayloadAction<DataBukuIndukSliceType>){
            const index = state.data.findIndex(s=>s.tapel === action.payload.tapel);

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
                state.data[index].objekKosong = action.payload.objekKosong
        }
    }
});

export const {upsertBukuInduk} = BukuIndukSlice.actions;
export default BukuIndukSlice.reducer;