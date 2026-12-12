import { getLetters } from "./get-letters";
import { getNumberFromString } from "./get-number";
import { getRiwayatSemesterWithJenjang } from "./get-riwayat-semester";

export type KelasTapelSemesterInRiwayatTapelType = {
    kelas: string, 
    tapel: string,
    semester: number|null
}
export default function definekelasTapelSemesterInRiwayatTapelSebelumnya(rombel:string):KelasTapelSemesterInRiwayatTapelType{
    const jenjang = getNumberFromString(rombel);
    const riwayatTapel = getRiwayatSemesterWithJenjang(jenjang,new Date());
    const nameRombel = getLetters(rombel);
    const last = riwayatTapel.at(0)
    if(!last){
        return {
            kelas:'',
            tapel: '',
            semester: null
        }
    }
    const kelas = last.jenjang + nameRombel;
    const tapelAwal = String(last.tapel).slice(0,2).padStart(4, "20");
    const tapelAkhir = String(last.tapel).slice(-2).padStart(4, "20");
    const tapel = tapelAwal+"/"+tapelAkhir;
    const semester = last.semester;
    
    return {
        kelas,
        tapel,
        semester
    }
}