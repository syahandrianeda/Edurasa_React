import {useCallback, useEffect, useMemo, useState, type ChangeEvent} from 'react';
import  {useImmer} from 'use-immer';
import { Badge } from '~/components/ui/badge';
import { Input } from '~/components/ui/input';
import { useAppSelector } from "~/context-reduct/hook"
import { useCrudSettingPredikat } from '~/controllers/raport/crud/crud-setting-predikat';
import TableSEttingPredikat from "~/controllers/raport/tabels/TableSettingPredikat";
import { getPredikatBySkor } from '~/domain/raport/value-default/get-predikat-by-skor';
import { initialDataSettingPredikat, useSettingPredikatData } from '~/domain/raport/value-default/setting-predikat-data';
import DtoSettingPredikat from '~/dtos/dto-setting-predikat';
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";
import { cn } from '~/lib/utils';
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type";
import {toast} from 'sonner';
import DispatchingResponseToStore from '~/lib/dispatching-response-to-store';
import { SettingPredikatCurrentRombel } from '~/context-reduct/selectores/setting-predikat-selector.';
import { isEqualArrayObject } from '~/lib/isEqualArrayObject';

export default function SettingPredikatRaportPage(){
    const rombel = useAppSelector(state=>state.fokusRombel?.value) ?? '';
    const predikatServer = useAppSelector(SettingPredikatCurrentRombel);
    const predikatDefault = initialDataSettingPredikat(rombel);
    const predikatServerRombel= predikatServer && predikatServer.length ? predikatServer : predikatDefault
    const {actions, state} = useCrudSettingPredikat();
    const tapel = currentTapel({variant:'full'})
    const semester = currentTapelProperties({variant:'getSemesterWithGanjilGenap'})
    
    const [data, setData] = useImmer<SettingPredikatSheetType[]>(predikatServerRombel );

    const [valueSimulasi, setValueSimulasi] = useState<number|undefined>();
    const isFromServer = predikatServerRombel?.every(item=>item.idbaris !== 0) && isEqualArrayObject(data, predikatServerRombel);
    
    const predikatSimulasi = useMemo(()=>{
        if(valueSimulasi === undefined) return null
        const foundSettting = getPredikatBySkor(valueSimulasi, data);
        if(!foundSettting){
            return {
                idbaris:0, rombel:'', index: -1, predikat: "tidak ditemukan", min: 0, max: 0

            }
        }else{
            return foundSettting

        }

    }, [valueSimulasi,data, getPredikatBySkor])

    useEffect(()=>{
        setData(predikatServer)
    },[predikatServer])

    const onSubmit = async ()=>{
        const dto = DtoSettingPredikat.arrayFromSheet(data);
        
        toast.promise(
            actions.update(dto), {
                loading:'Sedang menyimpan Setting Predikat di kelas Anda', 
                success:(data)=>{
                    
                    DispatchingResponseToStore(data.success, data.data as SettingPredikatSheetType[], data.detailResponse!)
                    return 'Berhasil menyimpan data ke server'
                },
                error:(er)=>"Oups, gagal menyimpan data. Pesan gagal "+ er
            }
        )

    }
    
    return (
        <div className="p-1">
            <h3 className="text-center uppercase mb-0 font-extrabold text-2xl">Setting Keterangan Predikat dan Batasan Skor Predikat</h3>
            <h4 className="font-bold mb-0 uppercase text-xl text-center">{tapel} semester {semester}</h4>
            <h4 className="font-bold mb-7 uppercase text-lg text-center">Kelas {rombel ?? ''}</h4>
            <div className='text-[8px] print:hidden my-1'>
                <div className='flex items-center gap-2'>
                    <Badge variant={"default"} className={cn('rounded-full w-2 aspect-square', isFromServer? 'bg-green-300':'bg-rose-300')}/>
                    <span>{isFromServer?'Telah':'Belum'} disimpan</span>
                </div>
            </div>
            <TableSEttingPredikat data={data} setData={setData} onSubmit={onSubmit} isSubmitting={state.isSubmitting}/>
            <div className='mt-3 w-10/12 mx-auto p-2 rounded-2xl shadow-md shadow-sky-400 text-xs'>
                <p className='text-center uppercase font-bold'>Simulasi</p>
                <p className='text-center'>Silakan masukkan angka untuk mengetahui predikat raport apa yang terdeteksi</p>
                <div className='flex w-full m-2 p-1 gap-2 flex-col md:flex-row md:justify-center items-center'>
                    <Input
                        type='number'
                        value={valueSimulasi ?? ""}
                        onChange={(e)=>setValueSimulasi(Number(e.currentTarget.value))}
                        placeholder='ketikkan angka'
                        className='w-fit text-center shadow-md shadow-purple-300'
                        />
                        🟰
                        <div className='p-2 text-2xl font-bold text-center align-middle '>
                            {predikatSimulasi?.predikat ?? '-'}
                        </div>

                </div>
            </div>
        </div>
    )

}
