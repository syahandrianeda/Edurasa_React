import type { EkskrakurikurikulerDataType, NilaiEkskulSiswa } from "~/domain/ekstrakurikuler/ekstrakurikuler-type";
import type { EkstrakurikulerRaportInterface } from "~/domain/raport/types/EkstrakurikulerRaportInterface";
import { getNumberFromString } from "~/lib/get-number";
import getOrCreateMap from "~/lib/getOrCreateMapper";
import type { EkstrukurikulerBukuIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";

export default class DtoNilaiEkskul{
    static fromSheet(data:NilaiRaportSheetType): EkskrakurikurikulerDataType{
        const mapperEkskul = new Map<number, string[]>();
        for(const [key, value] of Object.entries(data)){
            if(key.includes('EKSKUL_')){
                const no = getNumberFromString(key);
                const currentKey = getOrCreateMap(mapperEkskul, no, ()=>([]));
                currentKey.push(key);
            }
        }
        const nilaiEkskul: NilaiEkskulSiswa[] = [];
        [...mapperEkskul.keys()].forEach(no=>{
           const keyName = `EKSKUL_${no}_NAMA`;
           const keyNilai = `EKSKUL_${no}_NILAI`;
           const keyKeterangan = `EKSKUL_${no}_KETERANGAN`;
           const detectNotNulull = (data as unknown as Record<string, string>)[keyName] ?? null;
           if(detectNotNulull){
               const ob =  {
                   ekskul_name: (data as unknown as Record<string, string>)[keyName] ?? null,
                   ekskul_nilai: (data as unknown as Record<string, string>)[keyNilai] ?? null,
                   ekskul_deskripsi: (data as unknown as Record<string, string>)[keyKeterangan]?? null,
               }
               nilaiEkskul.push(ob);

           }
        })
        const countEkskul = nilaiEkskul.filter(s=>Boolean(s.ekskul_name)).length;
        return {
            idbaris: data.idbaris,
            idsiswa:data.idsiswa,
            namasiswa: data.namasiswa,
            nilaiEkskul,
            countEkskul
        }
    }
    static arrayFromSheet(data:NilaiRaportSheetType[]):EkskrakurikurikulerDataType[]{
        return data.map(this.fromSheet)
    }

    static fromEkstrakurikulerDataToSheet(data:EkskrakurikurikulerDataType):Pick<NilaiRaportSheetType,"idbaris"|"idsiswa"|keyof EkstrukurikulerBukuIndukType>{
        const ekskulResult:EkstrukurikulerBukuIndukType = Object.create(null);
        const sourceEkskul = data.nilaiEkskul;
        let i = 1
        for(const ekskul of sourceEkskul){
            const v = ekskul.ekskul_name
            const keyEkskulName = `EKSKUL_${i}_NAMA` as keyof EkstrukurikulerBukuIndukType;
            const keyEkskulNilai = `EKSKUL_${i}_NILAI` as keyof EkstrukurikulerBukuIndukType;
            const keyEkskulKeterangan = `EKSKUL_${i}_KETERANGAN` as keyof EkstrukurikulerBukuIndukType;
            ekskulResult[keyEkskulName] = ekskul.ekskul_name ?? '';
            ekskulResult[keyEkskulNilai] = ekskul.ekskul_nilai ?? '';
            ekskulResult[keyEkskulKeterangan] = ekskul.ekskul_deskripsi ?? '';
            i++;
        }
        return {
            idbaris: data.idbaris,
            idsiswa:data.idsiswa,
            ...ekskulResult
        }

    }

    static arrayFromEkstrakurikulerDataToSheet(data:EkskrakurikurikulerDataType[]):Pick<NilaiRaportSheetType,"idbaris"|"idsiswa"|keyof EkstrukurikulerBukuIndukType>[]{
        return data.map(this.fromEkstrakurikulerDataToSheet);
    }

    static fromOlahEkskulToSheet(data:EkskrakurikurikulerDataType, headerEkskul?:EkstrukurikulerBukuIndukType):Pick<NilaiRaportSheetType,"idbaris"|"idsiswa"|keyof EkstrukurikulerBukuIndukType>{
        const ekskulResult:EkstrukurikulerBukuIndukType = Object.create(headerEkskul ?? null);
        const sourceEkskul = data.nilaiEkskul;
        let i = 1
        for(const ekskul of sourceEkskul){
            const v = ekskul.ekskul_name
            const keyEkskulName = `EKSKUL_${i}_NAMA` as keyof EkstrukurikulerBukuIndukType;
            const keyEkskulNilai = `EKSKUL_${i}_NILAI` as keyof EkstrukurikulerBukuIndukType;
            const keyEkskulKeterangan = `EKSKUL_${i}_KETERANGAN` as keyof EkstrukurikulerBukuIndukType;
            ekskulResult[keyEkskulName] = ekskul.ekskul_name ?? '';
            ekskulResult[keyEkskulNilai] = ekskul.ekskul_nilai ?? '';
            ekskulResult[keyEkskulKeterangan] = ekskul.ekskul_deskripsi ?? '';
            // ekskulResult = Object.assign({}, headerEkskul, {
            //     [keyEkskulName] : ekskul.ekskul_name ?? '',
            //     [keyEkskulNilai] : ekskul.ekskul_nilai ?? '',
            //     [keyEkskulKeterangan] : ekskul.ekskul_deskripsi ?? ''
            // })
            i++;
        }
        
        const newObject = Object.create(ekskulResult);
        if(headerEkskul){
            for(const key  of Object.keys(headerEkskul)){
                newObject[key as keyof EkstrukurikulerBukuIndukType] = ekskulResult[key as keyof EkstrukurikulerBukuIndukType] ?? ''
            }
            
        }
        
        if(data.idsiswa === 757){
            console.log({ekskulResult, newObject, headerEkskul})
        }
        return {
            idbaris: data.idbaris,
            idsiswa:data.idsiswa,
            ...newObject
        }
    }

    static arrayFromOahEkskulToSheet(data:EkskrakurikurikulerDataType[], headerEkskul?:EkstrukurikulerBukuIndukType):Pick<NilaiRaportSheetType,"idbaris"|"idsiswa"|keyof EkstrukurikulerBukuIndukType>[]{
        return data.map(m=>DtoNilaiEkskul.fromOlahEkskulToSheet(m, headerEkskul))
    }
}