import { useAppSelector } from "~/context-reduct/hook";
import { SettingPredikatCurrentRombel } from "~/context-reduct/selectores/setting-predikat-selector.";
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type";


export function initialDataSettingPredikat(rombel:string):SettingPredikatSheetType[]{
    if(rombel ==='') return [];
    const initialData: SettingPredikatSheetType[] = [
        { idbaris:0, rombel:rombel, index: 1, predikat: "Sangat Baik", min: 90, max: 100 },
        { idbaris:0, rombel:rombel,index: 2, predikat: "Baik", min: 80, max: 90 },
        { idbaris:0, rombel:rombel,index: 3, predikat: "Cukup", min: 70, max: 80 },
        { idbaris:0, rombel:rombel,index: 4, predikat: "Perlu Bimbingan", min: 0, max: 70 },
    ];
    return initialData;
}

/**
 * @param rombel 
 * @returns 
 */
export function useSettingPredikatData(rombel:string):SettingPredikatSheetType[]{
    const predikatServer = useAppSelector(SettingPredikatCurrentRombel);
    const predikatServerRombel = predikatServer?.filter(s=> s.rombel === rombel);
    const predikatDefault = initialDataSettingPredikat(rombel);
    
    if(predikatServerRombel.length > 0){
        return  predikatServerRombel
    }
    return predikatDefault

}