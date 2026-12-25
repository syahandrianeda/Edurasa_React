import type { DataSheetNeeeded } from "~/domain/enloaded/data-sheet-needed-type";
import { namaTabSheetNilaiRaport } from "~/types/raport/nilai-raport-sheet-type";
import { defineDataInTab } from "../nilai/nilai-rombel-needed";
import { sheetKurikulum_aksesUpdateRaport, sheetKurikulum_jpMapel, sheetKurikulum_kktp, sheetKurikulum_mapel } from "../../by-sheet/kurikulum";
import { JadwalPelajaranNeeded } from "../kurikulum/jadwal-pelajaran-needed";
import { defineIndukByShortTapel, defineKoleksiInduk } from "../../by-sheet/buku-induk";
import { currentTapel } from "~/lib/current-tapel";
import { sheetKokurikuler_data_kokurikuler, sheetKokurikuler_kelompok_kokurikuler, sheetKokurikuler_kokukrikuler_kegiatan, sheetKokurikuler_kokurikuler_tema, sheetKokurikuler_profil_lulusan } from "../../by-sheet/kokurikuler";
import { KktpNeeded } from "../kurikulum/kktp-needed";

export function raportToBukuIndukNeeded(rombel:string):DataSheetNeeeded[]{
    const shortTapel = currentTapel({variant:'short'}) as string
    const dataSheetTab = defineDataInTab(rombel, namaTabSheetNilaiRaport);
    const dataSheetTabRaportKokurikuler = defineDataInTab(rombel, 'raport_kokurikuler');
    const stting_Raport = defineDataInTab(rombel, 'setting_raport')
    // const indukCurrent = defineIndukByShortTapel(Number(shortTapel));
    const indukCurrentTapel = defineIndukByShortTapel(Number(shortTapel));
    const indukCurrent = defineKoleksiInduk(rombel)
    

    return [
        dataSheetTab, 
        stting_Raport, 
        dataSheetTabRaportKokurikuler, 
        sheetKurikulum_aksesUpdateRaport, 
        indukCurrentTapel,
        sheetKokurikuler_kelompok_kokurikuler,
        sheetKokurikuler_data_kokurikuler, 
        sheetKokurikuler_profil_lulusan, 
        
        sheetKurikulum_mapel, 
        sheetKurikulum_jpMapel,
        sheetKurikulum_kktp,
        sheetKokurikuler_kokukrikuler_kegiatan,

        sheetKokurikuler_kokurikuler_tema,
        ...indukCurrent, 
        ...JadwalPelajaranNeeded
    ];
    
}