import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { useAppSelector } from "~/context-reduct/hook";
import { olahKokurikulerNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-kokurikuler-needed";
import { RekapKokurikuler, SettingKokurikulerSelector } from "~/context-reduct/selectores/data-kokurikuler-app-type-selector";
import RekapKelompokKokurikulePage from "~/pages/kokurikuler/rekap-kelompok-kokurikuler";
import type { Route } from "./+types/deskripsi-kokurikuler-route";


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
        titleTambahan:'Deskripsi Kokurikuler',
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
    const rombel = useAppSelector(s=>s.fokusRombel.value);
    const data_kokurikuler_selector = useAppSelector(SettingKokurikulerSelector);
    const dataRekap = useAppSelector(RekapKokurikuler)
    
    const dataTema = data_kokurikuler_selector.at(0)
   
    return(
        <RekapKelompokKokurikulePage tema={dataTema} rombel={rombel ?? ''} dataRekap={dataRekap}/>
    )
}
