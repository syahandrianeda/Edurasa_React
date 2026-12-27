import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";

import { useAppSelector } from "~/context-reduct/hook";
import {useMemo} from 'react';
import { DataSiswaAktifRombel, selectAllSiswaDTO } from "~/context-reduct/selectores/data-siswa-aktif";
import { MapelRaportCurrentRombel } from "~/context-reduct/selectores/mapel-rombel-selector";
import { NilaiRaportCurrentJenjangSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import { CurrentSettingRaportRombel } from "~/context-reduct/selectores/setting-raport-selector";
import { RaportKokurikulerCurrentRombelSelector } from "~/context-reduct/selectores/raport-kokurikuler-selector";
import RaportToBukuIndukPage from "~/pages/buku-induk/raport-to-buku-induk-page";
import { DtoBukuIndukSelector } from "~/context-reduct/selectores/buku-induk-selector";
import { raportToBukuIndukNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/raport-to-buku-induk-needed";
import { currentTapelProperties } from "~/lib/current-tapel";
import type { DataBukuIndukSliceType } from "~/context-reduct/global-state/buku-induk/buku-induk-slilce";
import { KktpCurrentJenjangSelector } from "~/context-reduct/selectores/kktp-selector";
import type { Route } from "./+types/riwayat-Raport-route";
import DetailComp from "~/components/details-comp/detail-comp";
import { getKoleksiRiwayatSeluruhSiswaAktif } from "~/lib/get-koleksi-tapel-all-siswa";
import { getNumberFromString } from "~/lib/get-number";
import { getRiwayatSemesterWithJenjang } from "~/lib/get-riwayat-semester";
import { ConfigRiwayatRaport } from "~/controllers/raport/toolbar/config-riwayat-raport";
import { useFilterContext } from "~/components/toolbars/state-toolbar/state-toolbar";
import type { RiwayatTapelControlerType } from "~/controllers/raport/toolbar/riwayat-raport/kontrol-riwayat-raport";
import RiwayatRaportBukuInduk from "~/pages/raport/riwayat-raport-page";
import { getSessionRombel } from "~/infrastructures/session-storage/rombel-session";
import { MapelPureSelector } from "~/context-reduct/selectores/mapel-selector";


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
        titleTambahan:'Arsipkan Buku Induk',
        controlKelas: settingRombel,
        toolbarTabs: ConfigRiwayatRaport,
        showExport:false,
        pesanLoading:'Mempersiapkan Data Nilai Raport',
        addPesanRombel:{isAdd:true, type:'jenjang', includeFaseName:false},
        sheetNeeded: raportToBukuIndukNeeded,
        mustLoadSheetNeedSiswaIfExist:true
        
                
    };
}


export default function RiwayatRaportSiswaKelasIniRoute() {
   const dataInduk = useAppSelector(DtoBukuIndukSelector);
   const koleksiMapel = useAppSelector(MapelPureSelector)
//    const dataInduk = useAppSelector(selectAllSiswaDTO);
//    const dataSiswa = useAppSelector(DataSiswaAktifRombel);
   const dataSiswa = useAppSelector(selectAllSiswaDTO);
   const rombel = useAppSelector(st=>st.fokusRombel.value) ?? getSessionRombel();
   console.log({koleksiMapel})
    return(
        <RiwayatRaportBukuInduk dataInduk={dataInduk} dataSiswa={dataSiswa} rombel={rombel} koleksiMapel={koleksiMapel}/>
    )
}
