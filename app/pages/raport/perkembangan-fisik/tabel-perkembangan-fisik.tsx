import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { PengolahanPerkembanganFisik } from "~/domain/raport/types/perkembangan-fisik/pengolahan-perkembangan-fisik";
import type {Updater} from 'use-immer';
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";
import type { BeratBadanIndukType, TinggiBadangIndukType } from "~/types/buku-induk/buku-induk-sheet-type";

type Props = {
    data: PengolahanPerkembanganFisik[],
    updateData: Updater<PengolahanPerkembanganFisik[]>
}
export default function TablePerkembanganFisik({data, updateData}:Props){
    const semester = currentTapelProperties({variant:'getSemester'}) as number;
    
    const handlerInputBb = (idSiswa:number, value:number|string, semester:number)=>{
        if(typeof value === 'string' && value !== "") value = Number(value);
        const key = `BERATBADAN_SEMESTER_${semester}` as keyof BeratBadanIndukType;
        updateData(draft=>{
            const siswa = draft.find(s=>s.idsiswa === idSiswa);
            if(siswa){
                siswa.dataBeratBadan = {...siswa.dataBeratBadan, [key]: value}
            }
        })

    }
    
    const handlerInputTB = (idSiswa:number, value:number|string, semester:number)=>{
        if(typeof value === 'string' && value !== "") value = Number(value);
        const key = `TINGGIBADAN_SEMESTER_${semester}` as keyof TinggiBadangIndukType;
        updateData(draft=>{
            const siswa = draft.find(s=>s.idsiswa === idSiswa);
            if(siswa){
                siswa.dataTinggiBadan = {...siswa.dataTinggiBadan, [key]: value}
            }
        })
    }
    return (
        <TableWithScrolling className="text-[10px] md:w-10/12 mx-auto">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={2}>No</ThEdura>
                    <ThEdura rowSpan={2}>Token</ThEdura>
                    <ThEdura rowSpan={2}>Nama Siswa</ThEdura>
                    <ThEdura colSpan={2}>Semester 1</ThEdura>
                    <ThEdura colSpan={2}>Semester 2</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    <ThEdura>Tinggi Badan (Cm)</ThEdura>
                    <ThEdura>Berat Badan (Kg)</ThEdura>
                    <ThEdura>Tinggi Badan (Cm)</ThEdura>
                    <ThEdura>Berat Badan (Kg)</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.length === 0 && (
                        <TRowEdura>
                            <TdEdura colSpan={6} className="text-center"> Tidak ada data</TdEdura>
                        </TRowEdura>
                    )
                }
                {
                    data.map((siswa, iSiswa)=>
                        <TRowEdura key={siswa.idsiswa+"_"+iSiswa}>
                            <TdEdura className="text-center">{iSiswa+1}</TdEdura>
                            <TdEdura>{siswa.idsiswa}</TdEdura>
                            <TdEdura>{siswa.namasiswa}</TdEdura>
                            <TdEdura className="p-0 text-center">
                                <span className="sr-only m-auto">{siswa.dataTinggiBadan.TINGGIBADAN_SEMESTER_1}</span>
                                <input type="number" 
                                        value={siswa.dataTinggiBadan.TINGGIBADAN_SEMESTER_1 ||''} 
                                        onChange={(e)=>handlerInputTB(siswa.idsiswa, e.currentTarget.value, 1)}
                                        className="w-full h-full p-1 m-0  text-center bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"/>
                            </TdEdura>
                            <TdEdura className="p-0 text-center">
                                <span className="sr-only m-0">{siswa.dataBeratBadan.BERATBADAN_SEMESTER_1}</span>
                                <input type="number" 
                                    value={siswa.dataBeratBadan.BERATBADAN_SEMESTER_1 || ''}  
                                    onChange={(e)=>handlerInputBb(siswa.idsiswa, e.currentTarget.value, 1)}
                                    className="w-full h-full p-1 m-0 text-center bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"/>
                            </TdEdura>
                            {
                                semester === 1 ? (
                                    <>
                                    <TdEdura className="bg-slate-300"/>
                                    <TdEdura className="bg-slate-300"/>
                                    </>
                                ):(
                                    <>
                                        <TdEdura className="p-0 text-center">
                                            <span className="sr-only m-auto">{siswa.dataTinggiBadan.TINGGIBADAN_SEMESTER_2}</span>
                                            <input 
                                                type="number" 
                                                value={siswa.dataTinggiBadan.TINGGIBADAN_SEMESTER_2 ||''} 
                                                onChange={(e)=>handlerInputTB(siswa.idsiswa, e.currentTarget.value, 2)}
                                                
                                                className="w-full h-full p-1 m-0 text-center bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"/>
                                        </TdEdura>
                                        <TdEdura className="p-0 text-center">
                                            <span className="sr-only m-0">{siswa.dataBeratBadan.BERATBADAN_SEMESTER_2}</span>
                                            <input 
                                                type="number" 
                                                value={siswa.dataBeratBadan.BERATBADAN_SEMESTER_2 || ''}  
                                                onChange={(e)=>handlerInputBb(siswa.idsiswa, e.currentTarget.value, 2)}
                                                
                                                className="w-full h-full p-1 m-0 text-center bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"/>
                                        </TdEdura>
                                    </>
                                )
                            }
                        </TRowEdura>
                    )
                }
            </tbody>

        </TableWithScrolling>
    )
}