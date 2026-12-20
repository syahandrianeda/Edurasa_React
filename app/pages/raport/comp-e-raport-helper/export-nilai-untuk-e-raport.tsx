import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { DataKompetensiERaport, KoleksiNilaiERaportDanKompetensinya } from "~/domain/e-raport/koleksi-tp-e-raport";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";

type Props = {
    dataNilai: KoleksiNilaiERaportDanKompetensinya[],
    mapelSelected:jp_mapelApp | null,
    header:DataKompetensiERaport[]
}
export default function ExportNilaiUntukERaport({dataNilai, mapelSelected, header}:Props){
    return (
        <TableWithScrolling>
            <thead>
                <TRowEdura>
                    <ThEdura>No.</ThEdura>
                    <ThEdura className="w-26">NISN</ThEdura>
                    <ThEdura>Nama Siswa</ThEdura>
                    <ThEdura>Nilai</ThEdura>
                    {
                        header.length === 0 && <ThEdura>Deskripsi Belum Ditentukan</ThEdura>
                    }
                    {
                        header.map((keyHead, iKey)=>
                            <ThEdura key={keyHead.id+'_'+iKey}>[{keyHead.type}] {keyHead.id}</ThEdura>
                        )
                    }

                </TRowEdura>
            </thead>
            <tbody>
                {
                    dataNilai?.length === 0 && (
                        <TRowEdura>
                            <TdEdura colSpan={5} className="text-ceenter">Data Tidak tersedia, silakan pilih mata pelajaran lainnya</TdEdura>
                        </TRowEdura>
                    )
                }
                {
                    dataNilai?.map((siswaNilai, iSiswa)=>
                        <TRowEdura key={iSiswa+''+siswaNilai.id}>
                            <TdEdura className="text-center">{iSiswa+1}</TdEdura>
                            <TdEdura className="text-cetner">{siswaNilai.nisn}</TdEdura>
                            <TdEdura>{siswaNilai.nama_siswa}</TdEdura>
                            {
                                siswaNilai.dataNilai.map((nilai, iNilai)=>
                                    nilai.kodeMapel === mapelSelected?.kode && (
                                        <TdEdura key={nilai.kodeMapel+""+iNilai} className="text-center">{nilai.nilai}</TdEdura>
                                    )
                                )
                            }
                            {
                                siswaNilai.dataNilai.length === 0 && <TdEdura/>

                            }
                            {
                                siswaNilai.dataNilai.map((komp, iKomp)=>
                                    komp.kodeMapel === mapelSelected?.kode &&  komp.dataKompetensiMaxMinERaport.length === 0 ? (<TdEdura key={iKomp}/>)
                                    : ( 
                                        komp.kodeMapel === mapelSelected?.kode &&  komp.dataKompetensiMaxMinERaport.map((item, iItem)=>
                                            <TdEdura key={item.id+''+iKomp+''+komp.kodeMapel} className="text-center">
                                                {item.isMax && 'T'} {item.isMin && 'R'}
                                            </TdEdura>
                                        )

                                    )
                                )
                            }
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}