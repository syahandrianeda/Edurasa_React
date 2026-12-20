import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { halamanIsiRaportNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/halalman-isi-raport-needed";
import type { Route } from "./+types/akses-update-raportroute";
import AksesUpdateRaportPage from "~/pages/raport/akses-update-raport-page";
import { useAppSelector } from "~/context-reduct/hook";
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector";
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
        titleTambahan:'Akses Update Raport',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        pesanLoading:'Mempersiapkan Data Akses',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: [sheetKurikulum_aksesUpdateRaport],
        mustLoadSheetNeedSiswaIfExist:true
        
                
    };
}


export default function AksesUpdateRaportRoute() {
    const dataAkses = useAppSelector(AksesUpdateRaporCurrentRombel)
    const user = useAppSelector(st=>st.auth.user);
    console.log(dataAkses)
    return(
        <AksesUpdateRaportPage dataAkses={dataAkses} user={user}/>
    )
}
