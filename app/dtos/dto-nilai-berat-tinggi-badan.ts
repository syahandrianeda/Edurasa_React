import type { PerkembanganFisikHalamanisiRaport } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType";
import type { PengolahanPerkembanganFisik } from "~/domain/raport/types/perkembangan-fisik/pengolahan-perkembangan-fisik";
import type { BeratBadanIndukType, TinggiBadangIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";

export default class DtoNilaiBeratTinggiBadan{
    
    static fromDataPerkembanganFisik(data:PengolahanPerkembanganFisik):Pick<NilaiRaportSheetType,"idbaris"|"idsiswa"|"namasiswa"|"rombel"|keyof BeratBadanIndukType| keyof TinggiBadangIndukType>{
        return {
            idbaris: data.idbaris,
            idsiswa: data.idsiswa,
            namasiswa: data.namasiswa,
            rombel: data.rombel,
            ...data.dataTinggiBadan,
            ...data.dataBeratBadan

        }
    }

    static arrayFromDataPerkembanganFisik(data:PengolahanPerkembanganFisik[]):Pick<NilaiRaportSheetType,"idbaris"|"idsiswa"|"namasiswa"|"rombel"|keyof BeratBadanIndukType| keyof TinggiBadangIndukType>[]{
        return data.map(this.fromDataPerkembanganFisik)
    }
}