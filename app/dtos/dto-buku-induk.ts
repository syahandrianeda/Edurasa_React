import type { BukuIndukSheetType } from "~/types/buku-induk/buku-induk-sheet-type";
import { resolveDate, resolveNumber } from "./_resolver";
import { getNumberFromString } from "~/lib/get-number";

export default class DtoBukuInduk {
    static fromSheet(data:Record<string, any>):BukuIndukSheetType{
        const result:BukuIndukSheetType = Object.create(null);

        /** number|null */
        const keyNumberNull = [
            "PA", "PKN", "BINDO", "MTK", "IPA", "IPS", "IPAS", "SBDP", "RUPA", "PJOK", "BSUND", "BING",
            "PA_kkm", "PKN_kkm", "BINDO_kkm", "MTK_kkm", "IPA_kkm", "IPS_kkm", "IPAS_kkm", "SBDP_kkm", "RUPA_kkm", "PJOK_kkm", "BSUND_kkm", "BING_kkm",
            "TINGGIBADAN_SEMESTER_1", "BERATBADAN_SEMESTER_1", "TINGGIBADAN_SEMESTER_2", "BERATBADAN_SEMESTER_2"
        ]
        const keyNumber = ["Sakit", "Ijin", "Alpa", 'idbaris', 'tokensiswa', 'semester'];
        const Tgl = ["TITIMANGSA_RAPORT"]

        for(const [key,value] of Object.entries(data)){
            if(keyNumberNull.includes(key)){
                (result as unknown as Record<string, number | null>)[key] = value === "" ? null : getNumberFromString(value);
                continue;
            }
            if(keyNumber.includes(key)){
                 (result as unknown as Record<string, number>)[key] = resolveNumber(value);
                 continue;
            }
            if(Tgl.includes(key)){
                (result as unknown as Record<string, Date|null>)[key] = resolveDate(value)
                continue;
            }

            (result as unknown as Record<string, string>)[key] = value
        }
        return result;
    }
    static arrayFromSheet(data:Record<string, any>[]):BukuIndukSheetType[]{
        return data.map(this.fromSheet);
    }

}