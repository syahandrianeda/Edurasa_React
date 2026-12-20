import type { PengolahanPrestasiRaport } from "~/domain/prestasi-siswa/prestasi-raport-type"
import{useImmer, type Updater} from 'use-immer';
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import ButtonCommitAwesome from "~/components/button-awesome/commit-button";
import { Pencil, Plus, Trash, Trophy } from "lucide-react";
import { useCallback, useEffect } from "react";
import { useModal } from "~/components/modals/modal-provider";
import type { ModalPengolahanPrestasiRaport } from "~/domain/prestasi-siswa/ModalPengolahanPrestasiRaport";
import ButtonDeleteAwesome from "~/components/button-awesome/delete-button";
import { isEqualArrayObject } from "~/lib/isEqualArrayObject";
import BadgeSourceSetting from "./comp/badge-source-setting";
import { ShowToasterLoadingInfo, ShowToasterSuccess } from "~/lib/toaster";
import DtoNilaiPrestasi from "~/dtos/dto-nilai-prestasi-raport";
import ButtonSaveAwesome from "~/components/button-awesome/save-button";
import { useCrudNilaiRaport } from "~/controllers/raport/crud/crud-nilai-raport";
import { schemaNilaiRaport } from "~/domain/enloaded/schema-sheet/schema-sheet-nilai-raport";
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";
import {toast} from 'sonner';
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector";
import { useAppSelector } from "~/context-reduct/hook";


type Props = {
    rombel: string, 
    semester: number
    tapel:string,
    initialPrestasi:PengolahanPrestasiRaport[]
}
export default function PrestasiSiswaRaportPage({rombel, semester, tapel, initialPrestasi}:Props){
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)
    const [data, setData] = useImmer<PengolahanPrestasiRaport[]>(initialPrestasi);
    const { actions} = useModal<ModalPengolahanPrestasiRaport>();
    const {state, actions:api} = useCrudNilaiRaport();
    useEffect(()=>{
        setData(initialPrestasi);
    }, [initialPrestasi, setData])

    const editModal = (currentData:PengolahanPrestasiRaport, noUrut:number|null)=>{
        actions.open('EDIT PRESTASI RAPORT', {data:currentData, updateData:setData, noUrut}, {closeOnOutsideClick:false})
    }
    const addModal = (currentData:PengolahanPrestasiRaport)=>{
        actions.open('TAMBAH PRESTASI RAPORT', {data:currentData, updateData:setData, noUrut:null}, {closeOnOutsideClick:false})
    }

    const deletePrestasi =  (currentData:PengolahanPrestasiRaport, noUrut:number)=>{
        setData(draft=>{
            const siswa=  draft.find(s=>s.idsiswa === currentData.idsiswa);

            const founPrestasi = siswa?.dataPrestasi?.find(s=>s.noUrut === noUrut);
            if(founPrestasi && siswa?.dataPrestasi){
                siswa.dataPrestasi = [{noUrut, nama:'', keterangan:''}, ...siswa.dataPrestasi.filter(s=>s.noUrut !== noUrut).map((m,i)=>({...m, noUrut:i+1}))]
            }
        })
    }
    const isSaved = data.every(s=>s.idbaris !==0) && isEqualArrayObject(data, initialPrestasi) && !data.every(s=>s.dataPrestasi.length === 0);
    const onSubmit = useCallback(async()=>{
        if(isSaved){
            ShowToasterLoadingInfo('Tidak ada yang perlu disimpan');
            return;
        }
        const konfirmasi = confirm('Anda yakin akan menyimpan ini?');
        
        if(!konfirmasi){
            ShowToasterSuccess('Anda membatalkan peng-update-an');
            return;
        }
        const dto=  DtoNilaiPrestasi.arrayFromApp(data);
        console.log({data, dto})
        const request = api.update({data:dto, rombel, schema:schemaNilaiRaport}).then(async respon=>{
            if(!respon.success){
                throw new Error('Gagal mengupdate data, '+ respon?.message);
            }
            if(!respon.detailResponse){
                throw new Error('Tab yang dipanggil tidak valid, ' + respon?.message);
            }
            const {success, data, detailResponse} = respon;
            const dataRespon = Array.isArray(data)? data : [data];
            await DispatchingResponseToStore(success, dataRespon as NilaiRaportSheetType[], detailResponse, rombel);
            return respon;
        }).catch(er=>{
            throw er;
        });

        toast.promise(request, {
            loading:  'Sedang mengupdate data Prestasi',
            success: 'Berhasil mengupdate data prestasi',
            error: (err=> `Oups, ada kesalahan. ${String(err)}`)
        })
    },[data])
    return (
        <div className="p-1 relative">
            <BadgeSourceSetting isFromServer={isSaved}  className="sticky top-14 z-50"/>
            <div className="p-1 min-h-dvh mt-5">
                <h3 className="text-2xl text-center font-extrabold uppercase mb-0">Daftar Prestasi Murid</h3>
                <h4 className="text-xl text-center font-extrabold uppercase mb-0">Kelas {rombel} Semester {semester}</h4>
                <h4 className="text-xl text-center font-extrabold uppercase mb-7">{tapel}</h4>
                <TableWithScrolling>
                    <thead>
                        <TRowEdura>
                            <ThEdura rowSpan={2}>No</ThEdura>
                            <ThEdura rowSpan={2}>Nama Murid</ThEdura>
                            <ThEdura colSpan={3}>Data Prestasi</ThEdura>
                            <ThEdura rowSpan={2} colSpan={2}>Aksi</ThEdura>
                        </TRowEdura>
                        <TRowEdura>
                            <ThEdura>No</ThEdura>
                            <ThEdura>Prestasi</ThEdura>
                            <ThEdura>Keterangan</ThEdura>
                        </TRowEdura>
                    </thead>
                    <tbody>
                        {
                            data.map((siswa, iSiswa)=>
                                siswa.dataPrestasi.length > 0 ? (siswa.dataPrestasi.map((prestasi, iPrestasi)=>
                                        <TRowEdura key={siswa.idsiswa+'_'+iSiswa+''+iPrestasi}>
                                            {
                                                iPrestasi === 0 ? (
                                                    <>
                                                        <TdEdura rowSpan={siswa.dataPrestasi.length} className="text-center">{iSiswa+1}.</TdEdura>
                                                        <TdEdura rowSpan={siswa.dataPrestasi.length} >{siswa.namasiswa}</TdEdura>
                                                        <TdEdura>{prestasi.noUrut}</TdEdura>
                                                        <TdEdura>{prestasi.nama}</TdEdura>
                                                        <TdEdura>{prestasi.keterangan}</TdEdura>
                                                        <TdEdura>
                                                            <div className="flex gap-2 w-full">
                                                                <ButtonCommitAwesome labelButton="" className="p-1 my-1 mx-auto text-[12px]" onClick={()=>editModal(siswa, prestasi.noUrut)}>
                                                                    <Pencil size={12}/>
                                                                </ButtonCommitAwesome>
                                                                <ButtonDeleteAwesome labelButton="" className="p-1 my-1 mx-auto text-[10px]" onClick={()=>deletePrestasi(siswa, prestasi.noUrut)}/>

                                                            </div>
                                                        </TdEdura>
                                                        <TdEdura rowSpan={siswa.dataPrestasi.length} className="align-middle">
                                                                <ButtonCommitAwesome labelButton="" className="p-1 my-1 mx-auto text-[10px]" onClick={()=>addModal(siswa)}>
                                                                    <Plus size={12}></Plus>
                                                                </ButtonCommitAwesome>
                                                        </TdEdura>
                                                    </>
                                                ):(
                                                    <>
                                                    <TdEdura>{prestasi.noUrut}</TdEdura>
                                                    <TdEdura>{prestasi.nama}</TdEdura>
                                                    <TdEdura>{prestasi.keterangan}</TdEdura>
                                                    <TdEdura>
                                                        
                                                        <div className="flex gap-2 w-full">
                                                            <ButtonCommitAwesome labelButton="" className="p-1 my-1 mx-auto text-[10px]" onClick={()=>editModal(siswa, prestasi.noUrut)}>
                                                                <Pencil size={12}/>
                                                            </ButtonCommitAwesome>
                                                            <ButtonDeleteAwesome labelButton="" className="p-1 my-1 mx-auto text-[10px]" onClick={()=>deletePrestasi(siswa, prestasi.noUrut)}/>
                                                            
                                                        </div>
                                                    </TdEdura>
                                                    </>
                                                )
                                            }
                                        </TRowEdura>
                                    )
                                ):(
                                    <TRowEdura key={siswa.idsiswa+'_'+iSiswa+''}>
                                    <TdEdura className="text-center align-middle">{iSiswa+1}.</TdEdura>
                                        <TdEdura className="align-middle">{siswa.namasiswa}</TdEdura>
                                        <TdEdura/>
                                        <TdEdura/>
                                        <TdEdura/>
                                        <TdEdura colSpan={2}>
                                            <ButtonCommitAwesome labelButton="" className="p-1 my-1 mx-auto text-[10px]" onClick={()=>addModal(siswa)}>
                                                <Plus size={12}></Plus>
                                            </ButtonCommitAwesome>
                                        </TdEdura>
                                    </TRowEdura>
                                )
                            )
                        }
                    </tbody>
                </TableWithScrolling>
            </div>
            {
                aksesSimpan.editable && (
                    <div className="sticky bottom-0 bg-linear-to-b from-sky-500 to-sky-300 rounded-t-2xl p-2 flex md:flex-row flex-col gap-2 justify-center items-center">
                        <ButtonSaveAwesome className="px-4 py-0" onClick={onSubmit} labelButton="Simpan"/>
                    </div>

                )
            }
        </div>
    )
}