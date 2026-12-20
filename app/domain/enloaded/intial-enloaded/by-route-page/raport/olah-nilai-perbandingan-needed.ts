import type { DataSheetNeeeded } from "~/domain/enloaded/data-sheet-needed-type";
import { namaTabSheetNilaiRaport } from "~/types/raport/nilai-raport-sheet-type";
import { defineDataInTab } from "../nilai/nilai-rombel-needed";
import { defineIndukCurrentDate } from "../../by-sheet/buku-induk";
import { defineCreateItemSoalNeeded } from "../banksoal/create-item-soal-needed";
import { sheetKurikulum_aksesUpdateRaport } from "../../by-sheet/kurikulum";

export function olahNilaiPerbandinganNeeded(rombel:string):DataSheetNeeeded[]{
    const dataSheetTab = defineDataInTab(rombel, namaTabSheetNilaiRaport);
    const dataIndukBefore = defineIndukCurrentDate(rombel);
    const dataAsal = defineCreateItemSoalNeeded(rombel);
     const stting_Raport = defineDataInTab(rombel, 'setting_raport')
    

    return [dataSheetTab,dataIndukBefore, stting_Raport, sheetKurikulum_aksesUpdateRaport, ...dataAsal];
    
}