import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { useAppSelector } from "~/context-reduct/hook";
import { DataSiswaAktifWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import { NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import { olahKokurikulerNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-kokurikuler-needed";
import { KelompokKokurikulerSelector, SettingKokurikulerSelector } from "~/context-reduct/selectores/data-kokurikuler-app-type-selector";
import type { Route } from "./+types/kelompok-kokurikuler-route";
import KelompokKokurikulerPage from "~/pages/kokurikuler/kelompok-kokurikuler-page";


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
        titleTambahan:'Kelompok Kokurikuler',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        mustLoadSheetNeedSiswaIfExist:true,
        pesanLoading:'Mempersiapkan Data Kokurikuler',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: olahKokurikulerNeeded,
        
        
                
    };
}


export default function KokurikulerSettingRoute() {
    const initialDataSiswa = useAppSelector(DataSiswaAktifWithValidation);
    const initialDataNilaiRaport = useAppSelector(NilaiRaportCurrentRombelSelector);
    const rombel = useAppSelector(s=>s.fokusRombel.value);
    const data_kelompokKokurikuler = useAppSelector(KelompokKokurikulerSelector)
    const data_kokurikuler_selector = useAppSelector(SettingKokurikulerSelector);
    
    
   const dataTema = data_kokurikuler_selector.at(0)
   
   return(
        <KelompokKokurikulerPage tema={dataTema} rombel={rombel ?? ''}/>
    )
}
