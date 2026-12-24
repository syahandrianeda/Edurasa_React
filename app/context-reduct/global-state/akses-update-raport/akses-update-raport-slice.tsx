import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { AksesUpdateRaportSheetType } from "~/types/akses-raport/akses-raport-sheet-type"

export type AksesUpdateRaportSliceType = {
    data: AksesUpdateRaportSheetType[],
    name:'akses_update_raport',
    loaded:boolean
}

const initialState:AksesUpdateRaportSliceType = {
    data: [], 
    name:'akses_update_raport',
    loaded: false
}

const AksesUpdateRaportSlice = createSlice(
    {
        name:'akses_update_raport',
        initialState, 
        reducers:{
            upsertAksesUpdateRaport(state, action:PayloadAction<AksesUpdateRaportSheetType[]>){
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
                        state.name = 'akses_update_raport'
                        state.data = Array.from(dataMap.values());
                        // state.loaded=action.payload.length>0
            }
        }
    }
)

export const {upsertAksesUpdateRaport} = AksesUpdateRaportSlice.actions;
export default AksesUpdateRaportSlice.reducer;