import type { DataSheetNeeeded } from "~/domain/enloaded/data-sheet-needed-type";
import { namaTabSheetNilaiRaport } from "~/types/raport/nilai-raport-sheet-type";
import { defineDataInTab } from "../nilai/nilai-rombel-needed";
import { sheetAkun_dataSiswa } from "../../by-sheet/akun";
import { sheetKurikulum_aksesUpdateRaport } from "../../by-sheet/kurikulum";

export function olahDataEkskulNeeded(rombel:string):DataSheetNeeeded[]{
    const dataSheetTab = defineDataInTab(rombel, namaTabSheetNilaiRaport);
    // const stting_Raport = defineDataInTab(rombel, 'setting_raport')
    

    return [dataSheetTab, sheetAkun_dataSiswa, sheetKurikulum_aksesUpdateRaport];
    
}