import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { DataPerbandinganRiwayatTapelType } from "~/domain/raport/riwayat-raport/build-perbandingan-data-riwayat-tapel";
import { formatTanggalIndonesia } from "~/lib/date-helper";
import type { RiwayatJenjangPerSemester } from "~/lib/get-riwayat-semester";
import getStringTapelByShortTapel from "~/lib/get-string-tapel-by-tapel-short";
import type { SiswaType } from "~/types/siswa";
import BadgeKurikulum from "./badge-kurikulum";

type Props = {
    dataPerbadingan: DataPerbandinganRiwayatTapelType[],
    riwayatTapelSelected?:RiwayatJenjangPerSemester
}
export default function PerbadinganKeadaanDataAntarTapelSemester({dataPerbadingan, riwayatTapelSelected}:Props){
    return (
        <TableWithScrolling className="text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={3} className="capitalize">No.</ThEdura>
                    <ThEdura rowSpan={3} className="capitalize">NIS</ThEdura>
                    <ThEdura rowSpan={3} className="capitalize">NISN</ThEdura>
                    <ThEdura rowSpan={3} className="capitalize">Nama Murid</ThEdura>
                    <ThEdura  colSpan={6} className="text-center">Keadaan Data</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    <ThEdura colSpan={3}>Saat Ini (Tapel 2026/2027 semester 1)</ThEdura>
                    <ThEdura colSpan={3}>Pada (Tapel {getStringTapelByShortTapel(riwayatTapelSelected?.tapel)}  semester {riwayatTapelSelected?.semester})</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    <ThEdura className="capitalize">Rombel</ThEdura>
                    <ThEdura className="capitalize">Kurikulum</ThEdura>
                    <ThEdura className="capitalize">Keterangan</ThEdura>
                    <ThEdura className="capitalize">Rombel</ThEdura>
                    <ThEdura className="capitalize">Kurikulum</ThEdura>
                    <ThEdura className="capitalize">Keterangan</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    dataPerbadingan?.length === 0 && (
                        <TRowEdura>
                            <TdEdura colSpan={9} className="text-center"> Tidak ada data</TdEdura>
                        </TRowEdura>
                    )
                }

                {
                    dataPerbadingan.map((siswa, iSiswa)=>
                        <TRowEdura key={siswa.id+'_'+iSiswa}>
                            <TdEdura className="text-center">{iSiswa+1}</TdEdura>
                            <TdEdura className="text-center">{siswa.nis}</TdEdura>
                            <TdEdura className="text-center">{siswa.nisn}</TdEdura>
                            <TdEdura>{siswa.pd_nama}</TdEdura>
                            <TdEdura className="text-center">{siswa.nama_rombel}</TdEdura>
                            <TdEdura>Kurmer</TdEdura>
                            <TdEdura className="text-wrap">
                                {
                                    siswa.keterangan.map((string, i)=>
                                        <p className="text-wrap" key={i}>{string}</p>
                                    )
                                }
                            </TdEdura>
                            <TdEdura className="text-center">{siswa.dataRiwayat.rombel}</TdEdura>
                            <TdEdura className="text-center capitalize"><BadgeKurikulum data={siswa.dataRiwayat.kurikulum}/></TdEdura>
                            <TdEdura className="text-wrap">
                                {siswa.dataRiwayat.info?.isPindahan ? 'Siswa baru di semester ini, mulai masuk tanggal ':''}
                                {siswa.dataRiwayat.info?.isPindahan ? formatTanggalIndonesia(siswa.dataRiwayat.info?.masuk_tanggal):''}

                            </TdEdura>
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}