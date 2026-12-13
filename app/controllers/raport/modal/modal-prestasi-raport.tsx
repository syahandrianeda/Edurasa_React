import { Plus } from "lucide-react";
import { useState } from "react";
import ButtonCommitAwesome from "~/components/button-awesome/commit-button";
import { ModalFooterEdura } from "~/components/modals/modal-components";
import { useModal } from "~/components/modals/modal-provider"
import { Field } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import type { ModalPengolahanPrestasiRaport } from "~/domain/prestasi-siswa/ModalPengolahanPrestasiRaport";
import type { PengolahanPrestasiRaport } from "~/domain/prestasi-siswa/prestasi-raport-type"
import { ShowToasterError } from "~/lib/toaster";


export default function ModalPrestasiRaport(){
    const {state, actions} = useModal<ModalPengolahanPrestasiRaport>();
    const {data, updateData, noUrut} = state.payload!;
    const [namaPrestasi, setNamaPrestasi] = useState<string>(data.dataPrestasi[(noUrut? noUrut-1:-1)]?.nama ?? '')
    const [namaKeterangan, setNamaKeterangan] = useState<string>(data.dataPrestasi[(noUrut? noUrut-1:-1)]?.keterangan ?? '');

    const handleAdd = ()=>{
        if(namaPrestasi==="" || namaKeterangan === "") {
            ShowToasterError('Harus diisi data prestasinya, jika ingin keluar klik tombol closse di pojok atas sebelah kanan');
            return
        }
        updateData(draft=>{
            const siswa = draft.find(s=>s.idsiswa === data.idsiswa);
            if(siswa){
                const nilai = siswa.dataPrestasi;
                if(!noUrut){
                    siswa.dataPrestasi.push({
                        noUrut: nilai.length+1,
                        nama:namaPrestasi,
                        keterangan: namaKeterangan
                    })
                }else{
                    siswa.dataPrestasi[noUrut-1] = {...siswa.dataPrestasi[noUrut-1], nama: namaPrestasi, keterangan: namaKeterangan}
                }
            }
        });
        actions.close();
    }
    return (
        <>
            <div className="p-4 h-[calc(100%-8rem)]">
                <div className="flex flex-col">
                    <h3 className="text-2xl -mb-1 capitalize text-center font-extrabold">{state.type === 'TAMBAH PRESTASI RAPORT'?'Tambah':'Edit'} Data Pestasi</h3>
                    <h3 className="text-2xl mb-5 capitalize font-extrabold text-center">{data.namasiswa.toLocaleLowerCase()}</h3>
                    <div className="flex-1 flex flex-col gap-4 md:p-4 w-10/12 mx-auto justify-center items-center  bg-sky-300 shadow-md shadow-sky-600 rounded-2xl ">
                    <Field className="gap-1">
                        <Label htmlFor="namaPrestasi">Nama Prestasi</Label>
                        <Input className="bg-white text-dark dark:text-black" id="namaPrestasi" type="text" value={namaPrestasi} onChange={(e)=>setNamaPrestasi(e.currentTarget.value)} />
                        <span className="text-[10px]">Contoh: Juara 1, Juara 2, Juara Harapan 1, dll</span>
                    </Field>
                    <Field className="gap-1">
                        <Label htmlFor="namaKeterangan">Keterangan</Label>
                        <Input className="bg-white text-dark dark:text-black" id="namaKeterangan" type="text"  value={namaKeterangan} onChange={(e)=>setNamaKeterangan(e.currentTarget.value)}/>
                        <span className="text-[10px]">Contoh: Perlombaan/Kegiatan O2SN Tingkat Kecamatan</span>
                    </Field>

                    </div>

                </div>
            </div>
            <ModalFooterEdura>
                <ButtonCommitAwesome className="px-4 py-0 text-[12px]" labelButton="Tambahkan" onClick={handleAdd}>
                    <Plus size={12}/>
                </ButtonCommitAwesome>
            </ModalFooterEdura>
        </>

    )
}