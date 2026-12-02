import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";

import SettingKktpPage from "~/pages/raport/setting-kktp-page";
import { KktpNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/kurikulum/kktp-needed";
import type { Route } from "./+types/setting-kurikulum-kktp-route";


export function meta({matches}: Route.MetaArgs) {
    const rootMeta = matches.find(m => m?.id === 'root')?.meta;
    const titleDescriptor = rootMeta?.find((d): d is { title: string } => {
        return typeof (d as any).title === 'string';
    });
    const mainTitle = titleDescriptor?.title ?? 'Site';
    
    return [
        {
            title: mainTitle + ' | Kurikulum'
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
        titleTambahan:'KKTP',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        pesanLoading:'Mempersiapkan Data KKTP',
        addPesanRombel:{isAdd:true, type:'jenjang', includeFaseName:false},
        sheetNeeded: KktpNeeded,
        mustLoadSheetNeedSiswaIfExist:true
        
                
    };
}


export default function ERaportHelperRoute() {
    
    
    return(
        <SettingKktpPage/>
    )
}
