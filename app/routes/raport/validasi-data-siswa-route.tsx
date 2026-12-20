import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { useAppSelector } from "~/context-reduct/hook";
import { selectSiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import { sheetAkun_dapodik, sheetAkun_dataSiswa } from "~/domain/enloaded/intial-enloaded/by-sheet/akun";
import type { Route } from "./+types/validasi-data-siswa-route";
import { selectSiswaDapodikDTO } from "~/context-reduct/selectores/siswa-dapodik-selector";
import ValidasiDataSiswaRaportPage from "~/pages/raport/validasi-data-siswa-raport-page";
import { sheetKurikulum_aksesUpdateRaport } from "~/domain/enloaded/intial-enloaded/by-sheet/kurikulum";


export function meta({matches}: Route.MetaArgs) {
    const rootMeta = matches.find(m => m?.id === 'root')?.meta;
    const titleDescriptor = rootMeta?.find((d): d is { title: string } => {
        return typeof (d as any).title === 'string';
    });
    const mainTitle = titleDescriptor?.title ?? 'Site';
    
    return [
        {
            title: mainTitle + ' | Raport'
        },
        { 
            name: "description", 
            content: "Edurasa New Version" 
        },
    ];
}
export function clientLoader({}:Route.ComponentProps){
    
    const settingRombel: controlDropdownKelas ={
            showControlKelas:true,
            title: 'Rombel',
            description:'Rombel yang Anda Ampu',
            typeKelas:'rombel'
        }
        

    return {
        titleTambahan:'Validasi Identitas Raport Siswa',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        mustLoadSheetNeedSiswaIfExist:true,
        pesanLoading:'Mempersiapkan Data Siswa dan Dapodik',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: [sheetAkun_dataSiswa, sheetAkun_dapodik, sheetKurikulum_aksesUpdateRaport],
    };
}


export default function ValidasiDataSiswaRoute() {
    const initialDataSiswa = useAppSelector(selectSiswaWithValidation);
    const dapodik = useAppSelector(selectSiswaDapodikDTO);
    const rombel = useAppSelector(state=>state.fokusRombel.value);
    
    
    console.log({initialDataSiswa, dapodik})
    
    return(
        <ValidasiDataSiswaRaportPage rombel={rombel ??''} dataDapodik={dapodik} dataSiswa={initialDataSiswa}/>
    )
}
