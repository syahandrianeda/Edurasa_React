import type { DataSheetNeeeded } from "~/domain/enloaded/data-sheet-needed-type"
import { defineDataInTab } from "../nilai/nilai-rombel-needed"
import { defineCreateItemSoalNeeded } from "../banksoal/create-item-soal-needed"
import { namaTabSheetNilaiRaport } from "~/types/raport/nilai-raport-sheet-type"
import { sheetKurikulum_aksesUpdateRaport, sheetKurikulum_kktp, sheetKurikulum_settingPredikat } from "../../by-sheet/kurikulum";
import { KktpNeeded } from "../kurikulum/kktp-needed";

export function refrensiOlahNilaiRaportNeeded(rombel:string):DataSheetNeeeded[]{
    const dataSheetTab = defineDataInTab(rombel, namaTabSheetNilaiRaport);
    const dataAsal = defineCreateItemSoalNeeded(rombel);
     const stting_Raport = defineDataInTab(rombel, 'setting_raport')
    return [
        ...dataAsal,
        dataSheetTab,
        stting_Raport,
        sheetKurikulum_aksesUpdateRaport,
        sheetKurikulum_settingPredikat,
        sheetKurikulum_kktp
        

    ]
}