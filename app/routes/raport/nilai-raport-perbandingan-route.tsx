import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import type { Route } from "./+types/nilai-raport-perbandingan-route";
import { olahNilaiPerbandinganNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-nilai-perbandingan-needed";
import OlahNilaiPerbandinganPage from "~/pages/raport/olah-nilai-perbandingan-page";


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
        titleTambahan:'Olah Nilai Perbandingan',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        pesanLoading:'Mempersiapkan Data Pengolahan Nilai',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: olahNilaiPerbandinganNeeded,
        mustLoadSheetNeedSiswaIfExist:true
    };
}


export default function SettingPredikatRaportRoute() {
    
    

    return(
        <OlahNilaiPerbandinganPage/>
    )
}
