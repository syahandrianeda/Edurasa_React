import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import { formatTanggalIndonesia } from "~/lib/date-helper";
import type { SiswaType } from "~/types/siswa";

export default function DataSiswaMutasiCurrentTapel({data}:{data:SiswaType[]}){
    return (
        <TableWithScrolling className="text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura>No</ThEdura>
                    <ThEdura>Status</ThEdura>
                    <ThEdura>NIS</ThEdura>
                    <ThEdura>NISN</ThEdura>
                    <ThEdura className="capitalize">Nama Murid</ThEdura>
                    <ThEdura className="text-wrap capitalize">Tempat, tanggal lahir</ThEdura>
                    <ThEdura className="capitalize">Agama</ThEdura>
                    <ThEdura className="text-wrap capitalize">Tanggal Masuk</ThEdura>
                    <ThEdura className="text-wrap capitalize">Tanggal Keluar</ThEdura>
                    <ThEdura className="text-wrap capitalize">Kelas terakhir dan tujuan sekolah</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data?.length === 0 && (
                        <TRowEdura>
                            <TdEdura colSpan={10} className="text-center">Tidak ada siswa mutasi di kelas ini</TdEdura>
                        </TRowEdura>
                    )
                }
                {
                    data?.map((siswa, iSiswa)=>
                        <TRowEdura key={siswa.id+''+iSiswa} className="odd:bg-transparent even:bg-transparent">
                            <TdEdura>{iSiswa+1}</TdEdura>
                            <TdEdura className="text-center capitalize">{siswa.aktif}</TdEdura>
                            <TdEdura className="text-center">{siswa.nis}</TdEdura>
                            <TdEdura className="text-center">{siswa.nisn}</TdEdura>
                            <TdEdura className="text-start">{siswa.pd_nama}</TdEdura>
                            <TdEdura className="text-wrap capitalize">{siswa.pd_tl?.toLowerCase()}, {formatTanggalIndonesia(siswa.pd_tanggallahir)}</TdEdura>
                            <TdEdura className="capitalize">{siswa.pd_agama?.toLowerCase()}</TdEdura>
                            <TdEdura className="text-end">{formatTanggalIndonesia(siswa.masuk_tgl)}</TdEdura>
                            <TdEdura className="text-end">{formatTanggalIndonesia(siswa.keluar_tgl)}</TdEdura>
                            <TdEdura className="text-wrap">{siswa.alasan_keluar} {siswa.pindah_ke}</TdEdura>
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}