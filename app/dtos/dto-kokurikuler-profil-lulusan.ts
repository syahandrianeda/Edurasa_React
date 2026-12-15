import type {  ProfilLulusanAppType, ProfilLulusanSheetType } from "~/types/kokurikuler/profil-lulusan-sheet-type";
import { resolveNumber, resolveString } from "./_resolver";
import buildProfilLulusanApp from "~/domain/kokurikuller/build-profil-lulusan-app";

export default class DtoKokurikulerProfilLulusan{
    static fromSheet(data:Record<string, any>):ProfilLulusanSheetType{
        return {
            idbaris         : resolveNumber(data.idbaris),
            dimensi         : resolveString(data.dimensi),
            subdimensi      : resolveString(data.subdimensi),
            kode_dimensi    : resolveString(data.kode_dimensi),
            kode_subdimens  : resolveString(data.kode_subdimens),
            fokus_capaian   : resolveString(data.fokus_capaian)
        }
    }
    static arrayFromSheet(data:Record<string, any>[]):ProfilLulusanSheetType[]{
        return data.map(this.fromSheet);
    }
    static fromSheetToProfilLulusanAppType(data:Record<string, any>[]):ProfilLulusanAppType[]{
        const dataArray = DtoKokurikulerProfilLulusan.arrayFromSheet(data);
        return buildProfilLulusanApp(dataArray)
    }
    
}