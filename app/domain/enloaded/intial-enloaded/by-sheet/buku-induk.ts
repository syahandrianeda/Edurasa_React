import { getRiwayatSemesterWithJenjang } from "~/lib/get-riwayat-semester";
import type { DataSheetNeeeded } from "../../data-sheet-needed-type";
import { getNumberFromString } from "~/lib/get-number";
import { namaTab } from "~/lib/nama-tab-environment";
import { sheet } from "./tabungan";


export const defineIndukCurrentDate=(rombel:string)=>{
    const jenjang = getNumberFromString(rombel);
    const koleksiTapelSemesterBefore =   getRiwayatSemesterWithJenjang(jenjang,new Date());
    const dataTapelSemesterBefore = koleksiTapelSemesterBefore.at(0);
    // if(!dataTapelSemesterBefore) return;
    const sheet = 'induk_'+dataTapelSemesterBefore?.tapel;
    // const tabText = tabName+'_'+ jenjang;
    // const tabText = findTab;
    const tab = namaTab('main')
    return  {sheet, tab}
}

export const defineKoleksiInduk = (rombel:string)=>{
     const jenjang = getNumberFromString(rombel);
    const koleksiTapelSemesterBefore =   getRiwayatSemesterWithJenjang(jenjang,new Date());
    // const dataTapelSemesterBefore = koleksiTapelSemesterBefore.at(0);
    // // if(!dataTapelSemesterBefore) return;
    // const sheet = 'induk_'+dataTapelSemesterBefore?.tapel;
    // // const tabText = tabName+'_'+ jenjang;
    // const tabText = findTab;
    const tab = 'main'//namaTab('main')
    // return  {sheet, tab}
    return koleksiTapelSemesterBefore.map(m=>(
        {
            sheet: `induk_`+m.tapel,
            tab
        }
    ))
}

export const defineIndukByShortTapel=(short:number)=>{
    const sheet = `induk_`+short;
    const tab = namaTab('main');
    return {sheet, tab}
}
// const sheet = 'ss_induk_';
// export const sheetMasterInduk_riwayatRombel:DataSheetNeeeded          = {sheet, tab: namaTab('riwayat_rombel')};