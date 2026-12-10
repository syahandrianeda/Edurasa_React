import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components"
import TableWithScrolling from "~/components/tabels/table-with-scrolling"
import type { DataSettingOlahDeskripsiType } from "~/domain/raport/types/olah-deskripsi/setting-olah-deskripsi"
import { VisualisasiPengolahanTeksDeskripsi } from "./visualisasi-pengolahan-teks-deskripsi"
import type { Updater } from "node_modules/use-immer/dist/index.mjs"
import type { SettingPredikatType } from "~/types/raport/predikat-raport-type"
import type { ChangeEvent } from "node_modules/@types/react"
import type { OptionRespource } from "~/domain/raport/types/olah-deskripsi/provider-kompetensi-deskripsi"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select"
import { cn } from "~/lib/utils"

type Props = {
    data:DataSettingOlahDeskripsiType[],
    setData : Updater<DataSettingOlahDeskripsiType[]>,
    optionPredikat :  SettingPredikatType[],
    optionDeskripsi:OptionRespource[],   
}
export default function TableOlahDeskripsi({data, setData,optionPredikat, optionDeskripsi}:Props){

    const handleChangePredikat = (e: ChangeEvent<HTMLSelectElement>, siswaId: number) => {
        const field = e.currentTarget.name;
        if (field !== "predikat_max" && field !== "predikat_min") return;
        const value = e.currentTarget.value;

        setData(draft => {
            const row = draft.find(item => item.siswa.data.id === siswaId);
            if (!row) return;

            if (field === "predikat_max") {
                row.data.predikat_max = value;
            } else {
                row.data.predikat_min = value;
            }

            row.data.deskripsi = row.getDescriptionRaport(
                row.data.predikat_max,
                row.data.description_max ?? "",
                row.data.predikat_min,
                row.data.description_min ?? ""
            );
        });
    };
    
    const handleChangeDeskripsi = (siswaId: number, side: "max" | "min", id: string) => {
        const selectedOption = optionDeskripsi.find(option => String(option.id) === id);
        if (!selectedOption) return;

        setData(draft => {
            const row = draft.find(item => item.siswa.data.id === siswaId);
            if (!row) return;

            if (side === "max") {
                row.data.id_max = selectedOption.id;
                row.data.description_max = selectedOption.description;
            } else {
                row.data.id_min = selectedOption.id;
                row.data.description_min = selectedOption.description;
            }

            row.data.kompetensi_type = selectedOption.kompetensi_type;
            row.data.kompetensi_selected = selectedOption.kompetensi_type;
            row.data.deskripsi = row.getDescriptionRaport(
                row.data.predikat_max,
                row.data.description_max ?? "",
                row.data.predikat_min,
                row.data.description_min ?? ""
            );
            row.deskripsiExist = true;
        });
    };
    return (
        <TableWithScrolling className="text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={2}>No.</ThEdura>
                    <ThEdura rowSpan={2}>Nama Murid</ThEdura>
                    <ThEdura rowSpan={2} className="text-wrap max-w-12">Nilai Raport</ThEdura>
                    <ThEdura colSpan={2}>Kompetensi Tertinggi</ThEdura>
                    <ThEdura colSpan={2}>Kompetensi Terendah</ThEdura>
                    <ThEdura rowSpan={2}>Contoh Deskripsi Raport</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    <ThEdura>Predikat</ThEdura>
                    <ThEdura>Kompetensi</ThEdura>
                    <ThEdura>Predikat</ThEdura>
                    <ThEdura>Kompetensi</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.map((itemData, iData)=>
                        <TRowEdura key={itemData.idbaris +"_"+iData} className="odd:bg-white even:bg-white dark:text-black">
                            <TdEdura className="text-center">{iData+1}</TdEdura>
                            <TdEdura>{itemData.siswa.data.pd_nama}</TdEdura>
                            <TdEdura className="text-center font-bold">{itemData.data.nilai_raport}</TdEdura>
                            <TdEdura className="p-0"> 
                                 <select 
                                    className="w-full"
                                    value={itemData.data.predikat_max} 
                                    name= "predikat_max"
                                    onChange={e => handleChangePredikat(e, itemData.siswa.data.id)}
                                    >
                                        <option value="">Silalkan Pilih</option>
                                     {
                                        optionPredikat.map((opt,iOpt)=>
                                            <option key={opt.index} value={opt.predikat}>{opt.predikat}</option>
                                        )
                                     }
                                </select>
                                
                            </TdEdura>
                            <TdEdura className="text-wrap max-w-26 p-0 truncate">
                                  <Select
                                    value={itemData.data.id_max == null ? '' : String(itemData.data.id_max)}
                                    onValueChange={id => handleChangeDeskripsi(itemData.siswa.data.id, "max", id)}
                                    
                                    >
                                     <SelectTrigger className="p-0 m-0 w-full shadow-xs shadow-sky-300 mb-2 overflow-hidden text-start text-[8px] " size="sm">
                                         <SelectValue placeholder="pilih kompetensi" className="align-top w-full "/>
                                     </SelectTrigger>
                                     <SelectContent
                                        position="popper"
                                        align="start"
                                        className="w-[90vw] min-w-[33vw] max-w-lg"
                                     >
                                         {
                                            optionDeskripsi.map( (opt, iOpt)=>
                                                 <SelectItem
                                                    key={opt.id}
                                                    value={String(opt.id)}
                                                    className="h-auto items-start whitespace-normal text-[10px]"
                                                 >
                                                     <div className={cn("h-3 rounded-full aspect-square shrink-0", opt.isFromTagihan ?'bg-green-300' :'bg-slate-300')}></div>
                                                      <div className="min-w-0 flex-1 whitespace-normal wrap-break-words">[{opt.id}] {opt.description}</div>

                                                  </SelectItem>
                                            )
                                         }
                                     </SelectContent>
                                 </Select>
                                                
                                <div className="p-1 text-[10px]">
                                    {itemData.data.description_max !=="" && <p>[{itemData.data.id_max}] {itemData.data.description_max}  </p>}
                                 </div> 
                                
                            </TdEdura>
                            <TdEdura>
                                
                                 <select
                                    value={itemData.data.predikat_min} 
                                    name= "predikat_min"
                                    onChange={e => handleChangePredikat(e, itemData.siswa.data.id)}
                                    >
                                        <option value="">Silalkan Pilih</option>
                                     {
                                        optionPredikat.map((opt,iOpt)=>
                                            <option key={opt.index} value={opt.predikat}>{opt.predikat}</option>
                                        )
                                     }
                                </select>
                                
                            </TdEdura>
                            <TdEdura className="text-wrap max-w-26 p-0 truncate">
                                  <Select
                                    value={itemData.data.id_min == null ? "" : String(itemData.data.id_min)}
                                    onValueChange={id => handleChangeDeskripsi(itemData.siswa.data.id, "min", id)}
                                    >
                                     <SelectTrigger className="p-1 m-0 shadow-md shadow-rose-300 mb-2 w-full  overflow-hidden text-start text-[8px] ">
                                         <SelectValue placeholder="pilih kompetensi" className="w-full"/>
                                     </SelectTrigger>
                                     <SelectContent
                                        position="popper"
                                        align="start"
                                        className="w-[90vw] min-w-[33vw] max-w-lg"
                                     >
                                         {
                                            optionDeskripsi.map( (opt, iOpt)=>
                                                 <SelectItem
                                                    key={opt.id}
                                                    value={String(opt.id)}
                                                    className="h-auto items-start whitespace-normal text-[10px]"
                                                 >
                                                     <div className={cn("h-3 rounded-full aspect-square shrink-0", opt.isFromTagihan ?'bg-green-300' :'bg-slate-300')}></div>
                                                      <div className="min-w-0 flex-1 whitespace-normal wrap-break-words">[{opt.id}]{opt.description}</div>
                                                  </SelectItem>
                                            )
                                         }
                                     </SelectContent>
                                 </Select>                  
                                <div className="p-1 text-[10px]">
                                    {
                                        itemData.data.description_min !=="" && (<p>[{itemData.data.id_min}] {itemData.data.description_min}</p>)
                                    }
                                    
                                    
                                 </div>               
                                                      
                            </TdEdura>
                            <TdEdura className="text-wrap max-w-24 truncate text-[8px]">
                                 <VisualisasiPengolahanTeksDeskripsi
                                    predikatMax= {itemData.data.predikat_max}
                                    predikatMin= {itemData.data.predikat_min}
                                    deskripsiMaks= {itemData.data.description_max ??''}
                                    deskripsiMin= {itemData.data.description_min ??''}
                                    />
                                
                            </TdEdura>
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}