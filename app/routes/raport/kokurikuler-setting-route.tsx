import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { useAppSelector } from "~/context-reduct/hook";
import { DataSiswaAktifWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import { NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import { currentTapel } from "~/lib/current-tapel";
import type { Route } from "./+types/kokurikuler-setting-route";
import { olahKokurikulerNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-kokurikuler-needed";
import KokurikulerSettingTemaRaportPage from "~/pages/kokurikuler/kokurikuler-setting-tema-raport";
import { DataKokurikulerSelector } from "~/context-reduct/selectores/data-kokurikuler-app-type-selector";
import { ProfilLulusanAppSelector } from "~/context-reduct/selectores/orphan-profil-lulusan-selector";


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
        titleTambahan:'Data Kokurikuler',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        mustLoadSheetNeedSiswaIfExist:true,
        pesanLoading:'Mempersiapkan Data Tema dan Kegiatan Kokurikuler',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: olahKokurikulerNeeded,
        
        
                
    };
}


export default function KokurikulerSettingRoute() {
    const initialDataSiswa = useAppSelector(DataSiswaAktifWithValidation);
    const initialDataNilaiRaport = useAppSelector(NilaiRaportCurrentRombelSelector);
    const rombel = useAppSelector(state=>state.fokusRombel.value);
    const tapel = currentTapel({variant:'full'});
    const profil_lulusan = useAppSelector(ProfilLulusanAppSelector);
    const kokurikuler_tema = useAppSelector(state=>state.kokurikulerTema.data);
    const kokurikuler_kegiatan = useAppSelector(state=>state.kokurikulerKegiatan.data);
    const data_kokurikuler = useAppSelector(state=>state.kokurikulerData.data);
    const data_kokurikuler_selector = useAppSelector(DataKokurikulerSelector);
    console.log(data_kokurikuler_selector)
    // console.log({profil_lulusan, kokurikuler_tema, kokurikuler_kegiatan, data_kokurikuler});
   const dataTema = data_kokurikuler_selector.at(0)
    return(
        <KokurikulerSettingTemaRaportPage 
            rombel={rombel ?? ''} 
            tapel={tapel} 
            dataTema={dataTema}
            profilLulusan={profil_lulusan}
        />
    )
}
