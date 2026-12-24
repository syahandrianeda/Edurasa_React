import getOrCreateMap from "~/lib/getOrCreateMapper";
import type { NilaiMapelIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import type { KelompokDataItemNilaiRaport } from "../types/halaman-raport/HalamanIsiRaportType";
import { MAPEL_CODES } from "~/domain/mapel/orm-mapel-refactored";


export type KoleksiMapelInduk = {
    kode: string,
    nama_mapel_ijazah: string,
    data: jp_mapelApp[]
}

export default class NilaiMapelIndukBuilder{
    /** 
     * pengelompokkan mata pelajaran hanya membedakan mata pelajaran pendidikan agama saja, selainnya dikembalikan ke identitas mata pelajaran
     * asal
     * 
    */

    static getMapelBukuInduk(mapel:jp_mapelApp[]):KoleksiMapelInduk[]{
        const mapping = new Map<string, {namaMapelIjazah:string, items:jp_mapelApp[]}>();
        for(const itemMapel of mapel){
            if(itemMapel.source.kode_umum === 'PA'){
                const currentMapelAgama = getOrCreateMap(mapping, 'PA', ()=>({
                    namaMapelIjazah: itemMapel.nama_mapel_ijazah,
                    items: []
                }));
                currentMapelAgama.items.push(itemMapel);
            }else{
                const currentMapel = getOrCreateMap(mapping, itemMapel.kode, ()=>({
                    namaMapelIjazah: itemMapel.nama_mapel_ijazah,
                    items: []
                }));
                currentMapel.items.push(itemMapel)
            }
        }

        return [...mapping.entries()].map(([kode, item])=>{

            return {
                kode,
                nama_mapel_ijazah:item.namaMapelIjazah,
                data: item.items
            }
        })
    }

    static getNilaiMapelIndukFrom(nilaiMapel?: KelompokDataItemNilaiRaport[]):NilaiMapelIndukType|undefined{
        if(!nilaiMapel) return;
        const result:NilaiMapelIndukType = Object.create(null);
        
        for(const grup of nilaiMapel){
            for(const data of grup.data){
                if(MAPEL_CODES.AGAMA_ALL.includes(data.kode)){
                    result.PA = data.nilaiRaportMapel,
                    result[data.kode as keyof NilaiMapelIndukType] = data.nilaiRaportMapel
                }else{
                    result[data.kode as keyof NilaiMapelIndukType] = data.nilaiRaportMapel
                }
            }
        }
        if(Object.keys(result).length === 0) return;
        return result;
        
    }
    
}