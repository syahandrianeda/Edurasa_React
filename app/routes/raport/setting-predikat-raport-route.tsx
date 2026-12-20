import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import type { Route } from "./+types/setting-predikat-raport-route";
import SettingPredikatRaportPage from "~/pages/raport/setting-predikat-raport-page";
import { sheetKurikulum_aksesUpdateRaport, sheetKurikulum_settingPredikat } from "~/domain/enloaded/intial-enloaded/by-sheet/kurikulum";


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
        titleTambahan:'Setting Predikat',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        pesanLoading:'Mempersiapkan Data Setting Predikat',
        addPesanRombel:{isAdd:true, type:'jenjang', includeFaseName:false},
        sheetNeeded: [sheetKurikulum_settingPredikat, sheetKurikulum_aksesUpdateRaport],
        mustLoadSheetNeedSiswaIfExist:true
    };
}


export default function SettingPredikatRaportRoute() {
    
    
    return(
        <SettingPredikatRaportPage/>
    )
}
