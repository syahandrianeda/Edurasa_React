import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { olahDataEkskulNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-data-ekskul-needed";
import { useAppSelector } from "~/context-reduct/hook";
import { DataSiswaAktifRombel, DataSiswaAktifWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import { NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import {useMemo} from 'react';
import type { Route } from "./+types/perkembangan-fisik-route";
import { LastBukuIndukCurrentRombel } from "~/context-reduct/selectores/buku-induk-selector";
import { olahNilaiPerbandinganNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-nilai-perbandingan-needed";
import type { NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";
import PerkembanganFisikPage from "~/pages/raport/perkembangan-fisik-page";
import type { PengolahanPerkembanganFisik } from "~/domain/raport/types/perkembangan-fisik/pengolahan-perkembangan-fisik";
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";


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
        titleTambahan:'Perkembangan Fisik',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        mustLoadSheetNeedSiswaIfExist:true,
        pesanLoading:'Mempersiapkan Data perkembangan fisik',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: olahNilaiPerbandinganNeeded,
        
        
                
    };
}


export default function PerkembanganFisikTinggiDanBeratBadanRoute() {
    const initialDataSiswa = useAppSelector(DataSiswaAktifRombel);
    const initialDataNilaiRaport = useAppSelector(NilaiRaportCurrentRombelSelector);
    const dataInduk = useAppSelector(LastBukuIndukCurrentRombel);
    const rombel = useAppSelector(state=>state.fokusRombel.value);
    const tapel  = currentTapel({variant:'full'})
    const semester  = currentTapelProperties({variant:'getSemester'})
    
    const initialFisik:PengolahanPerkembanganFisik[] = useMemo(()=>{
        if(initialDataSiswa.length === 0 && initialDataNilaiRaport.length === 0) return [];

        if(initialDataNilaiRaport.length === 0 && initialDataSiswa.length > 0){
            return initialDataSiswa.map(siswa=>{
                return {
                    idbaris: 0 , 
                    idsiswa: siswa.id,
                    rombel:siswa.nama_rombel,
                    namasiswa: siswa.pd_nama,
                    nis: siswa.nis,
                    nisn:siswa.nisn,
                    dataTinggiBadan: {TINGGIBADAN_SEMESTER_1:null, TINGGIBADAN_SEMESTER_2:null},
                    dataBeratBadan: {BERATBADAN_SEMESTER_1:null, BERATBADAN_SEMESTER_2:null}
                    

                }
            })
        }
        return initialDataNilaiRaport

    },[initialDataNilaiRaport, initialDataSiswa])
    
    const initialBukuInduk:PengolahanPerkembanganFisik[] = useMemo(()=>{
        return initialDataSiswa.map(bb=>{
            const tb = dataInduk.find(s=> s.tokensiswa === bb.id);
            // const TINGGIBADAN_SEMESTER_1 = semester === 1 ? tb?.TINGGIBADAN_SEMESTER_2 || null: tb?.TINGGIBADAN_SEMESTER_1 || null;
            const TINGGIBADAN_SEMESTER_1 = tb?.TINGGIBADAN_SEMESTER_1 || null;
            const TINGGIBADAN_SEMESTER_2 = tb?.TINGGIBADAN_SEMESTER_2 || null 
            // const BERATBADAN_SEMESTER_1 = semester === 1 ? tb?.BERATBADAN_SEMESTER_2 || null : tb?.BERATBADAN_SEMESTER_1 || null;
            const BERATBADAN_SEMESTER_1 = tb?.BERATBADAN_SEMESTER_2 || null ;
            const BERATBADAN_SEMESTER_2 = tb?.BERATBADAN_SEMESTER_2 || null;
            return {
                idbaris:0,
                idsiswa: bb.id,
                namasiswa: bb.pd_nama,
                rombel: bb.nama_rombel,
                dataBeratBadan: {BERATBADAN_SEMESTER_1, BERATBADAN_SEMESTER_2},
                dataTinggiBadan: {TINGGIBADAN_SEMESTER_1, TINGGIBADAN_SEMESTER_2},
                
            }
        })
    },[initialDataSiswa, dataInduk])
    
    return(
        <PerkembanganFisikPage rombel={rombel ?? ''} dataBukuInduk={initialBukuInduk}  initialData={initialFisik} tapel={tapel} dataSiswa={initialDataSiswa}/>
    )
}
