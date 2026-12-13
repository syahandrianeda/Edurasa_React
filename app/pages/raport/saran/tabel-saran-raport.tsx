import type { PengolahanSaranRaportType } from "~/domain/raport/types/PengolahanSaranRaport"
import type {Updater} from 'use-immer';
import {useCallback, useState, type ChangeEvent} from 'react';
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
type Props = {
    data:PengolahanSaranRaportType[],
    setData:Updater<PengolahanSaranRaportType[]>
}
export default function TabelSaranRaport ({data, setData}:Props){
    const [inputColumn, setInputColumn] = useState<string>('');
    const handleInputColumn = useCallback((e:ChangeEvent<HTMLTextAreaElement>) =>{
        const {value} = e.currentTarget
        setData(draft=>{
            draft.forEach(siswa=>{
                siswa.SARAN = value;
            })
        });
        setInputColumn(value);
    },[setData]);

    
    const handleInputRow= useCallback((value:string, idsiswa:number)=>{
        setData(draft=>{
            const foundSiswa = draft.find(s=>s.idsiswa === idsiswa);
            if(foundSiswa){
                foundSiswa.SARAN = value;
            }
        })
    }, [setData]);

    return (
        <TableWithScrolling className="text-[10px] md:w-10/12 mx-auto">
                    <thead>
                        <TRowEdura>
                            <ThEdura>No.</ThEdura>
                            <ThEdura>Nama Murid</ThEdura>
                            <ThEdura className="w-full p-0">
                                <div className="w-full flex flex-col gap-1">
                                    <p className="text-center pt-1">Catatan</p>
                                    <textarea 
                                        placeholder="Ketik disini untuk mengisi seluruh kolom saran"
                                        cols={4}
                                        value={inputColumn}
                                        onChange={handleInputColumn}
                                        className="w-full outline-none ring-0 border-t border-t-black p-2"
                                        />
                                </div>
                            </ThEdura>
                        </TRowEdura>
                    </thead>
                    <tbody>
                        {
                            data.map((siswa, iSiswa)=>
                                <TRowEdura key={siswa.idsiswa+'_'+iSiswa}>
                                    <TdEdura className="text-center">{iSiswa+1}</TdEdura>
                                    <TdEdura>{siswa.namasiswa}</TdEdura>
                                    <TdEdura className="p-0">
                                        <textarea 
                                            value={siswa.SARAN ?? ''}
                                            cols={4}
                                            className="w-full outline-none ring-0 p-1"
                                            onChange={(e)=>handleInputRow(e.currentTarget.value, siswa.idsiswa)}
                                            />
                                    </TdEdura>
                                </TRowEdura>
                            )
                        }
                    </tbody>
                </TableWithScrolling>
    )
}