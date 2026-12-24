import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import type { Route } from "./+types/buku-induk-raport-saat-ini-route";
import { useAppSelector } from "~/context-reduct/hook";
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector";
import { selectAllSiswaDTO } from "~/context-reduct/selectores/data-siswa-aktif";
import { MapelRaportCurrentRombel } from "~/context-reduct/selectores/mapel-rombel-selector";
import { NilaiRaportCurrentJenjangSelector, NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import { CurrentSettingRaportRombel } from "~/context-reduct/selectores/setting-raport-selector";
import { RaportKokurikulerCurrentRombelSelector } from "~/context-reduct/selectores/raport-kokurikuler-selector";
import RaportToBukuIndukPage from "~/pages/buku-induk/raport-to-buku-induk-page";
import { DtoBukuIndukSelector } from "~/context-reduct/selectores/buku-induk-selector";
import { raportToBukuIndukNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/raport/raport-to-buku-induk-needed";
import { currentTapelProperties } from "~/lib/current-tapel";
import type { DataBukuIndukSliceType } from "~/context-reduct/global-state/buku-induk/buku-induk-slilce";
import { DataPenilalianKokurikulerRombelSelector, RekapKokurikuler, SettingKokurikulerSelector } from "~/context-reduct/selectores/data-kokurikuler-app-type-selector";
import getFaseByRombel from "~/lib/get-fase-by-rombel";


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
        titleTambahan:'Data Nilai Raport',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        pesanLoading:'Mempersiapkan Data Nilai Raport',
        addPesanRombel:{isAdd:true, type:'jenjang', includeFaseName:false},
        sheetNeeded: raportToBukuIndukNeeded,
        mustLoadSheetNeedSiswaIfExist:true
        
                
    };
}


export default function HalamanIsiRaportRoute() {
    const dataAkses = useAppSelector(AksesUpdateRaporCurrentRombel);
    const dataSiswa = useAppSelector(selectAllSiswaDTO);
    const mapelRombel = useAppSelector(MapelRaportCurrentRombel);
    const nilaiRaport = useAppSelector(NilaiRaportCurrentJenjangSelector);
    const settingRaportServer = useAppSelector(CurrentSettingRaportRombel);
    const rombel = useAppSelector(st=>st.fokusRombel.value) ?? '';
    // const fase = getFaseByRombel(rombel)
    const semester = currentTapelProperties({variant:'getSemester'}) as number;
    const bukuIndukSelector:DataBukuIndukSliceType[] = useAppSelector(DtoBukuIndukSelector);
    // const dataKokurikuler = useAppSelector(SettingKokurikulerSelector)?.at(0);
    
    const raportKokurikuler = useAppSelector(RaportKokurikulerCurrentRombelSelector)
    // const dataPenilaianKokurikuler = useAppSelector(DataPenilalianKokurikulerRombelSelector)
    return(
        <>
            {
                dataAkses.editable ? (
                    <div className="min-h-dvh flex flex-col justify-evenly h-dvh">
                        <div className="md:w-10/12 md:mx-auto rounded-2xl shadow-md shadow-rose-500 p-4 text-[12px]">
                            Silakan <strong>Tutup</strong> dahulu akses <strong>Akses Update Raport</strong> agar bisa mengirimkan data final raport ke Buku Induk
                        </div>
                    </div>
                ):
                (
                    <RaportToBukuIndukPage 
                            semester={semester} 
                            dataSiswa={dataSiswa} 
                            bukuInduk={bukuIndukSelector} 
                            rombel={rombel} 
                            settingRaport={settingRaportServer} 
                            dataRaport={nilaiRaport} 
                            mapelRombel={mapelRombel?.data ?? []}
                            raportKokurikuler={raportKokurikuler}
                        />
                )
                
            }
        </>
    )
}
