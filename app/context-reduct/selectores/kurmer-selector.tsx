import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import DTOCp from "~/dtos/dto-cp";
import DTOFaseTp from "~/dtos/dto-fase-tp";
import DTOAtp from "~/dtos/dto-atp";
import type { currentFase, resourcesKurikulum } from "~/types/kurikulum/kurikulum-type";
import OrmKurikulum from "~/domain/kurikulum/orm-kurikulum";
import { getNumberFromString } from "~/lib/get-number";
import { DtoMapelAllSelector } from "./mapel-selector";
import { getSessionRombel } from "~/infrastructures/session-storage/rombel-session";
import getFaseByRombel from "~/lib/get-fase-by-rombel";

// export const KurmerPureSelector = (state:RootState)=>state.kurmer;

export const KurmerDtoSelector = createSelector(
    [
        // (state:RootState)=>state.kurmer.dataCp,
        // (state:RootState)=>state.kurmer.dataTpFaseA,
        // (state:RootState)=>state.kurmer.dataTpFaseB,
        // (state:RootState)=>state.kurmer.dataTpFaseC,
        // (state:RootState)=>state.kurmer.dataAtp,
        (state:RootState)=>state.CP.data,
        (state:RootState)=>state.faseA.data,
        (state:RootState)=>state.faseB.data,
        (state:RootState)=>state.faseC.data,
        (state:RootState)=>state.Atp.data

    ],
    (cp, faseA, faseB, faseC, atp)=>{
        return {
            cp:DTOCp.arrayFromSheet(cp),
            fase:[
                    {
                        fase:'A',
                        data:DTOFaseTp.arrayFromSheet(faseA),
                        memberJenjang:[1,2]
                    },
                    {
                        fase:'B',
                        data:DTOFaseTp.arrayFromSheet(faseB),
                        memberJenjang:[3,4]
                    },
                    {
                        fase:'C',
                        data:DTOFaseTp.arrayFromSheet(faseC),
                        memberJenjang:[5,6]
                    },
                ],
            atp: DTOAtp.arrayFromSheet(atp)
        } as resourcesKurikulum
    }
);

export const DataKurikulumSelector = createSelector(
    [
        KurmerDtoSelector,
        DtoMapelAllSelector,
    ],
    (orm,mapel)=>{
        return new OrmKurikulum(orm, mapel).createData().data
    }
    
)

export const PropertyKurikulumMapelAktifSelector = createSelector(
    [
        DataKurikulumSelector,
        (state:RootState)=>state.fokusMapel.data.kode,
        (state:RootState)=>state.fokusRombel.value
    ],
    (data,kode,kelas)=>{
        const kelasLocal = getSessionRombel()
        const jenjang = getNumberFromString(kelas??kelasLocal)
        return {
            ...data.find(s=>s.mapel_kode === kode),
            currentFase:data.find(s=>s.mapel_kode === kode)?.fase.find(s=>s.memberJenjang.includes(jenjang))
        } as currentFase
    }
    
    
)

export const PropertyKurikulumCurrentJenjang= createSelector(
    [
        DataKurikulumSelector,
        (state:RootState)=>state.fokusRombel.value
    ],
    (data,kelas)=>{
        const kelasLocal = getSessionRombel();
        const namaFase = getFaseByRombel(kelas ?? '')
        const jenjang = getNumberFromString(kelas??kelasLocal);
        // data.filter(s=>s.fase.some(j=>j.faseName === namaFase && j.memberJenjang.includes(jenjang)))
        return data.map(kurikulum=>{
            const fase = kurikulum.fase.filter(fase=>fase.faseName === namaFase);
            return {
                ...kurikulum,
                fase
            }
        })
    }
    
    
)
