import type { KeyPengolahanSaranRaportType, PengolahanSaranRaportType } from "~/domain/raport/types/PengolahanSaranRaport";
import type { SaranBukuIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";

export default class DtoSaranRaport{
    static fromPengolahanSaran(data:PengolahanSaranRaportType):Pick<NilaiRaportSheetType, KeyPengolahanSaranRaportType|keyof SaranBukuIndukType>{

        return {
            idbaris: data.idbaris,
            idsiswa: data.idsiswa,
            namasiswa: data.namasiswa,
            rombel: data.rombel,
            SARAN: data.SARAN
        }
    }
    static arrayFromPengolahanSaran(data:PengolahanSaranRaportType[]):Pick<NilaiRaportSheetType, KeyPengolahanSaranRaportType|keyof SaranBukuIndukType>[]{
        return data.map(this.fromPengolahanSaran);
    }
}