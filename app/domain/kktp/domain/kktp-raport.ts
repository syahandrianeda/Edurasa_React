import { getSessionRombel } from "~/infrastructures/session-storage/rombel-session";
import { getNumberFromString } from "~/lib/get-number";
import type { KktpSheetType } from "~/types/kktp/kktp-sheet";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";

export type KktpRaport = KktpSheetType & {
    nama_mapel:string
}

export default class KktpRaportBuilder{
    static build(jp_mapel:jp_mapelApp[], KktpServer:KktpSheetType[]):KktpRaport[]{
        const rombel = getSessionRombel();
        const jenjang = getNumberFromString(rombel);
        return jp_mapel.map(m=>{
            const {nama_mapel, kode, } = m
            const foundKktp = KktpServer.find(s=>s.kodemapel === m.kode);
            if(foundKktp){
                
                return {
                    ...foundKktp,
                    nama_mapel
                }
            }
            /** jika tidak ketemu */
            return {
                idbaris:0,
                kodemapel:kode,
                kkm:null,
                pengayaan:null,
                nama_mapel,
                jenjang
            }
        })
    }
}