import type { KesehatanRaportInterface } from "~/domain/raport/types/KesehatanRaportInterface";
import type { KondisiKesehatanBukuIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { NilaiRaportAppType, NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";

export default class DtoNilaiRiwayatKesehatan{
    static fromSheetToKesehatanRaportInterface(data:NilaiRaportSheetType):KesehatanRaportInterface{
        return {
            pendengaran: data.PENDENGARAN ?? '',
            penglihatan: data.PENGLIHATAN ?? '',
            gigi: data.GIGI ?? '',
            lainnya: data.KESEHATANLAIN ?? ''
        }
    }
    static arrayFromSheetToKesehatanRaportInterface(data:NilaiRaportSheetType[]):KesehatanRaportInterface[]{
        return data.map(this.fromSheetToKesehatanRaportInterface)
    }

    static fromNilaiRaportAppTypeToNilaiRaportSheetType(data:Pick<NilaiRaportAppType, "idbaris"|"idsiswa"|"namasiswa"|"dataKesehatan">):Pick<NilaiRaportSheetType,"idbaris"|"idsiswa"|keyof KondisiKesehatanBukuIndukType>{
        
        return {
            idbaris: data.idbaris,
            idsiswa:        data.idsiswa,
            PENDENGARAN:    data.dataKesehatan?.pendengaran ?? "",
            PENGLIHATAN:    data.dataKesehatan?.penglihatan ?? "",
            GIGI:            data.dataKesehatan?.gigi ?? '',
            KESEHATANLAIN:  data.dataKesehatan?.lainnya
        }
    }

    static arrayFromRaportAppTypNilaiRaportSheetType(data:Pick<NilaiRaportAppType, "idbaris"|"idsiswa"|"namasiswa"|"dataKesehatan">[]):Pick<NilaiRaportSheetType,"idbaris"|"idsiswa"|keyof KondisiKesehatanBukuIndukType>[]{
        return data.map(this.fromNilaiRaportAppTypeToNilaiRaportSheetType)
    }
}