import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { useAppSelector } from "~/context-reduct/hook";
import { DataSiswaAktifRombel, DataSiswaAktifWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import { NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";
import { olahDataEkskulNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-data-ekskul-needed";
import type { Route } from "./+types/prestasi-siswa-route";
import {useMemo} from 'react'
import type { PengolahanPrestasiRaport } from "~/domain/prestasi-siswa/prestasi-raport-type";
import DataPrestasi from "~/pages/raport/comp-isi/data-prestasi";
import PrestasiSiswaRaportPage from "~/pages/raport/prestasi-siswa-page";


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
   const initialDataSiswa = useAppSelector(DataSiswaAktifRombel);
    const initialDataNilaiRaport = useAppSelector(NilaiRaportCurrentRombelSelector);
    const rombel = useAppSelector(state=>state.fokusRombel.value);
    const tapel  = currentTapel({variant:'full'})
    const semester  = currentTapelProperties({variant:'getSemester'}) as number;
    
    const initialPrestasi:PengolahanPrestasiRaport[] = useMemo(()=>{
        if(initialDataSiswa.length === 0 && initialDataNilaiRaport.length === 0) return [];

        if(initialDataNilaiRaport.length === 0 && initialDataSiswa.length > 0){
            return initialDataSiswa.map(siswa=>{
                return {
                    idbaris: 0 , 
                    idsiswa: siswa.id,
                    rombel:siswa.nama_rombel,
                    namasiswa: siswa.pd_nama,
                    dataPrestasi: []
                    

                }
            })
        }
        return initialDataNilaiRaport

    },[initialDataNilaiRaport, initialDataSiswa])
    
    return(
        <PrestasiSiswaRaportPage rombel={rombel ?? ''} semester={semester} tapel={tapel} initialPrestasi={initialPrestasi}/>
    )
}
