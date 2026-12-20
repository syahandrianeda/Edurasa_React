import {useMemo, useState} from 'react'
import ExportNilaiUntukERaport from "./comp-e-raport-helper/export-nilai-untuk-e-raport";
import { SelectionNavigator } from "~/components/selects/selection-navigator";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import type { KoleksiKompetensiERaport, KoleksiNilaiERaportDanKompetensinya } from '~/domain/e-raport/koleksi-tp-e-raport';
import { getNumberFromString } from '~/lib/get-number';
import { currentTapelProperties } from '~/lib/current-tapel';
import getFaseByRombel from '~/lib/get-fase-by-rombel';
import type { faseMerdekaType } from '~/types/kurikulum/kurikulum-type';
import { ButtonExportExcel } from '~/controllers/raport/export-import/buttton-export-excel';
import { useExportTarget } from '~/layouts/exports/export-target-provider';
import PetunjukImportTpERaport from './comp-e-raport-helper/petunjuk-import-tp';

type Props = {
    dataNilai: KoleksiNilaiERaportDanKompetensinya[]
    data:KoleksiKompetensiERaport[],
    mapelRombel:jp_mapelApp[],
    rombel:string,
    
}
export default function NilaiERaportPage({dataNilai, data, mapelRombel, rombel}:Props){
    const exportRef = useExportTarget('print-area-modal') as React.Ref<HTMLDivElement>;
    const tingkat = getNumberFromString(rombel);
    const faseName = getFaseByRombel(rombel) as faseMerdekaType;
    const semester = currentTapelProperties({variant:'getSemester'}) as number
    const [mapel, setMapel] = useState<jp_mapelApp|null>(mapelRombel.at(0)?? null);
    const dataMapel = useMemo(()=>{
        if(!mapel) return []

        const found = data.find(s=>s.kodeMapel === mapel?.kode);
        if(found){
            return found.dataKompetensi
        }
        return []
    }, [data, mapel])
    return (
        <div className="p-1 relative">
            <PetunjukImportTpERaport/>
            <div className="min-h-dvh mb-5" ref={exportRef}>
                <h3 className="uppercase text-center font-bold">Format Nilai E-Raport dan Sebarannya</h3>
                <h3 className="uppercase text-center font-bold mb-7">Mata Pelajaran {mapel?.nama_mapel}</h3>
                <ExportNilaiUntukERaport dataNilai={dataNilai} header={dataMapel} mapelSelected={mapel}/>
                
                
            </div>
            <div className="border print:hidden z-50 sticky bottom-0 flex flex-row justify-center items-center rounded-t-xl p-2 bg-linear-to-b from-sky-300 to-sky-200 gap-2">
                <div className='flex flex-col md:flex-row md:w-10/12 md:mx-auto gap-2 items-center'>
                    <SelectionNavigator
                        options={mapelRombel ?? []}
                        value={mapel}
                        getValue={(item)=>String(item?.kode ?? ``)}
                        getLabel={(item=>item?.nama_mapel ?? '')}
                        onValueChange={(value)=>{
                            // hasUserChangedSetting.current = true;
                            // failedSettingSave.current = null;
                            setMapel(value);
                        }}
                        className="w-full"
                        placeholder="Pilih Mapel"

                    />
                    {
                        dataNilai?.length > 0 && dataMapel.length > 0 && (
                            <ButtonExportExcel className="px-4 py-0 text-[12px]" nama_file={'Nilai raport edura mapel '+ mapel?.nama_mapel + ' kelas '+ rombel} labelName="Export" />
                        )
                    }

                </div>
                                        
            </div>
            

        </div>
    )
}