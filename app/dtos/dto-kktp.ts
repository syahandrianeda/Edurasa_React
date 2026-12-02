import type { KktpSheetType } from "~/types/kktp/kktp-sheet";
import { resolveNumber, resolveString } from "./_resolver";

export default class DtoKktp{
    static fromApi(data:KktpSheetType):KktpSheetType{
        return {
            idbaris:resolveNumber(data.idbaris),
            jenjang: resolveNumber(data.jenjang),
            kkm: resolveNumber(data.kkm),
            kodemapel:resolveString(data.kodemapel),
            pengayaan:resolveNumber(data.pengayaan)

        }
    }
    static arrayFromApi(data:KktpSheetType[]):KktpSheetType[]{
        return data.map(this.fromApi);
    }
    static toSheet(data:KktpSheetType):KktpSheetType{
         return {
            idbaris:resolveNumber(data.idbaris),
            jenjang: resolveNumber(data.jenjang),
            kkm: data.kkm? resolveNumber(data.kkm): null,
            kodemapel:resolveString(data.kodemapel),
            pengayaan:data.pengayaan? resolveNumber(data.pengayaan):null

        }
    }

    static arrayToSheet(data:KktpSheetType[]):KktpSheetType[]{
        return data.map(this.toSheet);
    }
}