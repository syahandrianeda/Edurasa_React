import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { KktpNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/kurikulum/kktp-needed";
import type { Route } from "./+types/refrensi-deskripsi-raport-route";
import RefrensiDeskripsiRaportPage from "~/pages/raport/refrensi-deskripsi-raport-page";
import { refrensiSettingDeskripsiNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/kurikulum/refrensi-setting-deskripsi-needed";
import { ConfigSettingRefrensiDeskripsiRaport } from "~/controllers/raport/toolbar/config-toolbar-setting-refrensi-raport";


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
        titleTambahan:'Setting Deskripsi',
        controlKelas: settingRombel,
        toolbarTabs: ConfigSettingRefrensiDeskripsiRaport,
        showExport:true,
        pesanLoading:'Mempersiapkan Data Setting Deskripsi',
        addPesanRombel:{isAdd:true, type:'jenjang', includeFaseName:false},
        sheetNeeded: refrensiSettingDeskripsiNeeded,
        mustLoadSheetNeedSiswaIfExist:true
        
                
    };
}


export default function ERaportHelperRoute() {
    
    
    return(
       <RefrensiDeskripsiRaportPage/>
    )
}
