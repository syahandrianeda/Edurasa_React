import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { SiswaAktifWithMutasiState } from "~/domain/raport/raport-to-induk/build-raport-to-induk";
import { formatTanggalIndonesia } from "~/lib/date-helper";
import { cn } from "~/lib/utils";
import { getGenderLabel } from "~/types/enums/gender";

export default function DataSiswaCurrentInduk({data}:{data:SiswaAktifWithMutasiState[]}){
    return (
        <TableWithScrolling className="text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura>No</ThEdura>
                    <ThEdura>NIS</ThEdura>
                    <ThEdura>NISN</ThEdura>
                    <ThEdura className="capitalize">Nama Murid</ThEdura>
                    <ThEdura className="text-wrap capitalize">Tempat, tanggal lahir</ThEdura>
                    <ThEdura className="capitalize">Agama</ThEdura>
                    <ThEdura className="capitalize">Gender</ThEdura>
                    <ThEdura className="text-wrap capitalize">Tanggal Masuk</ThEdura>
                    <ThEdura className="text-wrap capitalize">Kelas Awal</ThEdura>
                    <ThEdura className="capitalize">Keterangan</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.map((siswa, iSiswa)=>
                        <TRowEdura key={siswa.id+''+iSiswa} className={cn("odd:bg-transparent even:bg-transparent", siswa.isSiswaPindahan? "odd:bg-sky-100 even:bg-sky-100":'')}>
                            <TdEdura>{iSiswa+1}</TdEdura>
                            <TdEdura className="text-center">{siswa.nis}</TdEdura>
                            <TdEdura className="text-center">{siswa.nisn}</TdEdura>
                            <TdEdura className="text-start">{siswa.pd_nama}</TdEdura>
                            <TdEdura className="text-wrap capitalize">{siswa.pd_tl?.toLowerCase()}, {formatTanggalIndonesia(siswa.pd_tanggallahir)}</TdEdura>
                            <TdEdura className="capitalize">{siswa.pd_agama?.toLowerCase()}</TdEdura>
                            <TdEdura className="capitalize">{getGenderLabel(siswa.pd_jk)}</TdEdura>
                            <TdEdura className="text-end">{formatTanggalIndonesia(siswa.masuk_tgl)}</TdEdura>
                            <TdEdura className="text-center">{siswa.awal_kelas}</TdEdura>
                            <TdEdura className="text-wrap">{
                                siswa.isSiswaPindahan && <p>Pindahan dari {siswa.dapo_sekolahasal}</p>
                            }</TdEdura>
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}