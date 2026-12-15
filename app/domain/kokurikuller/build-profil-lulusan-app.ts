import getOrCreateMap from "~/lib/getOrCreateMapper";
import type { ProfilLulusanAppType, ProfilLulusanSheetType } from "~/types/kokurikuler/profil-lulusan-sheet-type";

export default function buildProfilLulusanApp(data:ProfilLulusanSheetType[]):ProfilLulusanAppType[]{
    const mapping = new Map<string, {kode_dimensi:string, dataItem:ProfilLulusanSheetType[]}>();
    for(const item of data){
        const currentDimensi = getOrCreateMap(mapping, item.dimensi, ()=>({
            kode_dimensi: item.kode_dimensi,
            dataItem: []
        }));
        currentDimensi.dataItem.push(item);
    }

    return [...mapping.entries()].map(([dimensi, value])=>{
        const {kode_dimensi, dataItem} = value;
        return {
            dimensi,
            kode_dimensi,
            dataSubDimensi:dataItem

        }
    })

}