import { createSelector} from "@reduxjs/toolkit";
import type { RootState } from "../store";
import { AtpHasManySoalSelector } from "./bank-soal-selector";
import { PublikasiPaketSoalAppStaticSelector } from "./publikasi-paket-soal";
import { responTagihanCurrentJenjang } from "./daftar-tagihan-penilaian-siswa-selector";
import { selectSiswaWithValidation } from "./data-siswa-aktif";
import { InstanceDataTagihanPenilaianSector } from "./daftar-tagihan-penilaian-selector";
import BankSoalCollectionsBuilder from "~/domain/penilaian/infrastucture/BankSoalCollectionsBuilder";
import { PropertyKurikulumCurrentJenjang } from "./kurmer-selector";
import { SettingPredikatSelector } from "./setting-predikat-selector.";
import { CurrentSettingRaportJenjang } from "./setting-raport-selector";
import hasSameProperty from "~/lib/has-same-property-array-object";
import type { StrukturAtpType, StrukturCpType, StrukturTpType } from "~/domain/trees-struktur-kurikulum";
import type { InterfaceMapel } from "~/types/mapel/mapel";
import { NilaiRaportCurrentJenjangSelector } from "./nilai-raport-selector";
import type { NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";
import { getUniqueKeys } from "~/lib/get-unique-key-in-array-object";
import getOrCreateMap from "~/lib/getOrCreateMapper";
import { id } from "node_modules/date-fns/locale";

export type eRaportKurikulum = StrukturAtpType & StrukturTpType & StrukturCpType  &{
    kodeMapel:InterfaceMapel['kode']
}
export const eRaportKompetensiSelector = createSelector(
    [
        NilaiRaportCurrentJenjangSelector,
        CurrentSettingRaportJenjang
        
    ],
    ( nilaiRaport, setting) => {
        
        const mapelMapper = new Map<string, {kompetensiSelected:Map<string, Map<number, {id:number, description:string}>>}>()
        for(const nilai of nilaiRaport){
            const hasDataDeskripsi = nilai.dataDeskripsi;
            if(hasDataDeskripsi){
                for(const dataDeskripsi of hasDataDeskripsi){
                    const currentMapper = getOrCreateMap(mapelMapper, dataDeskripsi.kode, ()=>(
                        {
                            kompetensiSelected: new Map<string, Map<number, {id:number, description:string}>>(),

                        }
                    ));
                    const currentKompetensi = getOrCreateMap(currentMapper.kompetensiSelected, dataDeskripsi.kompetensi_type, ()=>( new Map<number, {id:number, description:string}>()));
                    getOrCreateMap(currentKompetensi, dataDeskripsi.id_max, ()=>({
                        id: dataDeskripsi.id_max,
                        description: dataDeskripsi.description_max
                    }))
                    getOrCreateMap(currentKompetensi, dataDeskripsi.id_min, ()=>({
                        id: dataDeskripsi.id_min,
                        description: dataDeskripsi.description_min
                    }))
                }

            }
            
        }

        return [...mapelMapper.entries()].map(([kodeMapel, dataKompetensi])=>{
            const dataKommpetensi = [...dataKompetensi.kompetensiSelected.values()];//.map(({id, description})=>({id, description}))
            return {
                kodeMapel,
                dataKommpetensi
            }
        })
    }
)