import { namaTab } from "~/lib/nama-tab-environment";
import { sheetAkun_dataSiswa } from "../../by-sheet/akun";
import { sheetKaldik_kalender } from "../../by-sheet/kaldik";
import { sheetKurikulum_aksesUpdateRaport } from "../../by-sheet/kurikulum";

export const defineAbsenRombelNeeded = (rombel?:string)=>[
        sheetAkun_dataSiswa,
        sheetKaldik_kalender,
        sheetKurikulum_aksesUpdateRaport,
        {sheet: 'absensi', tab:`${namaTab('kelas')}_${rombel}`}
]