import {useMemo} from 'react';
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

type Props = {
    dataSiswa: SiswaType[]
    dataRaport:NilaiRaportAppType[],
    mapelRombel:jp_mapelApp[],
    settingRaport?: SettingRaportAppType
    rombel:string,
    bukuInduk?: DataBukuIndukSliceType[],//BukuIndukSheetType[],
    raportKokurikuler: RaportKokurikuleAppType[],
    semester: number
}
export default function aRaportToBukuIndukPage({dataSiswa, bukuInduk, raportKokurikuler,  dataRaport, mapelRombel, settingRaport, semester,  rombel}:Props){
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
                settingRaport
            ).build()
    }, [bukuInduk, dataSiswa, mapelRombel, raportKokurikuler,  dataRaport, settingRaport, semester,  rombel]);
    
    const onSubmit =()=>{
        console.log(instansiasi.dataParameterInduk)
    }
    
    return (
        <div className="p-1 relative">
            <BadgeSourceSetting isFromServer={instansiasi?.savedStatus ?? false} className="sticky top-14 z-50"/>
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
                <ButtonSaveAwesome labelButton='Simpan' className='px-4 py-1' onClick={onSubmit}/>
            </div>
        
        </div>
    )
}