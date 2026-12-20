import { useAppSelector } from "~/context-reduct/hook"
import { DataSiswaAktifRombel } from "~/context-reduct/selectores/data-siswa-aktif"
import { useEffect, useState } from "react";
import type { SiswaType } from "~/types/siswa";
import { useExportTarget } from "~/layouts/exports/export-target-provider";
import ButtonPrintModal from "~/controllers/modal-cetak/control-export-print";
import { Field, FieldContent, FieldGroup } from "~/components/ui/field";
import { SelectionNavigator } from "~/components/selects/selection-navigator";
import DataProfilRaport from "./comp-isi/data-profil-raport";
import DataNilaiRaport from "./comp-isi/data-nilai-raport";
import DataKokurikuler from "./comp-isi/data-kokurikuler";
import DataEkstraKurikuler from "./comp-isi/data-ekstrakurikuler";
import DataTinggiBeratBadan from "./comp-isi/data-tinggi-berat-badan";
import DataKesehatan from "./comp-isi/data-kesehatan";
import DataPrestasi from "./comp-isi/data-prestasi";
import DataAbsensiRaport from "./comp-isi/data-absensi";
import KeputusanKenaikanKelulusan from "./comp-isi/keputusan-kenaikan-kelulusan";
import DataSaran from "./comp-isi/data-Saran";
import DataTanggapanOrangTua from "./comp-isi/data-tanggapan-orangtua";
import TtdRaport from "./comp-isi/ttd-raport";
import { currentTapelProperties } from "~/lib/current-tapel";
import { MapelRaportCurrentRombel } from "~/context-reduct/selectores/mapel-rombel-selector";
import { NilaiRaportCurrentRombelSelector } from "~/context-reduct/selectores/nilai-raport-selector";
import HalamanIsiRapotBuilder from "~/domain/raport/infrastructures/builder/HalamanIsiRaporBuilder";
import type { HalamanIsiRaportType } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType";
import { CurrentSettingRaportRombel } from "~/context-reduct/selectores/setting-raport-selector";
import { RaportKokurikulerCurrentRombelSelector } from "~/context-reduct/selectores/raport-kokurikuler-selector";

export default function HalamanIsiRaportPage(){
    const exportRef = useExportTarget('print-area-modal') as React.Ref<HTMLDivElement>;;
    const dataSiswa = useAppSelector(DataSiswaAktifRombel);
    const mapelRombel = useAppSelector(MapelRaportCurrentRombel);
    const nilaiRaport = useAppSelector(NilaiRaportCurrentRombelSelector);
    const settingRaportServer = useAppSelector(CurrentSettingRaportRombel);
    const raportKokurikuler = useAppSelector(RaportKokurikulerCurrentRombelSelector)
    const buildData = HalamanIsiRapotBuilder.build(nilaiRaport,mapelRombel.data, dataSiswa, raportKokurikuler);
    const [showTtd, setShowTtd] = useState<boolean>(true)
    const [showTtdWalas, setShowTtdWalas] = useState<boolean>(true)
    const [showStempel, setShowStempel] = useState<boolean>(true)
    const [siswa, setSiswa] = useState<SiswaType|null>(dataSiswa.at(0)??null);
    const [dataRaport, setDataRaport] = useState<HalamanIsiRaportType|null>(buildData.at(0)??null);
    const semester = currentTapelProperties({variant:'getSemester'})
    
    useEffect(()=>{
        const buildData = HalamanIsiRapotBuilder.build(nilaiRaport,mapelRombel.data, dataSiswa, raportKokurikuler);
        setDataRaport(buildData.at(0)?? null);
    }, [setDataRaport, nilaiRaport,mapelRombel.data, dataSiswa])
    console.log({dataRaport})
    return (
        <>
            <div ref={exportRef}  className="flex flex-col gap-1 mb-5 print:block">
                <div className="border w-[210mm]  print:w-[210mm] print:px-4 print:py-3 mb-12 print:border-0 p-2 flex flex-col justify-start mx-auto print:block" >
                    <h3 className="font-extrabold text-center text-2xl uppercase mb-7">Laporan Hasil Belajar</h3>
                    <DataProfilRaport dataRaport={dataRaport}/>
                    <div className="flex flex-col mb-2">
                        <p className="font-bold">A. Nilai dan Capaian Kompetensi</p>
                        <DataNilaiRaport dataRaport={dataRaport}/>
                    </div>
                    <div className="flex flex-col mb-2 print:block print:break-inside-avoid">
                        <p className="font-bold">B. Kokurikuler</p>
                        <DataKokurikuler data={dataRaport?.raportKokurikuler ?? ''}/>
                    </div>
                    <div className="flex flex-col mb-2 print:block print:break-inside-avoid">
                        <p className="font-bold">C. Ekstrakurikuler</p>
                        <DataEkstraKurikuler  dataRaport={dataRaport}/>
                    </div>
                    <div className="flex flex-col mb-2 print:block print:break-inside-avoid">
                        <p className="font-bold">D. Perkembangan Fisik (Tinggi dan Berat Badan)</p>
                        <DataTinggiBeratBadan tinggiBadan={dataRaport?.dataTinggiBadan} beratBadan={dataRaport?.dataBeratBadan}/>
                    </div>
                    <div className="flex flex-col mb-2 print:block print:break-inside-avoid">
                        <p className="font-bold">E. Perkembangan Kondisi Kesehatan</p>
                        <DataKesehatan dataRaport={dataRaport}/>
                    </div>
                    <div className="flex flex-col mb-2 print:block print:break-inside-avoid">
                        <p className="font-bold">F. Prestasi</p>
                        <DataPrestasi data={dataRaport?.dataPrestasi ?? []}/>
                    </div>
                    <div className="flex flex-col mb-2 print:block print:break-inside-avoid">
                        <p className="font-bold">G. Ketidakhadiran</p>
                        <DataAbsensiRaport data={dataRaport?.kehadiran}/>
                    </div>
                    <div className="flex flex-col mb-2 print:block print:break-inside-avoid">
                        <p className="font-bold">H. Catatan Wali Kelas</p>
                        <DataSaran data={dataRaport?.saran ?? ''}/>
                    </div>
                    <KeputusanKenaikanKelulusan namaSiswa={siswa?.pd_nama ?? ''} keputusan="Naik Ke kelas 6"/>
                    <div className="flex flex-col mb-2 print:block print:break-inside-avoid">
                    <DataTanggapanOrangTua/>
                    <TtdRaport showStempel={showStempel} showTtdKepsek={showTtd} showTtdWalas={showTtdWalas} titimangsa={settingRaportServer?.titimangsa_raport ?? dataRaport?.titimangsaa ?? new Date()}/>

                    </div>

                </div>
            </div>
            
            <div className="border sticky bottom-0 flex flex-row items-center rounded-t-xl p-2 bg-linear-to-b from-sky-300 to-sky-200 gap-2">
                <FieldGroup className="w-1/3 p-1 bg-sky-100 rounded-xl">
                    <FieldContent>
                        <Field orientation={'horizontal'} className="text-[10px] w-fit">
                            <input
                                type="checkbox"
                                checked={showTtdWalas}
                                onChange={()=>setShowTtdWalas(val=>!val)}
                                id="showTtdWalas"
                                />
                            <label htmlFor="showTtdWalas" className="text-nowrap">
                                Tampilkan Ttd Wali Kelas
                            </label>
                        </Field>
                        {
                            semester === 2 && (<>
                                <Field orientation={'horizontal'} className="text-[10px] w-fit">
                                    <input
                                        type="checkbox"
                                        checked={showTtd}
                                        onChange={()=>setShowTtd(val=>!val)}
                                        id="showTtd"
                                        />
                                    <label htmlFor="showTtd" className="text-nowrap">
                                        Tampilkan Ttd Kepsek
                                    </label>
                                </Field>
                                <Field orientation={'horizontal'} className="text-[10px] w-fit">
                                    <input
                                        type="checkbox"
                                        checked={showStempel}
                                        onChange={()=>setShowStempel(val=>!val)}
                                        id="showStempel"
                                        />
                                    <label htmlFor="showStempel" className="text-nowrap">
                                        Tampilkan Stempel
                                    </label>
                                </Field>
                            </>)
                        }

                    </FieldContent>
                </FieldGroup>
                <SelectionNavigator
                    options={buildData ?? []}
                    value={dataRaport}
                    getValue={(item)=>String(item?.dataSiswa.id)}
                    getLabel={(item=>item?.dataSiswa.pd_nama ?? '')}
                    onValueChange={setDataRaport}
                />
                <ButtonPrintModal className="m-0 px-4 py-0" type="portrait"/>
                    
                
            </div>
        </>
    )
}