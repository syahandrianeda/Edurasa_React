import type { controlDropdownKelas } from "~/components/dropdowns/rombel-dropdown";
import { useAppSelector } from "~/context-reduct/hook";
import { DataSiswaAktifWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import { NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import { defineAbsenRombelNeeded } from "~/domain/enloaded/intial-enloaded/by-route-page/absensi/absensi-needed";
import type { Route } from "./+types/rekap-absensi-raport-route";
import { OrmAbsensiSelector } from "~/context-reduct/selectores/absensi-selector";
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";
import type { dataAbsensiRekapSemester } from "~/domain/absensi/orm-absensi-type";
import RekapAbsensiRaportPage from "~/pages/raport/rekap-absensi-raport-page";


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
        titleTambahan:'Absensi Raport',
        controlKelas: settingRombel,
        toolbarTabs: undefined,// ConfigToolbarDesainPraSoal,//ConfigToolbarSelectMapel
        showExport:false,
        mustLoadSheetNeedSiswaIfExist:true,
        pesanLoading:'Mempersiapkan Rekap Absensi dalam satu semeter',
        addPesanRombel:{isAdd:true, type:'rombel', includeFaseName:false},
        sheetNeeded: defineAbsenRombelNeeded,
        
        
                
    };
}


export default function RekapAbsensiRaportRoute() {
    const initialDataSiswa = useAppSelector(DataSiswaAktifWithValidation);
    const rombel = useAppSelector(state=>state.fokusRombel.value);
    const currentSemester = currentTapelProperties({variant:'getSemester'}) as number;
    const tapel = currentTapel({variant:'full'})
    const ormAbsen = useAppSelector(OrmAbsensiSelector);
    const nilaiRaportSheetApp = useAppSelector(NilaiRaportCurrentRombelSelector);
    const absenEdura: dataAbsensiRekapSemester[]= ormAbsen?.dataAbsenOnThisSemester (currentSemester, false) ?? [];
    

    /** rekap absensi pada data raport belum tentu  tersedia, misalnya ketika pertama kali membuat raport
     * (property) absenRaportSiap: PengolahanRekapAbsensiRaport[]
    */
//    const initialRekapAbsensiSheet:PengolahanRekapAbsensiRaport[] = useMemo(()=>{
//         if(nilaiRaportSheetApp.length === 0){
//             return initialDataSiswa.map(({data})=>{
//                 return {
//                     idbaris: 0,
//                     idsiswa: data.id,
//                     namasiswa: data.pd_nama,
//                     rombel: data.nama_rombel,
//                     dataAbsensi: {Sakit:null, Ijin:null, Alpa:null}
//                 }
//             })
//         }
//         return nilaiRaportSheetApp
//    },[initialDataSiswa, nilaiRaportSheetApp.length]);

//    const initialDataAbsenEdura:PengolahanRekapAbsensiRaport[] = useMemo(()=>{

//         return absenEdura.map(absen=>{
//             return {
//                 idbaris:0,
//                 idsiswa: absen.id,
//                 namasiswa: absen.pd_nama,
//                 rombel: rombel ?? '',
//                 dataAbsensi: {Sakit: absen.total_sakit || null, Ijin: absen.total_ijin || null, Alpa: absen.total_alpa || null}

//             }
//         })
//    },[absenEdura]);
    const absenDefault = initialDataSiswa.map(({data})=>{
                return {
                    idbaris: 0,
                    idsiswa: data.id,
                    namasiswa: data.pd_nama,
                    rombel: data.nama_rombel,
                    dataAbsensi: {Sakit:null, Ijin:null, Alpa:null}
                }
            })
    const initialRekapAbsensiSheet = nilaiRaportSheetApp.length > 0 ? nilaiRaportSheetApp : absenDefault;
    const initialDataAbsenEdura = absenEdura.map(absen=>{
            return {
                idbaris:0,
                idsiswa: absen.id,
                namasiswa: absen.pd_nama,
                rombel: rombel ?? '',
                dataAbsensi: {Sakit: absen.total_sakit || null, Ijin: absen.total_ijin || null, Alpa: absen.total_alpa || null}

            }
        });
    
    return(
        <RekapAbsensiRaportPage absenEdura={initialDataAbsenEdura} rombel={rombel ?? ''} semester={currentSemester} absenRaportSiap={initialRekapAbsensiSheet} tapel={tapel}/>
    )
}
