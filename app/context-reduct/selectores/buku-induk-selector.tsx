import DtoBukuInduk from "~/dtos/dto-buku-induk";
import type { RootState } from "../store";
import { createSelector } from "@reduxjs/toolkit";
import { getNumberFromString } from "~/lib/get-number";
import { DataSiswaAktifJenjang, DataSiswaAktifRombel } from "./data-siswa-aktif";
import { getRiwayatSemesterWithJenjang } from "~/lib/get-riwayat-semester";

export const PureBukuIndukSelector = (state:RootState)=>state.bukuInduk;

export const DtoBukuIndukSelector = createSelector(
    [
        PureBukuIndukSelector
    ],
    (dto)=>{
        
        return dto.data.map(m=>{
            const data = DtoBukuInduk.arrayFromSheet(m.data);
            return {
                ...m,
                data
            }
        })
    }
);

export const BukuIndukCurrentSiswaJenjang = createSelector(
    [
        DtoBukuIndukSelector,
        DataSiswaAktifJenjang
    ],
    (dto, siswaJenjang)=>{
       
        const idCollection = siswaJenjang.map(m=>m.id);
        return dto.filter(s=>s.data.some(s=>idCollection.includes(s.tokensiswa))).map(m=>{
            const data = m.data.filter(s=>idCollection.includes(s.tokensiswa));
            return {
                ...m,
                data
            }
        })
        

    }
)
export const BukuIndukCurrentAktifCurrentRombel= createSelector(
    [
        DtoBukuIndukSelector,
        DataSiswaAktifRombel
    ],
    (dto, siswaJenjang)=>{
       
        const idCollection = siswaJenjang.map(m=>m.id);
        return dto.filter(s=>s.data.some(s=>idCollection.includes(s.tokensiswa))).map(m=>{
            const data = m.data.filter(s=>idCollection.includes(s.tokensiswa));
            return {
                ...m,
                data
            }
        })
        

    }
)

export const LastBukuIndukCurrentRombel = createSelector(
    [
        BukuIndukCurrentAktifCurrentRombel, 
        (state:RootState)=>state.fokusRombel.value
    ],
    (dto, rombel)=>{
        if(!rombel) return [];
        const jenjang = getNumberFromString(rombel);
        const riwayatTapel = getRiwayatSemesterWithJenjang(jenjang, new Date());
        const dataTapelTerakhir = riwayatTapel.at(0);
        if(!dataTapelTerakhir) return [];
        const foundIndukLastTapel = dto.find(s=>s.tapel === dataTapelTerakhir.tapel);
        if(!foundIndukLastTapel) return [];
        return foundIndukLastTapel.data.filter(s=>s.semester === dataTapelTerakhir.semester);
    }
)
