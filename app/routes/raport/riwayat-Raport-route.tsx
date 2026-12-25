import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";

import { useAppSelector } from "~/context-reduct/hook";
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector";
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
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        pesanLoading:'Mempersiapkan Data Nilai Raport',
        addPesanRombel:{isAdd:true, type:'jenjang', includeFaseName:false},
        sheetNeeded: raportToBukuIndukNeeded,
        mustLoadSheetNeedSiswaIfExist:true
        
                
    };
}


export default function RiwayatRaportSiswaKelasIniRoute() {
    const dataAkses = useAppSelector(AksesUpdateRaporCurrentRombel);
    const dataSiswa = useAppSelector(DataSiswaAktifRombel);
    const mapelRombel = useAppSelector(MapelRaportCurrentRombel);
    const nilaiRaport = useAppSelector(NilaiRaportCurrentJenjangSelector);
    const settingRaportServer = useAppSelector(CurrentSettingRaportRombel);
    const kktp = useAppSelector(KktpCurrentJenjangSelector);
    const rombel = useAppSelector(st=>st.fokusRombel.value) ?? '';
    const jenjang = getNumberFromString(rombel)
    const semester = currentTapelProperties({variant:'getSemester'}) as number;
    const bukuIndukSelector:DataBukuIndukSliceType[] = useAppSelector(DtoBukuIndukSelector);
    const raportKokurikuler = useAppSelector(RaportKokurikulerCurrentRombelSelector);
    const riwayatTapel = getRiwayatSemesterWithJenjang(jenjang, new Date())
    
    return(
        <div>
            {
                riwayatTapel.map((riwayat, ir)=>
                    <div key={riwayat.tapel+''+riwayat.jenjang} className="flex justify-between">
                        <div>{riwayat.tapel}</div>
                        <div>{riwayat.jenjang}</div>
                        <div>{riwayat.semester}</div>
                    </div>
                )
            }
            {
                bukuIndukSelector.map((induk, i)=>
                    <DetailComp key={induk.tapel} titleSummary={"Tapel kode "+ induk.tapel}>
                        {
                            induk.data.map((item, ii)=>
                                <div key={item.idbaris} className="flex justify-between flex-row">
                                    <div>{item.nama}</div>
                                    <div>[{item.rombel}] [semester {item.semester}]</div></div>
                            )
                        }

                    </DetailComp>
                    
                )
            }
        </div>
    )
}
