import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { useAppSelector } from "~/context-reduct/hook";
import { eRaportKompetensiSelector, eRaportNilaiKompetensiSelector } from "~/context-reduct/selectores/e-raport-kompetensi-selector";
import { refrensiOlahNilaiRaportNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-nilai-raport";
import { MapelRaportCurrentRombel } from "~/context-reduct/selectores/mapel-rombel-selector";
import type { Route } from "./+types/export-nilai-helper-route";
import NilaiERaportPage from "~/pages/raport/nilai-e-raport-page";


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
        titleTambahan:'e-Raport Export Nilai',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        mustLoadSheetNeedSiswaIfExist:true,
        pesanLoading:'Mempersiapkan Data Nilai e-Raport',
        addPesanRombel:{isAdd:true, type:'jenjang', includeFaseName:false},
        
        sheetNeeded: refrensiOlahNilaiRaportNeeded
        
                
    };
}


export default function ExportNilaiERaportRoute() {
    const data = useAppSelector(eRaportKompetensiSelector);
    const dataNilaiSelector = useAppSelector(eRaportNilaiKompetensiSelector);
    const mapelRaport = useAppSelector(MapelRaportCurrentRombel);
    const rombel = useAppSelector(st=>st.fokusRombel.value) ?? ''
    // console.log({dataNilai})
    const dataNilai= dataNilaiSelector.filter(s=>s.rombel === rombel);
    return(
        <NilaiERaportPage dataNilai={dataNilai} data={data} mapelRombel={mapelRaport.data ?? []} rombel={rombel ?? ''}/>
    )
}
