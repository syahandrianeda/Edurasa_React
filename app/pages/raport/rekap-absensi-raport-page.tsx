import ButtonCommitAwesome from "~/components/button-awesome/commit-button"
import ButtonSaveAwesome from "~/components/button-awesome/save-button"
import TableRekapAbsensiRaprot from "./comp/tabel-rekap-absensi-raport"
import { useImmer } from "use-immer";
import type { PengolahanRekapAbsensiRaport } from "~/domain/raport/types/rekap-absen-raport/pengolahan-rekap-raport"
import { useCallback, useEffect } from "react"
import { ShowToasterLoadingInfo, ShowToasterSuccess } from "~/lib/toaster";
import { isEqualArrayObject } from "~/lib/isEqualArrayObject";
import BadgeSourceSetting from "./comp/badge-source-setting";
import { useCrudNilaiRaport } from "~/controllers/raport/crud/crud-nilai-raport";
import { schemaNilaiRaport } from "~/domain/enloaded/schema-sheet/schema-sheet-nilai-raport";
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store";
import type { NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";
import {toast} from 'sonner';
import DtoRekapAbsenRaport from "~/dtos/dto-nilai-rekap-absen-raport";
import { useAppSelector } from "~/context-reduct/hook";
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector";


type Props = {
    absenEdura:PengolahanRekapAbsensiRaport[],
    absenRaportSiap:PengolahanRekapAbsensiRaport[],
    rombel:string,
    semester:number,
    tapel: string
}
export default function RekapAbsensiRaportPage({absenEdura, absenRaportSiap, rombel, semester, tapel}:Props){
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)
    const [data,setData] = useImmer<PengolahanRekapAbsensiRaport[]>(absenRaportSiap);
    const {actions, state} = useCrudNilaiRaport();

    useEffect(()=>{
        
        setData(absenRaportSiap)
    },[absenRaportSiap, setData])

    const getAbsenEdura = useCallback(()=>{
        const mapperAbsenRaporSiap = new Map<number, PengolahanRekapAbsensiRaport>(absenEdura.map(m=>([m.idsiswa, m])))
        setData(draft=>{
            draft.forEach(siswa=>{
                const foundSiswa = mapperAbsenRaporSiap.get(siswa.idsiswa);
                if(foundSiswa){
                    siswa.dataAbsensi = foundSiswa.dataAbsensi;
                }
            })
        });
        ShowToasterSuccess('Berhasil mengambil data rekap absen dari aplikasi');
    },[absenEdura]);

    const getAbsensRaportSiap = useCallback(()=>{
        const mapperAbsenRaporSiap = new Map<number, PengolahanRekapAbsensiRaport>(absenRaportSiap.map(m=>([m.idsiswa, m])))
        setData(draft=>{
            draft.forEach(siswa=>{
                const foundSiswa = mapperAbsenRaporSiap.get(siswa.idsiswa);
                if(foundSiswa){
                    siswa.dataAbsensi = foundSiswa.dataAbsensi;
                }
            })
        });
        ShowToasterSuccess('Berhasil mengambil data rekap absen siap Cetak');
    }, [absenRaportSiap, setData]);

    const isSaved = isEqualArrayObject(data, absenRaportSiap)  && 
                    data.every(s=>s.idbaris !==0) && 
                    !data.every(m=>m.dataAbsensi.Sakit ===null) && 
                    !data.every(m=>m.dataAbsensi.Ijin ===null) && 
                    !data.every(m=>m.dataAbsensi.Alpa ===null) ;
    
    const onSubmit  = useCallback(()=>{
         const konfirmasi = confirm('Anda yakin akan menyimpan data ini?');
        if(!konfirmasi){
            ShowToasterLoadingInfo('Anda membatalkan pembaruan data');
            return;

        }
        const dto = DtoRekapAbsenRaport.arrayFromPengolahanNilaiRaport(data);
        const param = {data:dto, rombel, schema:schemaNilaiRaport}
        console.log({dto});
        const request = actions.update(param).then(async dataRespon=>{
            if(!dataRespon.success){
                throw new Error ('Gagal menghasilkan respon, | ' + dataRespon.message)
            }
            const {data, detailResponse, success} = dataRespon;
            if(!data || !detailResponse) {
                throw new Error ('Detail Respon Tidak ditemukan')
            }

            const resultData = Array.isArray(data)? data : [data];
            await DispatchingResponseToStore(success, resultData as NilaiRaportSheetType[], detailResponse, rombel);
            return dataRespon
        }).catch(er=>{
            throw er
            }
        )
        toast.promise(request, {
            loading:'sedang mengupdate data rekap Absensi',
            success: 'Berhasil mengupdate data absensi pada raport siap cetak',
            error: error => `Gagal menyimpan rekap data absensi raport: ${String(error)}`,
        })
    },[data, rombel])

    return (
        <div className="p-1 relative">
            <BadgeSourceSetting isFromServer={isSaved} className="sticky top-14 z-50"/>
            <div className="p-1 min-h-dvh">
                <h3 className="text-2xl text-center font-extrabold uppercase mb-0">Rekapitulasi Ketidakhadiran</h3>
                <h4 className="text-xl font-extrabold text-center uppercase mb-0">(Absensi Murid)</h4>
                <h4 className="text-xl font-extrabold text-center uppercase mb-0">Kelas {rombel} Semester {semester}</h4>
                <h4 className="text-lg font-extrabold text-center uppercase mb-7">{tapel}</h4>

                <TableRekapAbsensiRaprot data={data} updateData={setData}/>

            </div>
            <div className="border print:hidden z-50 sticky bottom-0 flex flex-row justify-evenly items-center rounded-t-xl p-2 bg-linear-to-b from-sky-400  to-sky-500 gap-2">
                <ButtonCommitAwesome labelButton="Absensi Edura" className="px-4 py-0 text-[12px]" onClick={getAbsenEdura}/>
                <ButtonCommitAwesome labelButton="Absensi Siap Cetak" className="px-4 py-0 text-[12px]" onClick={getAbsensRaportSiap}/>
                {
                    aksesSimpan.editable && (
                        <ButtonSaveAwesome labelButton="Simpan Server" className="px-4 py-0 text-[12px]" onClick={onSubmit}/>
                    )
                }
            </div>
        </div>
    )
}