import type { DataSheetNeeeded } from "~/domain/enloaded/data-sheet-needed-type";
import { namaTabSheetNilaiRaport } from "~/types/raport/nilai-raport-sheet-type";
import { defineDataInTab } from "../nilai/nilai-rombel-needed";
import { JadwalPelajaranNeeded } from "../kurikulum/jadwal-pelajaran-needed";
import { sheetKurikulum_aksesUpdateRaport } from "../../by-sheet/kurikulum";

export function halamanIsiRaportNeeded(rombel:string):DataSheetNeeeded[]{
    const dataSheetTab = defineDataInTab(rombel, namaTabSheetNilaiRaport);
    const dataSheetTabRaportKokurikuler = defineDataInTab(rombel, 'raport_kokurikuler');
    const stting_Raport = defineDataInTab(rombel, 'setting_raport')
    

    return [dataSheetTab, stting_Raport, dataSheetTabRaportKokurikuler, sheetKurikulum_aksesUpdateRaport, ...JadwalPelajaranNeeded];
    
}