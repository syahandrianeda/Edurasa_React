import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { olahDataEkskulNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-data-ekskul-needed";
import { useAppSelector } from "~/context-reduct/hook";
import { DataSiswaAktifWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import { NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import { type EkskrakurikurikulerDataType } from "~/domain/ekstrakurikuler/ekstrakurikuler-type";
import type { NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";
import PerkembanganKesehatanPage from "~/pages/raport/perkembangan-kesehatan-page";
import type { Route } from "./+types/saran-wali-kelas-route";
import type { SaranBukuIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import SaranWaliKelasPage from "~/pages/raport/saran-wali-kelas-page";
import type { PengolahanSaranRaportType } from "~/domain/raport/types/PengolahanSaranRaport";
import { currentTapel } from "~/lib/current-tapel";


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
        titleTambahan:'Riwayat kesehatan',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        mustLoadSheetNeedSiswaIfExist:true,
        pesanLoading:'Mempersiapkan Data Nilai riwayat kesehatan',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: olahDataEkskulNeeded,
        
        
                
    };
}


export default function SaranWaliKelasRoute() {
    const initialDataSiswa = useAppSelector(DataSiswaAktifWithValidation);
    const initialDataNilaiRaport = useAppSelector(NilaiRaportCurrentRombelSelector);
    const rombel = useAppSelector(state=>state.fokusRombel.value);
    const tapel = currentTapel({variant:'full'});
    const dataKesehatanSiap:PengolahanSaranRaportType[] = initialDataNilaiRaport.map(({idbaris,idsiswa, namasiswa, rombel, SARAN})=>({idbaris, idsiswa, namasiswa, rombel, SARAN})) ?? []
    const dataKesehatanDefault:PengolahanSaranRaportType[] = initialDataSiswa.map(m=>{
        return {
            idbaris:0,
            idsiswa: m.data.id,
            namasiswa: m.data.pd_nama,
            rombel: m.data.nama_rombel,
            SARAN: ''
            // dataKesehatan:[] as
        }
    });

    const data = dataKesehatanSiap.length > 0 ? dataKesehatanSiap : dataKesehatanDefault
    
    return(
        <SaranWaliKelasPage rombel={rombel ?? ''} initialData={data} tapel={tapel}/>
    )
}
