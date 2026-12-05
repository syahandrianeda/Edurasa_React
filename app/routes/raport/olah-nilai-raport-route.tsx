import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { sheetKurikulum_settingPredikat } from "~/domain/enloaded/intial-enloaded/by-sheet/kurikulum";
import type { Route } from "./+types/olah-nilai-raport-route";
import { ConfigToolbarOlahNilai } from "~/controllers/raport/toolbar/config-toolbar-olah-nilai";
import OlahRekapNilaiRaportPage from "~/pages/raport/olah-nilai-raport-page";
import { defineCreateItemSoalNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/banksoal/create-item-soal-needed";
import { useAppSelector } from "~/context-reduct/hook";
import { useFilterContext } from "~/components/toolbars/state-toolbar/state-toolbar";
import { DataSiswaAktifWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import type { SourceOlahRaportContextSelected } from "~/controllers/raport/toolbar/context/elemen-toolbar-info";
import { InstanceDataTagihanPenilaianSector } from "~/context-reduct/selectores/daftar-tagihan-penilaian-selector";
import type { DataRekapRaportOlahNilaiView } from "~/domain/raport/types/rekap-raport-olah-nilai-view";
import OlahNilaiRekapRaportBuilder from "~/domain/raport/infrastructures/builder/OlahNilaiRekapRaportBuilder";
import { useMemo } from "react";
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
        titleTambahan:'Olah Nilai',
        controlKelas: settingRombel,
        toolbarTabs: ConfigToolbarOlahNilai,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        pesanLoading:'Mempersiapkan Data Pengolahan Nilai',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: defineCreateItemSoalNeeded,
        mustLoadSheetNeedSiswaIfExist:true
    };
}


export default function SettingPredikatRaportRoute() {
    const dataSiswa = useAppSelector(DataSiswaAktifWithValidation)
    const {value} = useFilterContext<SourceOlahRaportContextSelected>();
    const instancPaketSoal = useAppSelector(InstanceDataTagihanPenilaianSector)
    const mapelRaport = useAppSelector(MapelRaportCurrentRombel)
    
    const dataNilaiRaportAsal = useMemo(()=>{
        if(!instancPaketSoal) return [];

        const dataNilaiPerKategoriTagihan = instancPaketSoal?.raporAsal ;//?.find(s=>s.type === 'harian');
        const mapelRaport = instancPaketSoal?.MapelRaport ;
            
        return OlahNilaiRekapRaportBuilder.fromSheetKd(dataSiswa, mapelRaport, dataNilaiPerKategoriTagihan)
        
    }, [instancPaketSoal, dataSiswa])
    
    const initialDataRaport: DataRekapRaportOlahNilaiView [] = useMemo(()=>{
        if( !value?.extra?.sourceRekapRaport){
            return []
        }
        if(value?.extra?.sourceRekapRaport === 'raportAsal'){
           return dataNilaiRaportAsal
            
        }
        // if(value?.extra?.sourceRekapRaport && dataSiswa && mapelRaport && dataNilaiPerKategoriTagihan){
        // }
        return []

    },[value?.extra?.sourceRekapRaport, dataNilaiRaportAsal])
    // const initialDataRaport=   OlahNilaiRekapRaportBuilder.fromSheetKd(dataSiswa, mapelRaport ?? [], dataNilaiPerKategoriTagihan ??[])
    return(
        <OlahRekapNilaiRaportPage 
            initialDataRaport={initialDataRaport} 
            sourceRekapRaport={value?.extra?.sourceRekapRaport ?? 'raportSiap'} 
            mapelRaport={mapelRaport?.data ?? []}
            dataSiswa={dataSiswa ?? []}
            raportAsal={dataNilaiRaportAsal}
        />
        // <div>Helloworld</div>
    )
}
