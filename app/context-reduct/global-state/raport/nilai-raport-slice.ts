import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {  NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type"

export type DataNilaiRaportSliceType = {
    data:NilaiRaportSheetType[],
    jenjang: number
    objKosong?:Record<string, string>
}

export type NilaiRaportSliceType = {
    data: DataNilaiRaportSliceType[],
    name: 'nilai_raport',
    loaded: boolean
}

const initialState:NilaiRaportSliceType= {
    data:[],
    name:'nilai_raport',
    loaded:false
}

const NilaiRaportSlice = createSlice({
    name:'nilai_raport',
    initialState,
    reducers: {
        upsertNilaiRaport(state, action:PayloadAction<DataNilaiRaportSliceType>){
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

                // action.payload.objKosong = action.payload.objKosong
                // state.data
                state.data[index].objKosong = action.payload.objKosong
        }
    }
});

export const {upsertNilaiRaport} = NilaiRaportSlice.actions;
export default NilaiRaportSlice.reducer;