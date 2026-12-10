import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { olahDataEkskulNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-data-ekskul-needed";
import { useAppSelector } from "~/context-reduct/hook";
import { DataSiswaAktifWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import { NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import { DataEkskulApp, type EkskrakurikurikulerDataType } from "~/domain/ekstrakurikuler/ekstrakurikuler-type";
import type { Route } from "./+types/ekskul-nilai-route";
import OlahNilaiEkstrakurikulerPage from "~/pages/raport/olah-nilai-ekskul-page";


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
        titleTambahan:'Anggota Eksrakurikuler',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        mustLoadSheetNeedSiswaIfExist:true,
        pesanLoading:'Mempersiapkan Data Nilai Ekskul',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: olahDataEkskulNeeded,
        
        
                
    };
}


export default function EskulNilaiRoute() {
     const initialDataSiswa = useAppSelector(DataSiswaAktifWithValidation);
    const initialDataNilaiRaport = useAppSelector(NilaiRaportCurrentRombelSelector);
    const onlyEkskul = initialDataNilaiRaport.filter(data=>Boolean(data.dataNilai)).map(m=>m.dataEkskul!);
    const rombel = useAppSelector(state=>state.fokusRombel.value)
    
    
    
    const initialDataEkskul:EkskrakurikurikulerDataType[] = onlyEkskul
    
    return(
        <OlahNilaiEkstrakurikulerPage initialDataEkskul={initialDataEkskul} options={DataEkskulApp} rombel={rombel ?? ''}/>
    )
}
