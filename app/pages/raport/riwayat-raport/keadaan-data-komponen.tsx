import type { RiwayatJenjangPerSemester } from "~/lib/get-riwayat-semester"
import PerbadinganKeadaanDataAntarTapelSemester from "./perbandingan-keadaan-data"
import type { DataPerbandinganRiwayatTapelType } from "~/domain/raport/riwayat-raport/build-perbandingan-data-riwayat-tapel"

type Props = {
    dataPerbadingan: DataPerbandinganRiwayatTapelType[],
    riwayatTapelSelected?:RiwayatJenjangPerSemester
}
export default function KeadaanDataSiswaDapodik({dataPerbadingan, riwayatTapelSelected}:Props){
    
    return (
        <div className="mt-7">
            <PerbadinganKeadaanDataAntarTapelSemester dataPerbadingan={dataPerbadingan} riwayatTapelSelected={riwayatTapelSelected}/>
        </div>
    )
}