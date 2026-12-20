import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { sheetAkun_dataSiswa } from "~/domain/enloaded/intial-enloaded/by-sheet/akun";
import { JadwalPelajaranNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/kurikulum/jadwal-pelajaran-needed";
import type { Route } from "./+types/e-raport-helper-route";
import ERaportHelperPage from "~/pages/raport/e-raport-helper-page";
import { useAppSelector } from "~/context-reduct/hook";
import { eRaportKompetensiSelector } from "~/context-reduct/selectores/e-raport-kompetensi-selector";
import { refrensiOlahNilaiRaportNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-nilai-raport";
import { MapelRaportCurrentRombel } from "~/context-reduct/selectores/mapel-rombel-selector";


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
        titleTambahan:'e-Raport Kompetensi',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        mustLoadSheetNeedSiswaIfExist:true,
        pesanLoading:'Mempersiapkan Data Nilai e-Raport',
        addPesanRombel:{isAdd:true, type:'jenjang', includeFaseName:false},
        
        sheetNeeded: refrensiOlahNilaiRaportNeeded
        
                
    };
}


export default function ERaportHelperRoute() {
    const data = useAppSelector(eRaportKompetensiSelector);
    const mapelRaport = useAppSelector(MapelRaportCurrentRombel);
    const rombel = useAppSelector(st=>st.fokusRombel.value)
    console.log({data})
    return(
        <ERaportHelperPage data={data} mapelRombel={mapelRaport.data ?? []} rombel={rombel ?? ''}/>
    )
}
