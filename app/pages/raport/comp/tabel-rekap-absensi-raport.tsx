import type { ChangeEvent } from "react";
import type { Updater } from "use-immer";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { PengolahanRekapAbsensiRaport } from "~/domain/raport/types/rekap-absen-raport/pengolahan-rekap-raport";
import type { RekapAbsensiBukuIndukType } from "~/types/buku-induk/buku-induk-sheet-type";

type Props = {
    data: PengolahanRekapAbsensiRaport[],
    updateData:Updater<PengolahanRekapAbsensiRaport[]>
}
export default function TableRekapAbsensiRaprot({data, updateData}:Props){
    const handleChangeAbsensi = (e:ChangeEvent<HTMLInputElement>, keyAbsen: keyof RekapAbsensiBukuIndukType, idsiswa:number)=>{
        const {value} = e.currentTarget;
        let nilai:number|null = typeof value==='string' && value !==''? Number(value): null;
        updateData(draft=>{
            const foundSiswa = draft.find(s=>s.idsiswa === idsiswa);
            if(foundSiswa){
                foundSiswa.dataAbsensi[keyAbsen] = nilai;
            }
        })
        


    }
    return (
        <TableWithScrolling className="text-[12px] md:w-10/12 mx-auto">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={2}>No</ThEdura>
                    <ThEdura rowSpan={2}>Token</ThEdura>
                    <ThEdura rowSpan={2} className="w-full">Nama Murid</ThEdura>
                    <ThEdura colSpan={3}>Ketidakhadiran (Absensi)</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    <ThEdura>Sakit</ThEdura>
                    <ThEdura>Ijin</ThEdura>
                    <ThEdura>Alpa</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.map((item, iItem)=>
                        <TRowEdura key={item.idsiswa+'_'+iItem}>
                            <TdEdura className="text-center">{iItem+1}</TdEdura>
                            <TdEdura className="text-center">{item.idsiswa}</TdEdura>
                            <TdEdura>{item.namasiswa}</TdEdura>
                            <TdEdura className="text-center p-0">
                                <span className="sr-only">{item.dataAbsensi.Sakit}</span>
                                <input 
                                    type="number" 
                                    value={item.dataAbsensi.Sakit||''}
                                    onChange={(e)=>handleChangeAbsensi(e, 'Sakit', item.idsiswa)}
                                    className="w-full text-center m-0 p-1 bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"
                                    />
                            </TdEdura>
                            <TdEdura className="text-center p-0">
                                <span className="sr-only">{item.dataAbsensi.Ijin}</span>
                                <input 
                                    type="number" 
                                    value={item.dataAbsensi.Ijin||''}
                                    onChange={(e)=>handleChangeAbsensi(e, 'Ijin', item.idsiswa)}
                                    className="w-full text-center m-0 p-1 bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"
                                    />
                            </TdEdura>
                            <TdEdura className="text-center p-0">
                                <span className="sr-only">{item.dataAbsensi.Alpa}</span>
                                <input 
                                    type="number" 
                                    value={item.dataAbsensi.Alpa||''}
                                    onChange={(e)=>handleChangeAbsensi(e, 'Alpa', item.idsiswa)}
                                    className="w-full text-center m-0 p-1 bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"
                                    />
                            </TdEdura>
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}