import { namaTabSheetNilaiRaport } from "~/types/raport/nilai-raport-sheet-type";
import { defineDataInTab } from "../nilai/nilai-rombel-needed";
import { defineCreateItemSoalNeeded } from "../banksoal/create-item-soal-needed";
import RombelDropdown from "~/components/dropdowns/rombel-dropdown";
import type { DataSheetNeeeded } from "~/domain/enloaded/data-sheet-needed-type";
import { sheetAkun_dataSiswa } from "../../by-sheet/akun";
import { sheetKokurikuler_data_kokurikuler, sheetKokurikuler_kelompok_kokurikuler, sheetKokurikuler_kokukrikuler_kegiatan, sheetKokurikuler_kokurikuler_tema, sheetKokurikuler_profil_lulusan } from "../../by-sheet/kokurikuler";
import { sheetKurikulum_aksesUpdateRaport } from "../../by-sheet/kurikulum";

export function olahPenilaianKokurikulerRombel(rombel:string):DataSheetNeeeded[]{
    const dataSheetTab = defineDataInTab(rombel, 'raport_kokurikuler');
    
    const stting_Raport = defineDataInTab(rombel, 'setting_raport')
    

    return [
        dataSheetTab, 
        stting_Raport, 
        sheetAkun_dataSiswa, 
        sheetKokurikuler_kelompok_kokurikuler,
        sheetKokurikuler_data_kokurikuler, 
        sheetKokurikuler_profil_lulusan, 
        sheetKokurikuler_kokukrikuler_kegiatan,
        sheetKurikulum_aksesUpdateRaport,

        sheetKokurikuler_kokurikuler_tema,
                
    ];
    
}