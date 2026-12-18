import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RaportKokurikulerSheetType } from "~/types/kokurikuler/raport-kokurikuler-sheet-type"

export type DataRaportKokurikulerSlice = {
    data:RaportKokurikulerSheetType[],
    jenjang:number
}

export type RaportKokurikulerSliceType = {
    data: DataRaportKokurikulerSlice[],
    name: 'raport_kokurikuler',
    loaded: boolean
}

const initialState: RaportKokurikulerSliceType = {
    data: [],
    name: 'raport_kokurikuler',
    loaded: false,
}

const RaportKokurikulerSlice = createSlice(
    {
        name: 'raportKokurikuler',
        initialState,
        reducers: {
            upsertRaportKokurikuler(state, action:PayloadAction<DataRaportKokurikulerSlice>){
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

    }
)

export const {upsertRaportKokurikuler} = RaportKokurikulerSlice.actions;
export default RaportKokurikulerSlice.reducer;