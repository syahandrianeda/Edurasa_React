import { KoleksiMapel } from "~/domain/mapel/koleksi-mapel";
import type { TypeStrukturRefrenceDescription } from "~/domain/raport/types/TypeStrukturRefrenceDescription";
import getOrCreateMap from "~/lib/getOrCreateMapper";
import type { DeskripsiMapelIndukType, NilaiMapelIndukType, PredikatMapelIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { KompetensiTerrendahIndukType, KompetensiTertitnggiIndukType, PredikatTerendahKompetensiIndukType, PredikatTertinggiKompetensiIndukType } from "~/types/buku-induk/PredikatTertinggiKompetensiIndukType";
import type { DataDeskripsiRaportSheetType, DeskripsiRaportAppType, NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";

export default class DtoNilaiPengetahuanRaport{
    static fromSheetToDataDeskripsiRaportSheetType(data:NilaiRaportSheetType):Partial<DataDeskripsiRaportSheetType>|undefined{
        const dataArray = DtoNilaiPengetahuanRaport.fromSheetToArrayDataDeskripsiRaportSheetType(data);
        if(dataArray && dataArray.length> 0){
            return dataArray.filter(Boolean).reduce((a,b)=>({...a,...b}))
        }
    }
    static keySpreadSheet(kode:string):Record<string, string>{
        return {
            mapel_predikat: `${kode}_predikat`,
            mapel_deskripsi: `${kode}_deskripsi`,
            mapel_kdmin: `kdmin_${kode}`,
            mapel_kdmaks: `kdmaks_${kode}`,
            mapel_predikat_kdmaks: `predikat_kdmaks_${kode}`,
            mapel_predikat_kdmin:  `predikat_kdmin_${kode}`,
            mapel_refrence:`${kode}_kompetensi`
        }
    }
    static fromSheetToArrayDataDeskripsiRaportSheetType(data:NilaiRaportSheetType):Partial<DataDeskripsiRaportSheetType>[]{
        const keyKode = KoleksiMapel.map(m=>m.kode);
        const keyKode_predikatMapel = KoleksiMapel.map(m=>this.keySpreadSheet(m.kode).mapel_predikat);
        const keyKode_kompetensi = KoleksiMapel.map(m=>this.keySpreadSheet(m.kode).mapel_predikat);
        const keyKode_deskripsi = KoleksiMapel.map(m=>this.keySpreadSheet(m.kode).mapel_deskripsi);
        const keyKode_kdmin = KoleksiMapel.map(m=>this.keySpreadSheet(m.kode).mapel_kd_min);
        const keyKode_kdmax = KoleksiMapel.map(m=>this.keySpreadSheet(m.kode).mapel_kdmaks);
        const keyKode_kdmin_predikat = KoleksiMapel.map(m=>this.keySpreadSheet(m.kode).mapel_predikat_kdmin);
        const keyKode_kdmaks_predikat = KoleksiMapel.map(m=>this.keySpreadSheet(m.kode).mapel_predikat_kdmaks);
                // const keyKode_predikatMapel = KoleksiMapel.map(m=>m.kode + '_predikat');
                // const keyKode_deskripsi = KoleksiMapel.map(m=>m.kode + '_deskripsi');
                // const keyKode_kdmin = KoleksiMapel.map(m=>'kdmin_'+m.kode);
                // const keyKode_kdmax = KoleksiMapel.map(m=>'kdmaks_'+m.kode);
                // const keyKode_kdmin_predikat = KoleksiMapel.map(m=>'predikat_kdmin_'+m.kode);
                // const keyKode_kdmaks_predikat = KoleksiMapel.map(m=>'predikat_kdmaks_'+m.kode);

                const results:(Partial<DataDeskripsiRaportSheetType>)[] = [];
        
                for(const [kode, nilai] of Object.entries(data)){
                    const result:Partial<DataDeskripsiRaportSheetType> = Object.create(null);
                    if(keyKode.includes(kode)){
                        (result as unknown as Record<string, number|null>)[kode] = typeof nilai === "number"
                            ? nilai
                            : typeof nilai === "string" && nilai.trim() !== ""
                                ? Number.isFinite(Number(nilai)) ? Number(nilai) : null
                                : null;
                    }
         
                    if(keyKode_deskripsi.includes(kode)){
                        (result as unknown as Record<string, string|undefined>)[kode] = typeof nilai === 'string' ? nilai :undefined;
                    }
                    if(keyKode_kompetensi.includes(kode)){
                        (result as unknown as Record<string, string|undefined>)[kode] = typeof nilai === 'string' ? nilai :undefined;
                    }
         
                    if(keyKode_kdmin.includes(kode)){
                        (result as unknown as Record<string, number|null|undefined>)[kode] = typeof nilai === "number"
                            ? nilai
                            : typeof nilai === "string" && nilai.trim() !== ""
                                ? Number.isFinite(Number(nilai)) ? Number(nilai) : null
                                : undefined;
                    }
                    if(keyKode_kdmax.includes(kode)){
                        (result as unknown as Record<string, number|null|undefined>)[kode] = typeof nilai === "number"
                            ? nilai
                            : typeof nilai === "string" && nilai.trim() !== ""
                                ? Number.isFinite(Number(nilai)) ? Number(nilai) : null
                                : undefined;
                    }
                    if(keyKode_kdmin_predikat.includes(kode)){
                        (result as unknown as Record<string, string|undefined>)[kode] = typeof nilai === 'string' ? nilai :undefined;
                    }
                    if(keyKode_kdmaks_predikat.includes(kode)){
                        (result as unknown as Record<string, string|undefined>)[kode] = typeof nilai === 'string' ? nilai :undefined;
                    }
                    if(keyKode_predikatMapel.includes(kode)){
                        (result as unknown as Record<string, string|undefined>)[kode] = typeof nilai === 'string' ? nilai :undefined;
                    }
                    if(Object.keys(result).length>0){
                        results.push(result);
                    }
                }
                // const final:DeskripsiRaportAppType[] = results.map(m=>m);//Object.fromEntries([...resultMap.entries()].map(([key,value])=>([[key],value])))
                
                return results
    }
    static fromSheetToDataRaportAppType( data:NilaiRaportSheetType):DeskripsiRaportAppType[]{
        const dataDeskripsiPengetahuan = DtoNilaiPengetahuanRaport.fromSheetToArrayDataDeskripsiRaportSheetType(data);
        const koleksiKodeMapel = KoleksiMapel.map(m=>m.kode);
        const mappingKey = new Map<string, Partial<DataDeskripsiRaportSheetType>[]>();
        for(const itemData of dataDeskripsiPengetahuan){
            for(const [key, value] of Object.entries(itemData)){
                for(const kode of koleksiKodeMapel){
                    if(key.includes(kode)){
                        const currentKode = getOrCreateMap(mappingKey, kode, ()=>([]));;
                        currentKode.push(itemData)
                    }
                }
            }
        }
        
        const result:DeskripsiRaportAppType[]= [...mappingKey.entries()].map(([kode,valueKode])=>{
            const dataObjek = valueKode.reduce((a,b)=>({...a,...b}));
            /**
             * const keyKode_deskripsi = KoleksiMapel.map(m=>m.kode + '_deskripsi');
                const keyKode_kdmin = KoleksiMapel.map(m=>'kdmin_'+m.kode);
                const keyKode_kdmax = KoleksiMapel.map(m=>'kdmaks_'+m.kode);
                const keyKode_kdmin_predikat = KoleksiMapel.map(m=>'predikat_kdmin_'+m.kode);
                const keyKode_kdmaks_predikat = KoleksiMapel.map(m=>'predikat_kdmaks_'+m.kode);
             */
            const keyNilaiMapel         = kode as keyof NilaiMapelIndukType;
            const key_idMax             = this.keySpreadSheet(`kdmaks_${kode}`).mapel_kdmaks as keyof KompetensiTertitnggiIndukType;
            const key_idMin             = this.keySpreadSheet(`kdmaks_${kode}`).mapel_kdmin as keyof KompetensiTerrendahIndukType;
            const key_predikat_max      = this.keySpreadSheet(`kdmaks_${kode}`).mapel_predikat_kdmaks as keyof PredikatTertinggiKompetensiIndukType;
            const key_predikat_min      = this.keySpreadSheet(`kdmaks_${kode}`).mapel_predikat_kdmin as keyof PredikatTerendahKompetensiIndukType;
            const key_predikat_mapel    = this.keySpreadSheet(`kdmaks_${kode}`).mapel_predikat as keyof PredikatMapelIndukType;
            const key_deskripsi_raport = this.keySpreadSheet(`kdmaks_${kode}`).mapel_description as keyof DeskripsiMapelIndukType;
            const keyKode_kompetensi = this.keySpreadSheet(`kdmaks_${kode}`).mapel_refrence;// as keyof TypeStrukturRefrenceDescription;
            
            // const keyNilaiMapel = kode as keyof NilaiMapelIndukType;
            // const key_idMax = `kdmaks_${kode}` as keyof KompetensiTertitnggiIndukType;
            // const key_idMin = `kdmin_${kode}` as keyof KompetensiTerrendahIndukType;
            // const key_predikat_max = `predikat_kdmaks_${kode}` as keyof PredikatTertinggiKompetensiIndukType;
            // const key_predikat_min = `predikat_kdmin_${kode}` as keyof PredikatTerendahKompetensiIndukType;
            // const key_predikat_mapel= `${kode}_predikat` as keyof PredikatMapelIndukType;
            // const key_deskripsi_raport = `${kode}_deskripsi` as keyof DeskripsiMapelIndukType;
            

            return {
                kode,
                nilai_raport: (dataObjek as unknown as NilaiMapelIndukType)?.[keyNilaiMapel] ?? null,
                id_max: (dataObjek as unknown as  KompetensiTertitnggiIndukType)?.[key_idMax] ?? null,
                id_min: (dataObjek as unknown as  KompetensiTerrendahIndukType)?.[key_idMin] ?? null, 
                predikat_max: (dataObjek as PredikatTertinggiKompetensiIndukType)?.[key_predikat_max] ?? '',
                predikat_min: (dataObjek as PredikatTerendahKompetensiIndukType)?.[key_predikat_min] ?? '',
                // description_max:'',
                // description_min:'',
                kompetensi_type:(dataObjek as Record<string, TypeStrukturRefrenceDescription>)?.[keyKode_kompetensi] ?? 'tp',
                predikat_mapel: (dataObjek as PredikatMapelIndukType)?.[key_predikat_mapel] ?? '',
                deskripsi: (dataObjek as DeskripsiMapelIndukType)?.[key_deskripsi_raport] ?? ''

                
            }
        })
        return result;
    }
}