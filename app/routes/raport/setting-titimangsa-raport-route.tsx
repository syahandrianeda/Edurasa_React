import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { sheetKurikulum_settingPredikat } from "~/domain/enloaded/intial-enloaded/by-sheet/kurikulum";
import type { Route } from "./+types/setting-titimangsa-raport-route";
import SettingTitimangsaRaportPage from "~/pages/raport/setting-titimangsa-raport-page";
import { refrensiSettingDeskripsiNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/kurikulum/refrensi-setting-deskripsi-needed";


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
        titleTambahan:'Titimangsa Raport',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        pesanLoading:'Mempersiapkan Data Titimangsa Raport',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: refrensiSettingDeskripsiNeeded,
        mustLoadSheetNeedSiswaIfExist:true
    };
}


export default function SettingTitimangsaRaportRoute() {
    
    
    return(
        <SettingTitimangsaRaportPage/>
    )
}
