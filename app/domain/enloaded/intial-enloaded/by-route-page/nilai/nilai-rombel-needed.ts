import type { KategoriTagihanType } from "~/domain/kategori-tagihan/types/entities/KategoriTagihanType";
import { getNumberFromString } from "~/lib/get-number";
import { namaTab } from "~/lib/nama-tab-environment";



export const defineNilaiSheetTabName = (rombel?:string, tabName?:string)=>{
    const jenjang = getNumberFromString(rombel);
    const sheet = 'nilai_'+jenjang;
    const tabText = tabName+'_'+ jenjang;
    const tab = namaTab(tabText)
    return  {sheet, tab}
}

export const defineNilaiTabTagihanRespon = (rombel:string)=>{
    return defineNilaiSheetTabName(rombel, 'respon_tagihan');
}

export const defineNilaiPerKategori=(rombel:string, kategori:KategoriTagihanType)=>{
     const jenjang = getNumberFromString(rombel);
    const sheet = 'nilai_'+jenjang;
    // const tabText = tabName+'_'+ jenjang;
    const tabText = kategori;
    const tab = namaTab(tabText)
    return  {sheet, tab}
}

export const defineDataInTab=(rombel:string, findTab:string)=>{
     const jenjang = getNumberFromString(rombel);
    const sheet = 'nilai_'+jenjang;
    // const tabText = tabName+'_'+ jenjang;
    const tabText = findTab;
    const tab = namaTab(tabText)
    return  {sheet, tab}
}