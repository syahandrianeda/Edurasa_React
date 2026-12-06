import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";

export type TapelSemesterType = {
    tapelshort:number, // contoh: 2324, 2425,
    semester: number
}
export default function getTapelSemesterBefore(jenjang:number, countSemester:number, tgl:Date):TapelSemesterType[]{
    const result:TapelSemesterType[] = []
    const tapel = currentTapel({variant:'short'});
    const currentSemester = currentTapelProperties({variant:'getSemester'});
    const selisih = 101;
    const tapelshort = Number(tapel);
    const semester = (typeof currentSemester === 'string')? Number(currentSemester): currentSemester;
    const modulo = semester%2;
    const maxCountSemesterByJenjang = modulo === 0 ? ((jenjang-modulo) * 2)+1 : ((jenjang-modulo) * 2);
    /** 
     * jika saat ini, semester 1, maka semester sebelumnya 2 tapel berbeda
     * 
    */
    let firstSemesterBefore:number = semester === 2 ? 1 : 2;
    let firstTapelBefore:number = semester === 2 ? tapelshort : tapelshort-selisih;
   


    return result;
}

