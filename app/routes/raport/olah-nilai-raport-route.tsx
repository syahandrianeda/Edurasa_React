import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { sheetKurikulum_settingPredikat } from "~/domain/enloaded/intial-enloaded/by-sheet/kurikulum";
import type { Route } from "./+types/olah-nilai-raport-route";
import { ConfigToolbarOlahNilai } from "~/controllers/raport/toolbar/config-toolbar-olah-nilai";
import OlahRekapNilaiRaportPage from "~/pages/raport/olah-nilai-raport-page";
import { defineCreateItemSoalNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/banksoal/create-item-soal-needed";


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
        titleTambahan:'Olah Nilai',
        controlKelas: settingRombel,
        toolbarTabs: ConfigToolbarOlahNilai,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:true,
        pesanLoading:'Mempersiapkan Data Pengolahan Nilai',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: defineCreateItemSoalNeeded,
        mustLoadSheetNeedSiswaIfExist:true
    };
}


export default function SettingPredikatRaportRoute() {
    
    
    return(
        <OlahRekapNilaiRaportPage/>
    )
}
