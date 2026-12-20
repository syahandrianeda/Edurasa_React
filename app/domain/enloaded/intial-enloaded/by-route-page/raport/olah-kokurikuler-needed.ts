import type { DataSheetNeeeded } from "~/domain/enloaded/data-sheet-needed-type";
import { namaTabSheetNilaiRaport } from "~/types/raport/nilai-raport-sheet-type";
import { defineDataInTab } from "../nilai/nilai-rombel-needed";
import { sheetAkun_dataSiswa } from "../../by-sheet/akun";
import { sheetKokurikuler_data_kokurikuler, sheetKokurikuler_kelompok_kokurikuler, sheetKokurikuler_kokukrikuler_kegiatan, sheetKokurikuler_kokurikuler_tema, sheetKokurikuler_profil_lulusan } from "../../by-sheet/kokurikuler";
import { sheetKurikulum_aksesUpdateRaport } from "../../by-sheet/kurikulum";

export function olahKokurikulerNeeded(rombel:string):DataSheetNeeeded[]{
    const dataSheetTab = defineDataInTab(rombel, namaTabSheetNilaiRaport);
    // const stting_Raport = defineDataInTab(rombel, 'setting_raport')
    

    return [
        dataSheetTab, 
        sheetAkun_dataSiswa, 
        sheetKurikulum_aksesUpdateRaport,
        sheetKokurikuler_kokurikuler_tema,
        sheetKokurikuler_profil_lulusan, 
        sheetKokurikuler_data_kokurikuler, 
        sheetKokurikuler_kokukrikuler_kegiatan,
        sheetKokurikuler_kelompok_kokurikuler
        

    ];
    
}