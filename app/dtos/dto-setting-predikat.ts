import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type";
import { resolveNumber, resolveString } from "./_resolver";

export default class DtoSettingPredikat{
    static fromSheet(data:Record<string, any>):SettingPredikatSheetType{
        return {
            idbaris: resolveNumber(data.idbaris),
            rombel: resolveString(data.rombel),
            index: resolveNumber(data.index),
            predikat: resolveString(data.predikat),
            min: resolveNumber(data.min),
            max: resolveNumber(data.max)
            
        }
    }
    static arrayFromSheet(data:Record<string, any>[]):SettingPredikatSheetType[]{
        return data.map(this.fromSheet)
    }
}