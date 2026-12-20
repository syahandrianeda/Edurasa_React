import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { useAppSelector } from "~/context-reduct/hook";
import { DataPenilalianKokurikulerRombelSelector, RekapKokurikuler } from "~/context-reduct/selectores/data-kokurikuler-app-type-selector";
import type { Route } from "./+types/kokurikuler-e-raport-route";
import { olahPenilaianKokurikulerRombel } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-nilai-kokurikuler-raport-needed";
import KokurikulerEraportPage from "~/pages/raport/kokurikuler-e-raport-page";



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
        titleTambahan:'e-Raport Kokurikuler',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        mustLoadSheetNeedSiswaIfExist:true,
        pesanLoading:'Mempersiapkan Data Kokurikuler e-Raport',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: olahPenilaianKokurikulerRombel,
        
        
        
                
    };
}


export default function KokurikulerERaportRoute() {
     const rombel = useAppSelector(s=>s.fokusRombel.value);
        const dataRekap = useAppSelector(RekapKokurikuler);
        const dataPenilaianKokurikuler = useAppSelector(DataPenilalianKokurikulerRombelSelector)
        
        const dataKegiatan = dataRekap.find(s=>s.rombel === rombel);
        
        
       
        return(
            <KokurikulerEraportPage rombel={rombel ?? ''} dataKegiatan={dataKegiatan} dataPenilaianKokurikuler={dataPenilaianKokurikuler}/>
        )
}
