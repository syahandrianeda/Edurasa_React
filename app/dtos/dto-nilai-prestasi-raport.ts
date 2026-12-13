import type { PrestasiRaportInterface } from "~/domain/raport/types/PrestasiRaportInterface";
import type { NilaiRaportAppType, NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";
import { resolveString } from "./_resolver";
import { getNumberFromString } from "~/lib/get-number";
import getOrCreateMap from "~/lib/getOrCreateMapper";
import type { PrestasiBukuIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { PengolahanPrestasiRaport } from "~/domain/prestasi-siswa/prestasi-raport-type";

export default class DtoNilaiPrestasi{
    static fromSheet(data:NilaiRaportSheetType):PrestasiRaportInterface[]{
        const result:PrestasiRaportInterface[] = []
        const koleksiKey = new Map<number, string[]>()
        for(const [key, value] of Object.entries(data)){
            if(key.includes('PRESTASI_')){
                const noUrut = getNumberFromString(key);
                const curNoUrut = getOrCreateMap(koleksiKey, noUrut, ()=>([]));
                curNoUrut.push(value);

            }
        };
        for(const noUrut of koleksiKey.keys()){
            const keyNama = `PRESTASI_${noUrut}_NAMA`;
            const keyKeterangan = `PRESTASI_${noUrut}_KETERANGAN`;
            const nama = (data as unknown as PrestasiBukuIndukType)[keyNama as keyof PrestasiBukuIndukType]
            const keterangan = (data as unknown as PrestasiBukuIndukType)[keyKeterangan as keyof PrestasiBukuIndukType]

            if(!nama || nama === ''){
                continue
            }
            const dataResult = {
                noUrut,
                nama,
                keterangan
            };
            result.push(dataResult);
        }

        return result;
    }
    static fromApp(data:PengolahanPrestasiRaport):Pick<NilaiRaportSheetType,'idbaris'|'idsiswa'|'namasiswa'|'rombel'|keyof PrestasiBukuIndukType>{
        const prestasi:PrestasiBukuIndukType = Object.create(null);
        for(const item of data.dataPrestasi){
            const {noUrut, nama, keterangan} = item;
            const keyNama= `PRESTASI_${noUrut}_NAMA` as keyof PrestasiBukuIndukType;
            const keyKeterangan= `PRESTASI_${noUrut}_KETERANGAN` as keyof PrestasiBukuIndukType;
            prestasi[keyNama] = nama;
            prestasi[keyKeterangan] = keterangan;
        }

        return {
            idbaris: data.idbaris,
            idsiswa: data.idsiswa,
            namasiswa: data.namasiswa,
            rombel: data.rombel,
            ...prestasi


        }
    }

    static arrayFromApp(data:PengolahanPrestasiRaport[]):Pick<NilaiRaportSheetType,'idbaris'|'idsiswa'|'namasiswa'|'rombel'|keyof PrestasiBukuIndukType>[]{
        return data.map(this.fromApp);
    }
}