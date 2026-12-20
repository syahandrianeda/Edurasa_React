import type { EkskrakurikurikulerDataType, EkskulAppType, NilaiEkskulSiswa } from "~/domain/ekstrakurikuler/ekstrakurikuler-type"
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";

type NilaiEkskulProperty = "ekskul_nilai" | "ekskul_deskripsi";

type Props = {
    data: EkskrakurikurikulerDataType[],
    ekskul_name:EkskulAppType['nama']
}
export default function TableEkskulERaport({data, ekskul_name}:Props){
    
    const dataEkskulTerpilih = data.filter(siswa =>
        siswa.nilaiEkskul.some(nilaiEkskul => nilaiEkskul.ekskul_name === ekskul_name)
    )

    
    
    return (
        <TableWithScrolling className="md:w-10/12 mx-auto text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura>No.</ThEdura>
                    <ThEdura>NISN</ThEdura>
                    <ThEdura>Nama Anggota Ekstrakurikuler</ThEdura>
                    <ThEdura>Deskripsi
                    </ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    dataEkskulTerpilih.length === 0 ? (
                        <TRowEdura>
                            <TdEdura colSpan={4} className="text-center">Tidak ada anggota untuk eksetrakurikuler {ekskul_name}</TdEdura>
                        </TRowEdura>
                    ):(
                        dataEkskulTerpilih.map((ekskul, iEkskul)=>
                            <TRowEdura key={ekskul.idsiswa}>
                                <TdEdura className="text-center">{iEkskul+1}.</TdEdura>
                                <TdEdura>{ekskul.nisn}</TdEdura>
                                <TdEdura>{ekskul.namasiswa}</TdEdura>
                                <TdEdura className="p-0 w-2/3">
                                    {
                                         ekskul.nilaiEkskul.map((currentNilaiMapel:NilaiEkskulSiswa, iCurrentNilaiMapel:number)=>
                                            ekskul_name && currentNilaiMapel.ekskul_name === ekskul_name && (
                                                currentNilaiMapel.ekskul_deskripsi ?? ''
                                            )
                                        )
                                    }</TdEdura>
                            </TRowEdura>
                        )
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}