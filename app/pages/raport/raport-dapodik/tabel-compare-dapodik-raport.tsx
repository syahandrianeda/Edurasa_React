import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { DataCompareValidAppWithDapodik } from "~/domain/dapodik/sincronize-data-dapodik";
import { formatTanggalIndonesia } from "~/lib/date-helper";
import { cn } from "~/lib/utils";

export default function TableCompareDapodikRaport({data}:{data: DataCompareValidAppWithDapodik[]}){
    return (
        <TableWithScrolling>
            <thead>
                <TRowEdura>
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
                            <TdEdura className="text-center">{iSiswa+1}</TdEdura>
                            <TdEdura className="text-center">{siswa.data.aktif}</TdEdura>
                            <TdEdura className="text-start">{siswa.data.pd_nama}</TdEdura>
                            <TdEdura className={cn("text-start", siswa.validation.errors.nis && 'bg-rose-300')}>{siswa.data.nis}</TdEdura>
                            <TdEdura className={cn("text-start", !siswa.validation.isValid && 'bg-rose-300')}>{siswa.data.nisn}</TdEdura>
                            <TdEdura className="text-start">{siswa.data.pd_tl}</TdEdura>
                            <TdEdura className="text-end">{formatTanggalIndonesia(siswa.data.pd_tanggallahir)}</TdEdura>
                            <TdEdura className="text-center text-sm">{siswa.validation.isValid?'✅':'⚠️'}</TdEdura>
                            <TdEdura className="text-start text-[8px]">
                                {
                                    siswa.dataCompare.map((comp, iComp)=>
                                        <div className="w-full border my-1 p-2 bg-white dark:text-black" key={comp.id+'_'+iComp}>
                                            <div className="flex justify-between border-b border-slate-400 border-dotted">
                                                <p>Nama</p>
                                                <p className="text-sky-600">{comp.pd_nama}</p>
                                            </div>
                                            <div className="flex justify-between border-b border-slate-400 border-dotted">
                                                <p>Tempat, Tgl</p>
                                                <p>{comp.pd_tl}, {comp.pd_tanggallahir.toLocaleDateString('id-ID',{dateStyle:'long'})}</p>
                                            </div>
                                            <div className="flex justify-between border-b border-slate-400 border-dotted">
                                                <p>NISN</p>
                                                <p>{comp.nisn}</p>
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