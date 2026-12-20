import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import { useAppSelector } from "~/context-reduct/hook";
import { jadwalPelajaranAppSelectorAll } from "~/context-reduct/selectores/jadwal-pelajaran-selector";
import { KktpCurrentJenjangSelector } from "~/context-reduct/selectores/kktp-selector";
import { MapelRaportCurrentRombel, OrmMapelSelector } from "~/context-reduct/selectores/mapel-rombel-selector";
import KktpRaportBuilder, { type KktpRaport } from "~/domain/kktp/domain/kktp-raport";
import {useImmer} from 'use-immer';
import { useCallback, useEffect, useMemo, type ChangeEvent } from "react";
import { cn } from "~/lib/utils";
import ButtonSaveAwesome from "~/components/button-awesome/save-button";
import { useKktpCrudProvider } from "~/controllers/kktp/crud-kktp";
import {toast} from 'sonner';
import DtoKktp from "~/dtos/dto-kktp";
import { getNumberFromString } from "~/lib/get-number";
import { Loader } from "lucide-react";
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store";
import type { KktpSheetType } from "~/types/kktp/kktp-sheet";
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector";

export default function TableKktpSetting(){
    const fokusRombel = useAppSelector(state => state.fokusRombel.value);
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)
    const jenjang = getNumberFromString(fokusRombel);
    const {actions, state} = useKktpCrudProvider()
    const kktp = useAppSelector(KktpCurrentJenjangSelector);
    const mapelRapor = useAppSelector(MapelRaportCurrentRombel);
    const mapelKktp = useMemo(
        () => KktpRaportBuilder.build(mapelRapor?.data ?? [], kktp),
        [fokusRombel, kktp, mapelRapor?.data]
    );
    const [dataKktp, setDataKktp] = useImmer<KktpRaport[]>(mapelKktp);

    useEffect(() => {
        setDataKktp(mapelKktp);
    }, [mapelKktp, setDataKktp]);

    const handleChangeInput = useCallback((e:ChangeEvent<HTMLInputElement>)=>{
        const {value, name, dataset} = e.currentTarget;
        const kodemapel = dataset.kodemapel;
        if (!kodemapel || (name !== "kkm" && name !== "pengayaan")) return;

        const numericValue = value === "" ? null : Number(value);
        if (numericValue !== null && !Number.isFinite(numericValue)) return;

        setDataKktp(draft=>{
            const mapel = draft.find(item => item.kodemapel === kodemapel);
            if (mapel) mapel[name] = numericValue;
        })
    }, []);
    const onSubmit = async()=>{
        const dto = DtoKktp.arrayToSheet(dataKktp);
        console.log({dataKktp, dto});
        toast.promise(
            actions.update(dto), {
                loading:'Sedang mengupdate KKTP kelas '+ jenjang, 
                success:(respon)=>{
                    const {success, detailResponse, data}= respon;
                    if(success && detailResponse){
                        console.log({data})
                        DispatchingResponseToStore(success, data as KktpSheetType[], detailResponse, fokusRombel);
                        return 'Berhasil menyimpan perubahan'
                    }
                    return 'Berhasil terkirim, namun gagal tersimpan ke server'
                },
                error:(err)=>{
                    return 'Gagal Update dengan pesan '+ err
                }
            }
        )
        
    }
    return (
        <TableWithScrolling>
            <thead>
                <TRowEdura>
                    <ThEdura>No</ThEdura>
                    <ThEdura>kode Mapel</ThEdura>
                    <ThEdura>Nama Mapel</ThEdura>
                    <ThEdura>KKTP</ThEdura>
                    <ThEdura>Pengayaan</ThEdura>
                </TRowEdura>
            </thead>
            <tbody>
                    {
                         dataKktp?.length === 0 ? (
                            <TRowEdura>
                                <TdEdura colSpan={6} className="text-center">Tidak ada data</TdEdura>
                            </TRowEdura>

                        ):(
                            dataKktp?.map((mapel, iMapel)=>
                                <TRowEdura key={mapel.idbaris +'_'+iMapel}>
                                    <TdEdura className="text-center">{iMapel+1}.</TdEdura>
                                    <TdEdura className="text-center">{mapel.kodemapel}</TdEdura>
                                    <TdEdura className="text-wrap">{mapel.nama_mapel}</TdEdura>
                                    <TdEdura  className={cn("p-0", mapel.idbaris === 0 && 'bg-rose-300')}>
                                        <input 
                                            type="number" 
                                            value={mapel.kkm ??''}
                                            name="kkm"
                                            disabled={state.isSubmitting}
                                            data-kodemapel={mapel.kodemapel}
                                            className="w-full text-center p-1 bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"
                                            onChange={handleChangeInput}
                                            />
                                    </TdEdura>
                                    <TdEdura className={cn("p-0", mapel.idbaris === 0 && 'bg-rose-300')}>
                                        
                                        <input 
                                            type="number" 
                                            value={mapel.pengayaan ??''}
                                            disabled={state.isSubmitting}
                                            name="pengayaan"
                                            data-kodemapel={mapel.kodemapel}
                                            className="w-full text-center p-1 bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"
                                            onChange={handleChangeInput}
                                            />
                                    </TdEdura>
                                </TRowEdura>
                            )
                        )
                    }
            </tbody>
            <tfoot>
                <TRowEdura>
                    <ThEdura colSpan={5} className="text-center">
                        {
                            aksesSimpan.editable  &&  <ButtonSaveAwesome disabled={state.isSubmitting} className="px-4 py-0 mx-auto my-1" labelButton="Simpan" onClick={onSubmit}>
                                {
                                    state.isSubmitting && <Loader className="animate-spin self-center" size={12}/>
                                }
                        </ButtonSaveAwesome>

                        }
                    </ThEdura>
                </TRowEdura>
            </tfoot>
        </TableWithScrolling>
    )
}