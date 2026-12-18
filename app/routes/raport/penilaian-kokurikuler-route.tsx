import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { useAppSelector } from "~/context-reduct/hook";
import { olahKokurikulerNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-kokurikuler-needed";
import { DataPenilalianKokurikulerRombelSelector, RekapKokurikuler, SettingKokurikulerSelector } from "~/context-reduct/selectores/data-kokurikuler-app-type-selector";


import RekapKelompokKokurikulePage from "~/pages/kokurikuler/rekap-kelompok-kokurikuler";
import type { Route } from "./+types/penilaian-kokurikuler-route";
import PenilaianKokurikulerPage from "~/pages/kokurikuler/penilaian-kokurikuler-page";
import { DataSiswaAktifRombel } from "~/context-reduct/selectores/data-siswa-aktif";
import { KokurikulerKegiatanSheetTypeSelector } from "~/context-reduct/selectores/kokurikuler-kegiatan-app-type-selector";
import { DtoRaportKokurikulerSelector, RaportKokurikulerCurrentRombelSelector } from "~/context-reduct/selectores/raport-kokurikuler-selector";
import { olahPenilaianKokurikulerRombel } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-nilai-kokurikuler-raport-needed";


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
        titleTambahan:'Penilaian Kokurikuler',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        mustLoadSheetNeedSiswaIfExist:true,
        pesanLoading:'Mempersiapkan Data Kokurikuler',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: olahPenilaianKokurikulerRombel,
        
        
                
    };
}


export default function KokurikulerSettingRoute() {
    const rombel = useAppSelector(s=>s.fokusRombel.value);
    const dataRekap = useAppSelector(RekapKokurikuler);
    const dataPenilaianKokurikuler = useAppSelector(DataPenilalianKokurikulerRombelSelector)
    
    const dataKegiatan = dataRekap.find(s=>s.rombel === rombel);
    
    console.log({dataPenilaianKokurikuler})
   
    return(
        <PenilaianKokurikulerPage rombel={rombel ?? ''} dataKegiatan={dataKegiatan} dataPenilaianKokurikuler={dataPenilaianKokurikuler}/>
    )
}
