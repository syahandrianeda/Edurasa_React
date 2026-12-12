import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { useAppSelector } from "~/context-reduct/hook";
import { DataSiswaAktifWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import { NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";
import { olahDataEkskulNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-data-ekskul-needed";
import type { Route } from "./+types/prestasi-siswa-route";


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
        titleTambahan:'Daftar Prestasi Siswa',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        mustLoadSheetNeedSiswaIfExist:true,
        pesanLoading:'Mempersiapkan Rekap Prestasi Siswa',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: olahDataEkskulNeeded,
    };
}


export default function PrestasiSiswaRaportRoute() {
    const initialDataSiswa = useAppSelector(DataSiswaAktifWithValidation);
    const rombel = useAppSelector(state=>state.fokusRombel.value);
    const currentSemester = currentTapelProperties({variant:'getSemester'}) as number;
    const tapel = currentTapel({variant:'full'})
    const nilaiRaportSheetApp = useAppSelector(NilaiRaportCurrentRombelSelector);
    
    
    return(
        <div>Halo Rekap Prestasi Siswa</div>
    )
}
