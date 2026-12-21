import {useMemo} from 'react';
import { ThEdura, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import type { HalamanIsiRaportType } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType"
import type { SettingRaportAppType } from "~/types/raport/setting-raport-type"
import RowIdentitasUtama from "./rows/identitas-utama"
import RaportToIndukKurmerBuilder from "~/domain/raport/raport-to-induk/build-raport-to-induk"
import type { SiswaType } from "~/types/siswa"
import type { BukuIndukSheetType } from "~/types/buku-induk/buku-induk-sheet-type"
import { currentTapel } from '~/lib/current-tapel';
import type { BukuIndukSliceType } from '~/context-reduct/global-state/buku-induk/buku-induk-slilce';
import { getNumberFromString } from '~/lib/get-number';

type Props = {
    dataSiswa: SiswaType[]
    dataRaport:HalamanIsiRaportType[],
    settingRaport?: SettingRaportAppType
    rombel:string,
    bukuInduk?: BukuIndukSheetType[],
    semester: number
}
export default function aRaportToBukuIndukPage({dataSiswa, bukuInduk,  dataRaport, settingRaport, semester,  rombel}:Props){
    const tapel = currentTapel({variant:'full'});
    const jenjang = getNumberFromString(rombel);
    const instansiasi = useMemo(()=>{
        
        return new RaportToIndukKurmerBuilder(bukuInduk ?? [],dataRaport,rombel, semester,settingRaport).build()
    }, [bukuInduk,  dataRaport, settingRaport, semester,  rombel]);
    
    return (
        <div className="p-1">
            <h3 className="text-2xl font-extrabold mb-7 uppercase text-center">Simpan Data Raport ke Buku Induk</h3>
            <TableWithScrolling>
                <thead>
                    <TRowEdura>
                        <ThEdura>No</ThEdura>
                        <ThEdura className="capitalize ">Data</ThEdura>
                        
                        <ThEdura colSpan={2} >Keterangan</ThEdura>
                    </TRowEdura>
                </thead>
                <tbody>
                    <RowIdentitasUtama data={instansiasi.dataUtama} tapel={tapel} titimangsa={instansiasi.titimangsaDate}/>
                </tbody>
            </TableWithScrolling>
            
        </div>
    )
}