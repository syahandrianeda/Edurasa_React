import { useMemo } from "react";
import { useFilterContext } from "~/components/toolbars/state-toolbar/state-toolbar";
import type { DataBukuIndukSliceType } from "~/context-reduct/global-state/buku-induk/buku-induk-slilce";
import type { RiwayatTapelControlerType } from "~/controllers/raport/toolbar/riwayat-raport/kontrol-riwayat-raport";
import getStringTapelByShortTapel from "~/lib/get-string-tapel-by-tapel-short";
import type { BukuIndukSheetType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { SiswaType } from "~/types/siswa";
import PerbadinganKeadaanDataAntarTapelSemester from "./riwayat-raport/perbandingan-keadaan-data";
import SwtichKomponenRiwayatRekapInduk from "./riwayat-raport/switch-komponen-riwayat";
import PerbandinganDataRiwayatBuilder from "~/domain/raport/riwayat-raport/build-perbandingan-data-riwayat-tapel";
import type { InterfaceMapelSheet } from "~/types/mapel/mapel";


type Props = {
    dataInduk:DataBukuIndukSliceType[], 
    dataSiswa: SiswaType[],
    rombel:string,
    koleksiMapel:InterfaceMapelSheet[]
}
export default function RiwayatRaportBukuInduk({dataInduk, dataSiswa, rombel, koleksiMapel}:Props){
    const {value,updateExtra} = useFilterContext< RiwayatTapelControlerType>();
    const typeData = value?.extra?.typeDataRiwayat?.value;

    const dataIndukSelected = useMemo(()=>{
        const instansiasi = new PerbandinganDataRiwayatBuilder(dataSiswa, dataInduk, rombel, value?.extra?.riwayatTapelSelected, koleksiMapel).build()
        // if(!value?.extra?.riwayatTapelSelected) return []
        // const koleksiIdSiswa = dataSiswa.map(m=>m.id);
        // const tapelSelected =  value?.extra?.riwayatTapelSelected?.tapel ;
        // const semesterSelected =  value?.extra?.riwayatTapelSelected?.semester ;

        // const foundData = dataInduk.find(s=>s.tapel ===  tapelSelected)?.data
        // if(foundData) return foundData.filter(s=>koleksiIdSiswa.includes(s.tokensiswa) && s.semester === semesterSelected )
        // return []
        
        return instansiasi
    }, [value?.extra?.riwayatTapelSelected, dataInduk, dataSiswa])

    

    if(dataInduk.length === 0 || !typeData){
        return (
            <div className="p-1 min-h-[40dvh]  flex justify-center items-center border-black">
                    Silakan pilih riwayat tahun pelajaran dan semesternya
            </div>
        )
    }
    if(['keadaan_data', 'rekap_nilai'].includes(value?.extra?.typeDataRiwayat?.value ?? '')){
        return (
            
                <div className="p-1 min-h-dvh">
                       <h3 contentEditable={true} spellCheck={false} suppressContentEditableWarning className="text-2xl font-extrabold uppercase text-center">{value?.extra?.typeDataRiwayat?.label} Kelas {rombel}</h3>
                       <h4 contentEditable={true} spellCheck={false} suppressContentEditableWarning className="text-xl text-center font-extrabold uppercase">Pada Masa Kelas {value?.extra?.riwayatTapelSelected?.jenjang} Semester {value?.extra?.riwayatTapelSelected?.semester} Tahun Pelajaran {getStringTapelByShortTapel(value?.extra?.riwayatTapelSelected?.tapel)} </h4>
                        
                        <SwtichKomponenRiwayatRekapInduk typeData={value?.extra?.typeDataRiwayat} instansiasi={dataIndukSelected} riwayatTapelSelected={value?.extra?.riwayatTapelSelected}/>
                </div>
        )

    }

    return (
        <div className="min-h-[40dvh] flex items-center justify-center text-3xl font-bold">
            {
                value?.extra?.typeDataRiwayat?.label
            } on Proses
        </div>
    )
}