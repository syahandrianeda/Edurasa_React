import type { DataSheetNeeeded } from "~/domain/enloaded/data-sheet-needed-type";
import { defineDataInTab, defineNilaiSheetTabName } from "../nilai/nilai-rombel-needed";
import { KktpNeeded } from "./kktp-needed";
import { sheetKurikulum_aksesUpdateRaport } from "../../by-sheet/kurikulum";

export function refrensiSettingDeskripsiNeeded(rombel:string):DataSheetNeeeded[]{
    const dataSheetTab = defineDataInTab(rombel, 'setting_raport')
    return [
        dataSheetTab,
        sheetKurikulum_aksesUpdateRaport,
        ...KktpNeeded
    ]
}