import { useCallback, useEffect, useState } from "react";
import { SelectionNavigator } from "~/components/selects/selection-navigator";
import {useImmer} from 'use-immer'
import TabelPenilaianKokurikuler from "~/controllers/kokurikuler/tabel/tabel-penilaian-kokurikuler";
import type { DataRekapKokurikuler } from "~/domain/kokurikuller/DataTemaSubtemaDanKegiatanType";
import type { DataKegiatanPadaJenisKegiatan } from "~/domain/kokurikuller/koleksi-kokurikuler-sekolah";
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";
import type { DataPenilaianKokurikulerType } from "~/types/kokurikuler/data-penilaian-kokurikuler";
import TableInfoKegiatanSelected from "~/controllers/kokurikuler/tabel/tabel-info-kegiatan-selected";
import { isEqualArrayObject } from "~/lib/isEqualArrayObject";
import BadgeSourceSetting from "../raport/comp/badge-source-setting";
import ButtonSaveAwesome from "~/components/button-awesome/save-button";
import DtoRaportKokurikuler from "~/dtos/dto-raport-kokurikuler";
import { useCrudRaportKokurikuler } from "~/controllers/kokurikuler/crud/crud-raport-kokurikuler";
import { Loader } from "lucide-react";
import { ShowToasterSuccess } from "~/lib/toaster";
import { schemaRaportKokurikulerSheet, type RaportKokurikulerSheetType } from "~/types/kokurikuler/raport-kokurikuler-sheet-type";
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store";
import {toast} from 'sonner';
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector";
import { useAppSelector } from "~/context-reduct/hook";

type Props = {
    rombel: string,
    dataKegiatan?: DataRekapKokurikuler,
    dataPenilaianKokurikuler:DataPenilaianKokurikulerType[]
    
}
export default function PenilaianKokurikulerPage({rombel, dataKegiatan,dataPenilaianKokurikuler}:Props){
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)
    const {state, actions} = useCrudRaportKokurikuler();
    const tapel = currentTapel({variant:'full'});
    const semester = currentTapelProperties({variant:'getSemester'}) as number;
    const namaOpsi = dataKegiatan?.data.flatMap(p=>p.dataSubTema.flatMap(q=>q.data_jenis_kegiatan.flatMap(r=>r.data_kegiatan))) ?? [];
    
    const [selectedKegiatan, setSelectedKegiatan] = useState<DataKegiatanPadaJenisKegiatan|null>(namaOpsi.at(0)||null);
    const koleksiKegiatan = dataKegiatan?.data.at(0)?.dataSubTema.flatMap(q=>q.data_jenis_kegiatan.flatMap(r=>r.data_kegiatan)) ?? [];
    
    const [dataNilai, setDataNilai] = useImmer<DataPenilaianKokurikulerType[]>(dataPenilaianKokurikuler);
    useEffect(()=>{
        setDataNilai(dataPenilaianKokurikuler)
    }, [dataPenilaianKokurikuler, setDataNilai]);

    useEffect(()=>{
        const namaOpsi = dataKegiatan?.data.flatMap(p=>p.dataSubTema.flatMap(q=>q.data_jenis_kegiatan.flatMap(r=>r.data_kegiatan)))?.at(0) || null;
        setSelectedKegiatan(namaOpsi)
    }, [dataKegiatan?.data, setSelectedKegiatan])
    
    const isSaved:boolean = dataNilai.length> 0 && dataNilai.every(s=>s.idbaris !==0) && isEqualArrayObject(dataPenilaianKokurikuler, dataNilai);

    const onSubmit = useCallback(()=>{
        if(isSaved){
            ShowToasterSuccess('Tidak ada perubahan yang perlu disimpan')
            return;
        }
        const konfirmasi = confirm('Anda yakin ingin menyimpan ini?');
        if(!konfirmasi){
            ShowToasterSuccess('Anda membatalkan proses peng-update-an')
            return;
        }

        const dto = DtoRaportKokurikuler.arrayFromDataPenilaianKokurikulerToSheet(dataNilai);
        const request = actions.update({
            data: dto, 
            rombel,
            schema:schemaRaportKokurikulerSheet
        }).then(async(responData)=>{
            if(!responData.success){
                throw new Error('Gagal merespon, '+ responData.message)
            }

            if(!responData.detailResponse){
                throw new Error('Gagal mengembalikan tab, '+ responData.message)
            }
            const {success, data, detailResponse} = responData;
            await DispatchingResponseToStore(success, data as RaportKokurikulerSheetType[], detailResponse, rombel);
            return responData;
        }).catch(er=>er);
        toast.promise(request, {
            loading: 'Sedang mengupdate raport kokurikuller',
            success: 'Berhasil mengupdate Raport Kokurikuler',
            error:(err)=>`Ops, ${err}`
        })

    },[dataNilai])

    return(
        <div className="p-1 relative">
            <BadgeSourceSetting isFromServer={isSaved} className="sticky top-14 z-50"/>
            <div className="min-h-dvh mb-5">
                <h3 className="text-2xl font-extrabold text-center uppercase">Pengaturan Nilai Pencapaian Kokurikuler</h3>
                <h4 className="text-xl font-extrabold text-center uppercase">Kelompok Kokurikuler kelas {rombel}</h4>
                <h4 className="text-lg font-extrabold text-center uppercase">{tapel} semester {semester}</h4>
                {
                    !dataKegiatan ? (
                        <div className="my-7 text-md p-4 outline-1 w-10/12 mx-auto text-center shadow-md shadow-rose-500 rounded-2xl">
                            Kelompok Kokurikuler di kelas {rombel} belum tersedia
                        </div>

                    ):(
                        <div className="mt-7">
                            <div className="md:w-9/12 mb-5 mx-auto p-1 text-center outline-1 rounded-2xl shadow-md shadow-sky-600 text-[12px]">
                                Anda mempunyai <strong>{namaOpsi.length} kegiatan</strong>, Silakan pilih kegiatan mana yang akan dijadikan Raport Kokurikuler, kemudian pilih ketercapaian profil lulusannya. Di semua kegiatan <strong>tidak harus</strong> diisi, begitu juga dengan dimensi/sub dimensi profil lulusannya. Sesuaikan dengan panjang karakter deskripsi raport yang ditampilkan.
                            </div>
                            <TableInfoKegiatanSelected allKegiatan={namaOpsi} selectedKegiatan={selectedKegiatan}/>
                            <TabelPenilaianKokurikuler isSubmiting={state.isSubmitting} dataNilai={dataNilai} setDataNilai={setDataNilai} selectedKegiatan={selectedKegiatan} koleksiKegiatan={koleksiKegiatan}/>
                        </div>
                    )
                }
            </div>
            {
                dataKegiatan && dataKegiatan?.kokurikuler_kegiatan_id.length > 0 && (
                    <div className="sticky bottom-0 py-2 rounded-t-2xl bg-linear-to-b from-sky-600 to-sky-300">
                        <div className="flex flex-col md:flex-row md:w-11/12 px-1 gap-2 mx-auto items-center">
                            <SelectionNavigator 
                                options={namaOpsi}
                                getLabel={item=> item?.nama_kegiatan||''}
                                getValue={item=> String(item?.idbaris_kegiatan||'')}
                                onValueChange={setSelectedKegiatan}
                                value = {selectedKegiatan}
                                
                            />
                            {
                                aksesSimpan.editable && (
                                        <ButtonSaveAwesome labelButton="Simpan" className="px-4 py-0" onClick={onSubmit}>
                                            {
                                                state.isSubmitting && <Loader className="animate-spin self-center" size={12}/>
                                            }
                                        </ButtonSaveAwesome>

                                )
                            }
                        </div>
                    </div>
                )
            }
        </div>
    )
}