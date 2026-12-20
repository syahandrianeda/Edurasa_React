import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import type { Route } from "./+types/anggota-ekskul-route";
import AnggotaEkstrakurikulerPage from "~/pages/raport/anggota-ekskul-page";
import { olahDataEkskulNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-data-ekskul-needed";
import { useAppSelector } from "~/context-reduct/hook";
import { DataSiswaAktifWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import { headerEkskulCurrentRombel, HeaderNilaiRaportCurrentRombel, NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import { DataEkskulApp, type EkskrakurikurikulerDataType } from "~/domain/ekstrakurikuler/ekstrakurikuler-type";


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


export default function ERaportHelperRoute() {
    const initialDataSiswa = useAppSelector(DataSiswaAktifWithValidation);
    const initialDataNilaiRaport = useAppSelector(NilaiRaportCurrentRombelSelector);
    const headerSheet= useAppSelector(HeaderNilaiRaportCurrentRombel);
    const headerEkskulSheet= useAppSelector(headerEkskulCurrentRombel);
    // const onlyEkskul = initialDataNilaiRaport.filter(data=>Boolean(data.dataNilai)).map(m=>m.dataEkskul!);
    const onlyEkskul: EkskrakurikurikulerDataType[] = initialDataNilaiRaport.map(m=>m.dataEkskul!);
    const rombel = useAppSelector(state=>state.fokusRombel.value)
    
    
    
    const initialDataEkskul:EkskrakurikurikulerDataType[] = initialDataNilaiRaport.length > 0  && onlyEkskul.length > 0 ?  onlyEkskul : initialDataSiswa.map(m=>{
        return {
            idbaris: 0, 
            idsiswa: m.data.id,
            nisn: m.data.nisn,
            namasiswa: m.data.pd_nama,
            nilaiEkskul:[],
            countEkskul: 0
        }
    });
    
    console.log({headerEkskulSheet, headerSheet})
    return(
        <AnggotaEkstrakurikulerPage headerEkskulSheet={headerEkskulSheet} initialDataEkskul={initialDataEkskul} options={DataEkskulApp} rombel={rombel ?? ''}/>
    )
}
