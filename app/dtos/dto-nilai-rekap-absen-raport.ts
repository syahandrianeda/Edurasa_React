import type { PengolahanRekapAbsensiRaport } from "~/domain/raport/types/rekap-absen-raport/pengolahan-rekap-raport";
import type { RekapAbsensiBukuIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";

export default class DtoRekapAbsenRaport{
    static fromPengolahanAbsensiRaport(data:PengolahanRekapAbsensiRaport):Pick<NilaiRaportSheetType,'idbaris'|'idsiswa'|'namasiswa'|'rombel'|keyof RekapAbsensiBukuIndukType>{
        const Sakit = data.dataAbsensi.Sakit || null;
        const Ijin = data.dataAbsensi.Ijin || null;
        const Alpa = data.dataAbsensi.Alpa || null;
        return {
            idbaris: data.idbaris,
            idsiswa: data.idsiswa,
            namasiswa: data.namasiswa,
            rombel: data.rombel,
            Sakit,
            Ijin,
            Alpa
            
        }
    }

    static arrayFromPengolahanNilaiRaport(data:PengolahanRekapAbsensiRaport[]):Pick<NilaiRaportSheetType,'idbaris'|'idsiswa'|'namasiswa'|'rombel'|keyof RekapAbsensiBukuIndukType>[]{
        return data.map(this.fromPengolahanAbsensiRaport);
    }
}