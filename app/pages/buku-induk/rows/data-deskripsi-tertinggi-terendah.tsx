import { Fragment } from "react";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import TooltipComp from "~/components/ui_edura/tooltip-comp";
import type { RekapNilaiMapelInduk } from "~/domain/raport/raport-to-induk/build-raport-to-induk";
import type { KoleksiMapelInduk } from "~/domain/raport/raport-to-induk/builid-nilai-mapel-induk";
import type { KompetensiTertitnggiIndukType } from "~/types/buku-induk/PredikatTertinggiKompetensiIndukType";

export default function DataDeskripsiTertinggiTerendah({data, mapelInduk}:{data:RekapNilaiMapelInduk[], mapelInduk:KoleksiMapelInduk[]}){
    return (
        <TableWithScrolling className="text-[10px]">
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={4}>No</ThEdura>
                    <ThEdura rowSpan={4}>Nama Murid</ThEdura>
                    <ThEdura colSpan={mapelInduk.length*2}>Mata Pelajaran Buku Induk</ThEdura>
                </TRowEdura>
                <TRowEdura>
                    {
                        mapelInduk.map((umum, iUmum)=>
                            <ThEdura key={umum.kode+''+iUmum} colSpan={2} className="text-wrap text-[8px] capitalize">{umum.nama_mapel_ijazah}</ThEdura>
                        )
                    }
                </TRowEdura>
                <TRowEdura>
                    {
                        mapelInduk.map((umum, iUmum)=>
                            <ThEdura key={umum.kode+''+iUmum} colSpan={2}>{umum.kode}</ThEdura>
                        )
                    }
                </TRowEdura>
                <TRowEdura>
                    {
                        mapelInduk.map((umum, iUmum)=>
                            <Fragment key={umum.kode+''+iUmum}>
                                <ThEdura className="text-wrap">ID Tertinggi</ThEdura>
                                <ThEdura className="text-wrap">ID Terendah</ThEdura>
                            </Fragment>
                        )
                    }
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.map((itemData, i)=>
                        <TRowEdura key={itemData.siswa.id+''+i}>
                            <TdEdura className="text-center">{i+1}</TdEdura>
                            <TdEdura>{itemData.siswa.pd_nama}</TdEdura>
                            {
                                itemData.data.map((item, it)=>
                                    <Fragment  key={item.kode+""+it+'i'}>
                                        <TdEdura className="text-center">
                                           <TooltipComp content={{children:
                                                <div className="max-w-72 border border-sky-100 z-30 p-2 rounded-2xl  text-wrap text-[8px]">
                                                    [{item.maksmin?.kompetensi_type?.toUpperCase()} {item.maksmin?.id_max}] { item.maksmin?.description_max }
                                                </div>
                                            }}>
                                                <span>
                                                    {
                                                        item.maksmin?.id_max
                                                    }
                                                </span>
    
                                            </TooltipComp>
                                        </TdEdura>
                                        <TdEdura className="text-center">
                                           <TooltipComp content={{children:
                                                <div className="max-w-72 border border-sky-100 z-30 p-2 rounded-2xl  text-wrap text-[8px]">
                                                    [{item.maksmin?.kompetensi_type?.toUpperCase()} {item.maksmin?.id_min}] { item.maksmin?.description_min }
                                                </div>
                                            }}>
                                                <span>
                                                    {
                                                        item.maksmin?.id_min
                                                    }
                                                </span>
    
                                            </TooltipComp>
                                        </TdEdura>
                                    </Fragment>

                                    
                                )
                            }
                       
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}