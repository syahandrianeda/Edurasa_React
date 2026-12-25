import {useCallback, useMemo} from 'react';
import type { SettingRaportAppType } from "~/types/raport/setting-raport-type"
import RowIdentitasUtama from "./rows/identitas-utama"
import RaportToIndukKurmerBuilder from "~/domain/raport/raport-to-induk/build-raport-to-induk"
import type { SiswaType } from "~/types/siswa"
import { currentTapel, currentTapelProperties } from '~/lib/current-tapel';
import type { DataBukuIndukSliceType } from '~/context-reduct/global-state/buku-induk/buku-induk-slilce';
import { getNumberFromString } from '~/lib/get-number';
import type { NilaiRaportAppType } from '~/types/raport/nilai-raport-sheet-type';
import type { jp_mapelApp } from '~/types/mapel/jp_mapel';
import type { RaportKokurikuleAppType } from '~/types/kokurikuler/raport-kokurikuler-sheet-type';
import DetailComp from '~/components/details-comp/detail-comp';
import DataSiswaCurrentInduk from './rows/data-siswa-current-induk';
import DataSiswaMutasiCurrentTapel from './rows/data-siswa-mutasi-current-tapel';
import BadgeSourceSetting from '../raport/comp/badge-source-setting';
import DataMapelBukuIndukCurrentRombel from './rows/data-mapel-buku-induk-current-rombel';
import DataKompetensiYangDiukur from './rows/data-kompetensi-yang-diukur';
import DataNilaiHasilBelajarInduk from './rows/data-nilai-hasil-belajar-induk';
import DataDeskripsiPencapaianHasilBelajar from './rows/data-deskripsi-pencapaian-hasil-belajar';
import DataDeskripsiTertinggiTerendah from './rows/data-deskripsi-tertinggi-terendah';
import RekapKokurikulerYangDilaksanakanDanDilaporkan from './rows/rekap-kokurikuler-yang-dilaksanakan-dan-dilaporkan';
import DataNilaiKokurikulerBukuInduk from './rows/data-nilai-kokurikuler-buku-induk';
import DataNilaiRekapEkskulInduk from './rows/data-nilai-ekskul-rekap-induk';
import DataPerkembanganFisikRekapInduk from './rows/data-perkembangan-fisik-rekap-induk';
import DataPerkembanganKesehatanRekapInduk from './rows/data-perkembangan-kesehatan-rekap-induk';
import ButtonSaveAwesome from '~/components/button-awesome/save-button';
import DataRekapAbseniDiRekapBukuInduk from './rows/data-rekap-absensi';
import DataCatatanRekapRaportBukuInduk from './rows/data-catatan-walikelas-saran';
import type { KktpSheetType } from '~/types/kktp/kktp-sheet';
import DtoBukuInduk from '~/dtos/dto-buku-induk';
import { useCrudBukuInduk } from '~/controllers/buku-induk-controller/crud/crud-buku-induk';
import DispatchingResponseToStore from '~/lib/dispatching-response-to-store';
import type { BukuIndukSheetType } from '~/types/buku-induk/buku-induk-sheet-type';
import { ShowToasterSuccess } from '~/lib/toaster';
import { Loader } from 'lucide-react';
import {toast} from 'sonner';
import { schemaBukuInduk } from '~/types/buku-induk/buku-induk-schema';
import { isEqualArrayObject } from '~/lib/isEqualArrayObject';

type Props = {
    dataSiswa: SiswaType[]
    dataRaport:NilaiRaportAppType[],
    mapelRombel:jp_mapelApp[],
    settingRaport?: SettingRaportAppType
    rombel:string,
    raportKokurikuler: RaportKokurikuleAppType[],
    semester: number,
    kktp:KktpSheetType[],
    bukuInduk?: DataBukuIndukSliceType[],//BukuIndukSheetType[],
}
export default function RaportToBukuIndukPage({dataSiswa, bukuInduk, raportKokurikuler,  dataRaport, mapelRombel, settingRaport, semester, kktp,  rombel}:Props){
    const {actions, state} = useCrudBukuInduk();
    const tapel = currentTapel({variant:'onlyTapel'});
    const tapelShort = currentTapel({variant:'short'});
    const jenjang = getNumberFromString(rombel);
    const firstYearTapel = currentTapelProperties({variant:'firstYear'}) as number;
    const lastYearTapel = currentTapelProperties({variant:'lastYear'}) as number;
    
    const instansiasi = useMemo(()=>{
        const currentInduk = bukuInduk?.find(s=>s.tapel === Number(tapelShort))?.data;
        return new RaportToIndukKurmerBuilder(
                dataSiswa, 
                mapelRombel, 
                currentInduk ?? [],
                dataRaport,
                raportKokurikuler,
                // currentRaport,
                rombel, 
                firstYearTapel, 
                lastYearTapel, 
                semester,
                kktp,
                settingRaport,
            ).build()
    }, [bukuInduk, dataSiswa, mapelRombel, raportKokurikuler, kktp, dataRaport, settingRaport, semester, tapelShort,  rombel]);
    
    const isSaved = instansiasi.savedStatus && instansiasi.dataParameterInduk.every(s=>s.idbaris !==0) ;
    
    const onSubmit =useCallback(async()=>{
        if(isSaved){
            ShowToasterSuccess('Tidak ada perubahan yang perlu disimpan')
            // return;
        }
        const konfirmasi = confirm('Anda yakin ingin menyimpan ini, pastikan data ini benar-benar valid karena akan dijadikan sumber utama data?');
        if(!konfirmasi){
            ShowToasterSuccess('Anda membatalkan proses peng-update-an')
            return;
        }

        const dto = DtoBukuInduk.arrayFromSheet(instansiasi.dataParameterInduk);
        const parameter = {
            data:dto,
            shortTapel: tapelShort,
            schema: schemaBukuInduk
        }
        const requeset = actions.update(parameter).then(async (respon)=>{
            
            if(!respon.success){
                throw new Error('Gagal mengirimkan data, '+respon?.message)
            }
            
            if(!respon.detailResponse){
                throw new Error('Gagal mengirimkan data karena kesalahan format tab spreadsheet, '+respon?.message)
            }

            const {success, data, detailResponse} = respon;
            const currentData = Array.isArray(data)? data : [data];
            await DispatchingResponseToStore(success, currentData as BukuIndukSheetType[], detailResponse, rombel)
            return respon
        }).catch(er=>{
            throw er
        })
        
        toast.promise(requeset, {
            loading: 'Sedang mengirimkan data',
            success: 'Berhasil memperbarui data buku induk tapel '+ tapelShort,
            error: (er=> 'Oups, pengiriman gagal, '+ String(er))

        })

        
    }, [instansiasi, actions])
    
    return (
        <div className="p-1 relative">
            <BadgeSourceSetting isFromServer={isSaved} className="sticky top-14 z-50"/>
            <div className='p-1 mb-5'>
                <h3 className="text-2xl font-extrabold mb-0 uppercase text-center">Rekaputilasi Data Buku Induk</h3>
                <h4 className="text-2xl font-extrabold mb-7 uppercase text-center">Kelas {rombel}</h4>
                <ol className='list-[upper-alpha] ps-6 marker:font-bold  [&>li]:mb-2'>
                    <li className='list-item'>
                        <strong>Data Utama Buku Induk</strong>
                        <RowIdentitasUtama instansiasi={instansiasi} tapel={tapel}/>
                    </li>
                    <li className='list-item space-y-2'>
                        <strong>Data Murid</strong>
                        <DetailComp titleSummary="Siswa Aktif" className='bg-transparent'>
                            <DataSiswaCurrentInduk data={instansiasi.siswaAktif}/>
                        </DetailComp>
                        <DetailComp titleSummary="Siswa Mutasi/Pindah" className='bg-transparent'>
                            <DataSiswaMutasiCurrentTapel data={instansiasi.siswaMutasi}/>
                        </DetailComp>
                    </li>
                    <li className='list-item space-y-2'>
                        <strong>Data Intrakurikuler (mapel dan nilai hasil belajar)</strong>
                        <DetailComp titleSummary='Mata Pelajaran yang dilaksanakan' className='bg-transparent'>
                            <DataMapelBukuIndukCurrentRombel data={instansiasi.koleksiMapelBukuInduk}/>
                        </DetailComp>
                        <DetailComp titleSummary={`Kompetensi yang diukur tiap Mata Pelajaran dalam satu jenjang (kelas ${jenjang})`} className='bg-transparent'>
                            <DataKompetensiYangDiukur data={instansiasi.dataKompetensiYangDiukur}/>
                        </DetailComp>
                        <DetailComp titleSummary='Nilai Hasil Belajar' className='bg-transparent'>
                            <DataNilaiHasilBelajarInduk data={instansiasi.dataPropertiKoleksiNilaiMapelInduk} mapelInduk={instansiasi.koleksiMapelBukuInduk}/>
                        </DetailComp>
                        <DetailComp titleSummary='Deskripsi Pencapaian Hasil Belajar' className='bg-transparent'>
                            <DataDeskripsiPencapaianHasilBelajar data={instansiasi.dataPropertiKoleksiNilaiMapelInduk} mapelInduk={instansiasi.koleksiMapelBukuInduk}/>
                        </DetailComp>
                        <DetailComp titleSummary='Pencapaian Kompetensi Tertinggi dan Terendah' className='bg-transparent'>
                            <DataDeskripsiTertinggiTerendah data={instansiasi.dataPropertiKoleksiNilaiMapelInduk} mapelInduk={instansiasi.koleksiMapelBukuInduk}/>
                        </DetailComp>
                    </li>
                    <li className='list-item space-y-2'>
                        <strong>Data Kokurikuler</strong>
                        <RekapKokurikulerYangDilaksanakanDanDilaporkan rombel={rombel} jumlahKegiatanYangDilaksanakan={instansiasi.jumlahKegiatanYangDilaksanakan}/>
                        <DetailComp titleSummary='Pencapaian Profil Lulusan Kokurikuler' className='bg-transparent'>
                            <DataNilaiKokurikulerBukuInduk data={instansiasi.dataRaport}/>
                        </DetailComp>
                    </li>
                    <li className='list-item'>
                        <strong>Data Ekstrakurikuler</strong>
                        <DetailComp titleSummary='Pencapaian Kegiatan Ekstrakurikuler' className='bg-transparent'>
                            <DataNilaiRekapEkskulInduk data={instansiasi.dataRaport}/>
                        </DetailComp>
                    </li>
                    <li className='list-item space-y-2'>
                        <strong>Data Perkembangan Fisik dan Kesehatan</strong>
                        <DetailComp titleSummary='Perkembangan Fisik' className='bg-transparent'>
                            <DataPerkembanganFisikRekapInduk data={instansiasi.dataRaport}/>
                        </DetailComp>
                        <DetailComp titleSummary='Perkembangan Kesehatan' className='bg-transparent'>
                            <DataPerkembanganKesehatanRekapInduk data={instansiasi.dataRaport}/>
                        </DetailComp>
                    </li>
                    <li className='list-item space-y-2'>
                        <strong>Data Absensi</strong>
                        <DetailComp titleSummary='Data Absensi' className='bg-transparent'>
                            <DataRekapAbseniDiRekapBukuInduk data={instansiasi.dataRaport}/>
                        </DetailComp>
                    </li>
                    <li className='list-item space-y-2'>
                        <strong>Data Catatan Walikelas</strong>
                        <DetailComp titleSummary='Catatam Wali kelas (saran-saran)' className='bg-transparent'>
                            <DataCatatanRekapRaportBukuInduk data={instansiasi.dataRaport}/>
                        </DetailComp>
                    </li>
                </ol>
            </div>
            <div className="border print:hidden z-50 sticky bottom-0 flex flex-row justify-center items-center rounded-t-3xl p-2 bg-linear-to-b from-green-400  to-green-700 gap-2">
                <ButtonSaveAwesome disabled={state.isSubmitting} labelButton='Simpan' className='px-4 py-1' onClick={onSubmit}>
                    {
                        state.isSubmitting && <Loader className="animate-spin self-center" size={12}/>
                    }
                </ButtonSaveAwesome>
            </div>
        
        </div>
    )
}