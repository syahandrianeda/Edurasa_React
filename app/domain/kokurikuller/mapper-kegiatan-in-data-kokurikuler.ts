import getOrCreateMap from "~/lib/getOrCreateMapper";
import type { DataKokurikulerAppType } from "~/types/kokurikuler/data-kokurikuler-sheet-type";

export function mapperKegiatanInDataKokurikuler(data:DataKokurikulerAppType[]):Map<number, {profil_lulusan_user:Map<number,DataKokurikulerAppType[]>, profil_lulusan:DataKokurikulerAppType[]}>{
    const mapping = new Map<number, {profil_lulusan_user:Map<number,DataKokurikulerAppType[]>, profil_lulusan:DataKokurikulerAppType[]}>();
    for(const item of data){
        const {idbaris, idbaris_kegiatan, user_id, ...other} = item;
        const currentIdbarisNamaKegiatan = getOrCreateMap(mapping, idbaris_kegiatan, ()=>(
            {
                profil_lulusan_user: new Map(),
                profil_lulusan: []
            }
        ));
        currentIdbarisNamaKegiatan.profil_lulusan.push(item)
        const currentProfilLulusanUser = getOrCreateMap(currentIdbarisNamaKegiatan.profil_lulusan_user, user_id, ()=>([]));
        currentProfilLulusanUser.push(item);
    }
    return mapping;
}