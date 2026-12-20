import { Settings } from "lucide-react";
import ButtonCommitAwesome from "~/components/button-awesome/commit-button";
import CopyText from "~/components/copy-paste/inline-comp-clipboard";
import { useModal } from "~/components/modals/modal-provider";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import TooltipComp from "~/components/ui_edura/tooltip-comp";
import type { DataCompareValidAppWithDapodik } from "~/domain/dapodik/sincronize-data-dapodik";
import { formatDisplayInput, formatTanggalIndonesia } from "~/lib/date-helper";
import { cn } from "~/lib/utils";
import type { SiswaType } from "~/types/siswa";

export default function TableCompareDapodikRaport({data, editable}:{data: DataCompareValidAppWithDapodik[], editable:boolean}){
    const {actions} = useModal<SiswaType>()
    const showEditModal = (siswa:SiswaType)=>{
        actions.open('EDIT', siswa, {closeOnOutsideClick:false})
    }
    return (
        <TableWithScrolling>
            <thead>
                <TRowEdura>
                    <ThEdura></ThEdura>
                    <ThEdura>No.</ThEdura>
                    <ThEdura>Status</ThEdura>
                    <ThEdura>Nama Murid</ThEdura>
                    <ThEdura>NIS</ThEdura>
                    <ThEdura>NISN</ThEdura>
                    <ThEdura>Tempat Lahir</ThEdura>
                    <ThEdura>Tanggal Lahir</ThEdura>
                    <ThEdura className="text-wrap max-w-16">Status Data Raport</ThEdura>
                    <ThEdura>Data Pada Dapodik</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                {
                    data.map((siswa, iSiswa)=>
                        <TRowEdura key={siswa.data.id +'_'+iSiswa}>
                            <TdEdura className="text-center">
                                {
                                    editable && <ButtonCommitAwesome labelButton="" className="p-0" onClick={()=>showEditModal(siswa.data)}><Settings size={12}/></ButtonCommitAwesome>
                                }
                            </TdEdura>
                            <TdEdura className="text-center">{iSiswa+1}</TdEdura>
                            <TdEdura className="text-center">{siswa.data.aktif}</TdEdura>
                            <TdEdura className="text-start uppercase">{siswa.data.pd_nama}</TdEdura>
                            <TdEdura className={cn("text-start", siswa.validation.errors.nis && 'bg-rose-300')}>{siswa.data.nis}</TdEdura>
                            <TdEdura className="text-start">
                                <div className="flex flex-col min-h-14 justify-between">
                                    <p className={cn("text-start", siswa.validation.errors.nisn && 'text-rose-500 font-bold')}>
                                        {siswa.data.nisn===""?'Tidak ditemukan':siswa.data.nisn}
                                    </p>
                                    <p className="text-sky-600 font-extrabold">
                                        {
                                            siswa?.dataCompare?.at(0)?.nisn !=="" && 
                                            <CopyText text={siswa?.dataCompare.at(0)?.nisn ??''}>
                                                    <TooltipComp content="Copy NISN">
                                                            <span>{siswa?.dataCompare.at(0)?.nisn ??''}</span>
                                                    </TooltipComp>
                                                </CopyText>

                                        }

                                    </p>
                                </div>
                                
                            </TdEdura>
                            <TdEdura className="text-start">
                                <div className="flex flex-col min-h-14 justify-between">
                                    <p className={cn("text-start", siswa.data.pd_tl === '' && 'text-rose-500 font-bold')}>{siswa.data.pd_tl===""?'Tidak ditemukan':siswa.data.pd_tl}</p>
                                    <p className="text-sky-600 font-extrabold">
                                        {
                                            siswa?.dataCompare?.at(0)?.nisn !=="" && 
                                                    <CopyText text={siswa?.dataCompare.at(0)?.pd_tl ??''}>
                                                        <TooltipComp content="Copy Tempat Lahir">
                                                            <span>{siswa?.dataCompare.at(0)?.pd_tl ??''}</span>
                                                        </TooltipComp>
                                                    </CopyText>

                                        }
                                    </p>
                                </div>
                            </TdEdura>
                            <TdEdura className="text-end">
                                
                                <div className="flex flex-col min-h-14 justify-between">
                                    <p  className={cn("text-end", siswa.data.pd_tl === '' && 'text-rose-500 font-bold')}>{formatTanggalIndonesia(siswa.data.pd_tanggallahir)===""?'Tidak ditemukan':formatTanggalIndonesia(siswa.data.pd_tanggallahir)}</p>
                                    <p className="text-sky-600 font-extrabold">
                                        <CopyText text={formatDisplayInput(siswa?.dataCompare.at(0)?.pd_tanggallahir)}>
                                            <TooltipComp content="Copy Tanggal Lahir">
                                                <span>{formatTanggalIndonesia(siswa?.dataCompare.at(0)?.pd_tanggallahir)}</span>
                                            </TooltipComp>
                                        </CopyText>
                                   </p>
                                </div>
                            
                            </TdEdura>
                            <TdEdura className="text-center text-sm">{siswa.validation.isValid?'✅':'⚠️'}</TdEdura>
                            <TdEdura className="text-start text-[8px]">
                                {
                                    siswa.dataCompare.map((comp, iComp)=>
                                        <div className="w-full border my-1 p-2 bg-white dark:text-black" key={comp.id+'_'+iComp}>
                                            <div className="flex justify-between border-b border-slate-400 border-dotted">
                                                <p>Nama</p>
                                                <p className="text-sky-600 uppercase">{comp.pd_nama}</p>
                                            </div>
                                            <div className="flex justify-between capitalize border-b border-slate-400 border-dotted">
                                                <p>Tempat, Tgl</p>
                                                <p>{comp.pd_tl?.toLowerCase()}, {comp.pd_tanggallahir?.toLocaleDateString('id-ID',{dateStyle:'long'})}</p>
                                            </div>
                                            <div className="flex justify-between border-b border-slate-400 border-dotted">
                                                <p>NISN</p>
                                                <p>
                                                    <TooltipComp content="Copy NISN">
                                                        <CopyText text={comp.nisn}>{comp.nisn}</CopyText>
                                                    </TooltipComp>

                                                </p>
                                            </div>
                                        </div>
                                    )
                                }
                            </TdEdura>
                        </TRowEdura>
                    )
                }
            </tbody>
        </TableWithScrolling>
    )
}