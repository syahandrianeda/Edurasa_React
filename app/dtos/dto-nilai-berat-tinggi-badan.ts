import type { PerkembanganFisikHalamanisiRaport } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";

export default class DtoNilaiBeratTinggiBadan{
    static fromSheet(data:NilaiRaportSheetType){
        for(const [key, value] of Object.entries(data)){
            if(key.includes('TINGGIBADAN')){

                continue;
            }

        }
        return {
            tinggiBadan:[],
            beratBadan: []
        }
    }
}