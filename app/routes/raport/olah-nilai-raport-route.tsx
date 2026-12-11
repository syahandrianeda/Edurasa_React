import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import type { Route } from "./+types/olah-nilai-raport-route";
import { ConfigToolbarOlahNilai } from "~/controllers/raport/toolbar/config-toolbar-olah-nilai";
import OlahRekapNilaiRaportPage from "~/pages/raport/olah-nilai-raport-page";
import { useAppSelector } from "~/context-reduct/hook";
import { useFilterContext } from "~/components/toolbars/state-toolbar/state-toolbar";
import { DataSiswaAktifWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import type { SourceOlahRaportContextSelected } from "~/controllers/raport/toolbar/context/elemen-toolbar-info";
import { InstanceDataTagihanPenilaianSector } from "~/context-reduct/selectores/daftar-tagihan-penilaian-selector";
import type { DataRekapRaportOlahNilaiView } from "~/domain/raport/types/rekap-raport-olah-nilai-view";
import OlahNilaiRekapRaportBuilder from "~/domain/raport/infrastructures/builder/OlahNilaiRekapRaportBuilder";
import { useMemo } from "react";
import { MapelRaportCurrentRombel } from "~/context-reduct/selectores/mapel-rombel-selector";
import { refrensiOlahNilaiRaportNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-nilai-raport";
import { NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import { CurrentSettingRaportRombel } from "~/context-reduct/selectores/setting-raport-selector";
import { KktpCurrentJenjangSelector } from "~/context-reduct/selectores/kktp-selector";
import type { jp_mapelAppWithKkm } from "~/types/mapel/jp_mapel";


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
        sheetNeeded: refrensiOlahNilaiRaportNeeded,
        mustLoadSheetNeedSiswaIfExist:true
    };
}


export default function SettingPredikatRaportRoute() {
    const {value} = useFilterContext<SourceOlahRaportContextSelected>();
    const dataSiswa = useAppSelector(DataSiswaAktifWithValidation)
    const instancPaketSoal = useAppSelector(InstanceDataTagihanPenilaianSector)
    const nilaiRaportSheetApp = useAppSelector(NilaiRaportCurrentRombelSelector);
    const settingRaportServer = useAppSelector(CurrentSettingRaportRombel);
    const mapelRaport = useAppSelector(MapelRaportCurrentRombel);
    const kktp = useAppSelector(KktpCurrentJenjangSelector);
    
    const dataNilaiRaportAsal = useMemo(()=>{
        if(!instancPaketSoal) return {raportAsal:[], raportSiap:[]};

        const dataNilaiPerKategoriTagihan = instancPaketSoal?.raporAsal ;//?.find(s=>s.type === 'harian');
        const mapelRaport = instancPaketSoal?.MapelRaport ;
            
        const raportAsal =  OlahNilaiRekapRaportBuilder.fromSheetKd(dataSiswa, mapelRaport, dataNilaiPerKategoriTagihan);
        const raportSiap:DataRekapRaportOlahNilaiView[] = OlahNilaiRekapRaportBuilder.fromSheetNilaiRaport(dataSiswa, mapelRaport, nilaiRaportSheetApp)

        return { 
            raportAsal,
            raportSiap
        }
    }, [instancPaketSoal, dataSiswa, mapelRaport,nilaiRaportSheetApp])
    const mapelKktp: jp_mapelAppWithKkm[] = mapelRaport?.data.map(m=>{
        const foundKktp = kktp.find(s=>s.kodemapel === m.kode)!
        return {
            ...m,
            ...foundKktp

        }
    })
    return(
        <OlahRekapNilaiRaportPage 
            sourceRekapRaport={value?.extra?.sourceRekapRaport ?? 'raportSiap'} 
            // mapelRaport={mapelRaport?.data ?? []}
            mapelRaport={mapelKktp ?? []}
            dataSiswa={dataSiswa ?? []}
            raportAsal={dataNilaiRaportAsal.raportAsal}
            raportSheet={dataNilaiRaportAsal.raportSiap}
            settingRaport={settingRaportServer}
        />
        
    )
}
