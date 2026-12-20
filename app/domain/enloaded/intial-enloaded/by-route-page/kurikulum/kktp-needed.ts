import type { DataSheetNeeeded } from "~/domain/enloaded/data-sheet-needed-type"
import { mapelNeeded } from "./mapel-needed"
import { sheetKurikulum_aksesUpdateRaport, sheetKurikulum_kktp } from "../../by-sheet/kurikulum"

export const KktpNeeded:DataSheetNeeeded[]=[
    ...mapelNeeded,
    sheetKurikulum_kktp,
    sheetKurikulum_aksesUpdateRaport
]