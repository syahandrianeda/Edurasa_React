import type { TypeRiwayatDataBukuInduk } from "~/controllers/raport/toolbar/riwayat-raport/TypeRiwayatDataBukuInduk"
import type { RiwayatJenjangPerSemester } from "~/lib/get-riwayat-semester";
import type { SiswaType } from "~/types/siswa";
import PerbadinganKeadaanDataAntarTapelSemester from "./perbandingan-keadaan-data";
import type { DataPerbandinganRiwayatTapelType } from "~/domain/raport/riwayat-raport/build-perbandingan-data-riwayat-tapel";
import KeadaanDataSiswaDapodik from "./keadaan-data-komponen";
import RiwayatRekapNilaiRaport from "./riwayat-rekap-nilai-raport";
import type PerbandinganDataRiwayatBuilder from "~/domain/raport/riwayat-raport/build-perbandingan-data-riwayat-tapel";

type Props = {
    instansiasi: PerbandinganDataRiwayatBuilder//DataPerbandinganRiwayatTapelType[],
    typeData?:TypeRiwayatDataBukuInduk,
    riwayatTapelSelected?:RiwayatJenjangPerSemester
    
}
export default function SwtichKomponenRiwayatRekapInduk({typeData, instansiasi, riwayatTapelSelected}:Props){
    const dataPerbandingan = instansiasi.getDataperbandingan();
    const kompetensi = instansiasi.dataKompetensiRaport();
    
    switch(typeData?.value){
        case 'keadaan_data':
            return <KeadaanDataSiswaDapodik dataPerbadingan={dataPerbandingan} riwayatTapelSelected={riwayatTapelSelected}/>
        
         case 'rekap_nilai':
            return <RiwayatRekapNilaiRaport dataPerbadingan={dataPerbandingan} riwayatTapelSelected={riwayatTapelSelected}/>
        
        default:
            return typeData?.label ?? null;
    }

}