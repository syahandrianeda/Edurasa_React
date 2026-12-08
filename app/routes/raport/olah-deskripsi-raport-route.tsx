import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { ConfigToolbarOlahNilai } from "~/controllers/raport/toolbar/config-toolbar-olah-nilai";
import { refrensiOlahNilaiRaportNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/olah-nilai-raport";
import type { Route } from "./+types/olah-deskripsi-raport-route";
import OlahDeskripsiRaportPage from "~/pages/raport/olah-deskripsi-raport-page";
import { useAppSelector } from "~/context-reduct/hook";
import { DataSiswaAktifWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import { InstanceDataTagihanPenilaianSector } from "~/context-reduct/selectores/daftar-tagihan-penilaian-selector";
import { NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import { CurrentSettingRaportRombel } from "~/context-reduct/selectores/setting-raport-selector";
import { PropertyKurikulumCurrentJenjang, PropertyKurikulumMapelAktifSelector } from "~/context-reduct/selectores/kurmer-selector";
import { SettingPredikatCurrentRombel } from "~/context-reduct/selectores/setting-predikat-selector.";
import { initialDataSettingPredikat } from "~/domain/raport/value-default/setting-predikat-data";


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
        titleTambahan:'Olah Deskripsi',
        controlKelas: settingRombel,
        // toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        pesanLoading:'Mempersiapkan Data Pengolahan Deskripsi Nilai',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: refrensiOlahNilaiRaportNeeded,
        mustLoadSheetNeedSiswaIfExist:true
    };
}


export default function OlahDeskripsiRaporttRoute() {
    const instancePaketSoal = useAppSelector(InstanceDataTagihanPenilaianSector)
    const raportAsal    = instancePaketSoal?.raporAsal ?? [];
    const mapelRaport   = instancePaketSoal?.MapelRaport ?? [];
    const rombel = useAppSelector(s=>s.fokusRombel.value)
    const dataSiswa = useAppSelector(DataSiswaAktifWithValidation)
    const nilaiRaportSheetApp = useAppSelector(NilaiRaportCurrentRombelSelector);
    const settingRaportServer = useAppSelector(CurrentSettingRaportRombel);
    const kurikulum = useAppSelector(PropertyKurikulumCurrentJenjang);
    const predikatServer = useAppSelector(SettingPredikatCurrentRombel);
    const predikatDefault = initialDataSettingPredikat(rombel ?? '');
    const predikatServerRombel= predikatServer && predikatServer.length ? predikatServer : predikatDefault
    
    
    return(
        <OlahDeskripsiRaportPage
            siswa={dataSiswa}
            raportAsal={raportAsal}
            raportSiap = {nilaiRaportSheetApp}
            mapelRaport={mapelRaport}
            setting={settingRaportServer}
            rombel={rombel ?? ''}
            kurikulum={kurikulum}
            settingPredikat={predikatServerRombel}

        />
    )
}
