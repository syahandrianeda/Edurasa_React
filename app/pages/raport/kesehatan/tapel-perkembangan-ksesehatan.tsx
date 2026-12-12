import { useCallback, useState } from "react";
import type { Updater } from "use-immer";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type{ KesehatanRaportInterface } from "~/domain/raport/types/KesehatanRaportInterface";
import DtoNilaiRiwayatKesehatan from "~/dtos/dto-nilai-riwayat-kesehatan";
import { ShowToasterError } from "~/lib/toaster";
import type { NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";

type Props = {
    data:Pick<NilaiRaportAppType, "idbaris"|"idsiswa"|"namasiswa"|"dataKesehatan">[],
    setData:Updater<Pick<NilaiRaportAppType, "idbaris"|"idsiswa"|"namasiswa"|"dataKesehatan">[]>,
    isSubmitting: boolean
}

export default function TablePerkebanganKesehatan({data, setData, isSubmitting}:Props){
    const [inputValue, setInputValue] = useState<KesehatanRaportInterface>({
        pendengaran:'',
        penglihatan:'',
        gigi:'',
        lainnya:''
    });
    const handlerInputAllColumns = useCallback((keyProperty:keyof KesehatanRaportInterface, value:string)=>{
        setInputValue(draft=>({...draft, [keyProperty]:value}))
        setData(draft=>{
            draft.forEach(siswa=>{
                siswa.dataKesehatan = {
                    pendengaran:'',
                    penglihatan:'',
                    gigi:'',
                    lainnya:'',
                    ...siswa.dataKesehatan,
                    [keyProperty]:value
                }
            })
        })
    }, [setData])

    const handlerInputRow = useCallback((idsiswa:number, keyProperty:keyof KesehatanRaportInterface, value:string)=>{
        setData(draft=>{
            const foundSiswa = draft.find(s=>s.idsiswa === idsiswa);
            if(foundSiswa){
                foundSiswa.dataKesehatan = {
                    pendengaran:'',
                    penglihatan:'',
                    gigi:'',
                    lainnya:'',
                    ...foundSiswa.dataKesehatan,
                    [keyProperty]:value
                }
            }
        })
    }, [setData]);

    
 
    return (
        <TableWithScrolling className="text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={2}>No.</ThEdura>
                    <ThEdura rowSpan={2}>Nama</ThEdura>
                    <ThEdura colSpan={4}>Data Kesehatan</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    <ThEdura className="w-1/4">
                        <div className="flex flex-col w-full">
                            <label htmlFor="textarea_all_pendengaran">Pendengaran</label>
                            <input type="text" 
                                disabled={isSubmitting} 
                                id="textarea_all_pendengaran" 
                                value={inputValue.pendengaran ?? ''}
                                onChange={(e)=>handlerInputAllColumns('pendengaran', e.currentTarget.value) }
                                className="w-full bg-transparent text-center outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none" 
                                placeholder="Ketik di sini"/>
                        </div>
                    </ThEdura>
                    <ThEdura className="w-1/4">
                        <div className="flex flex-col w-full">
                            <label htmlFor="textarea_all_penglihatan">Penglihatan</label>
                            <input type="text" 
                                disabled={isSubmitting} 
                                id="textarea_all_penglihatan"
                                value={inputValue.penglihatan ?? ''}
                                onChange={(e)=>handlerInputAllColumns('penglihatan', e.currentTarget.value) }
                                className="w-full bg-transparent text-center outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none" 
                                placeholder="Ketik di sini"/>
                        </div>
                    </ThEdura>
                    <ThEdura className="w-1/4">
                        <div className="flex flex-col w-full">
                            <label htmlFor="textarea_all_gigi">Gigi</label>
                            <input type="text" 
                                disabled={isSubmitting} 
                                id="textarea_all_gigi"
                                value={inputValue.gigi ?? ''}
                                onChange={(e)=>handlerInputAllColumns('gigi', e.currentTarget.value) }
                                className="w-full bg-transparent text-center outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none" 
                                placeholder="Ketik di sini"/>
                        </div>
                    </ThEdura>
                    <ThEdura className="w-1/4">
                        <div className="flex flex-col w-full">
                            <label htmlFor="textarea_all_lainnya">Kesehatan Lainnya</label>
                            <input type="text" 
                                disabled={isSubmitting} 
                                id="textarea_all_lainnya" 
                                value={inputValue.lainnya ?? ''}
                                onChange={(e)=>handlerInputAllColumns('lainnya', e.currentTarget.value) }
                                className="w-full bg-transparent text-center outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none" 
                                placeholder="Ketik di sini"/>
                        </div>
                    </ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.length === 0 ? (
                        <TRowEdura>
                            <TdEdura colSpan={6} className="text-center">Tidak ada data</TdEdura>
                        </TRowEdura>
                    ):(
                        data.map((kesehatan, iKesehatan)=>
                            <TRowEdura key={kesehatan.idsiswa+''+iKesehatan}>
                                <TdEdura className="text-center">{iKesehatan+1}.</TdEdura>
                                <TdEdura>{kesehatan.namasiswa}</TdEdura>
                                <TdEdura>
                                    <input type="text" 
                                        disabled={isSubmitting} 
                                        value={ kesehatan.dataKesehatan?.pendengaran ?? ''}
                                        onChange={(e)=>handlerInputRow(kesehatan.idsiswa,'pendengaran', e.currentTarget.value) }
                                        className="w-full bg-transparent text-center outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none" 
                                        placeholder=""/>
                                </TdEdura>
                                <TdEdura>
                                    <input type="text" 
                                        disabled={isSubmitting} 
                                        value={ kesehatan.dataKesehatan?.penglihatan ?? ''}
                                        onChange={(e)=>handlerInputRow(kesehatan.idsiswa,'penglihatan', e.currentTarget.value) }
                                        className="w-full bg-transparent text-center outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none" 
                                        placeholder=""/></TdEdura>
                                <TdEdura>
                                    <input type="text" 
                                        disabled={isSubmitting} 
                                        value={ kesehatan.dataKesehatan?.gigi ?? ''}
                                        onChange={(e)=>handlerInputRow(kesehatan.idsiswa,'gigi', e.currentTarget.value) }
                                        className="w-full bg-transparent text-center outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none" 
                                        placeholder=""/></TdEdura>
                                <TdEdura>
                                    <input type="text" 
                                        disabled={isSubmitting} 
                                        value={ kesehatan.dataKesehatan?.lainnya ?? ''}
                                        onChange={(e)=>handlerInputRow(kesehatan.idsiswa,'lainnya', e.currentTarget.value) }
                                        className="w-full bg-transparent text-center outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none" 
                                        placeholder=""/></TdEdura>
                            </TRowEdura>
                        )
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}