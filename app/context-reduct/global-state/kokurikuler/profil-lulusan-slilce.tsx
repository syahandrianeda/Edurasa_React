import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { ProfilLulusanSheetType } from "~/types/kokurikuler/profil-lulusan-sheet-type"

export type ProfilLulusanSliceType = {
    data: ProfilLulusanSheetType[],
    name: 'profil_lulusan',
    loaded: boolean
}

const initialState:ProfilLulusanSliceType = {
    data: [],
    name: 'profil_lulusan',
    loaded: false
}

const ProfileLulusanSlice = createSlice({
    name:'profil_lulusan',
    initialState,
    reducers: {
        upsertProfilLulusan(state, action:PayloadAction<ProfilLulusanSheetType[]>){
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
            state.name ="profil_lulusan";
        }
    }
});

export const {upsertProfilLulusan} = ProfileLulusanSlice.actions;
export default ProfileLulusanSlice.reducer;