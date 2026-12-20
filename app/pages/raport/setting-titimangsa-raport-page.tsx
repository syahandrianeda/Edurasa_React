import {useCallback, useEffect, useState} from 'react';
import { CalendarPicker } from "~/components/form-custom/calendar";
import { useAppSelector } from "~/context-reduct/hook";
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel"
import { isSameDay, parsingDate } from '~/lib/date-helper';
import BadgeSourceSetting from './comp/badge-source-setting';
import ButtonSaveAwesome from '~/components/button-awesome/save-button';
import { useCrudSettingRaport } from '~/controllers/raport/crud/crud-setting-raport';
import {Loader} from 'lucide-react';
import DtoSettingRaport from '~/dtos/dto-setting-raport';
import {toast} from 'sonner';
import DispatchingResponseToStore from '~/lib/dispatching-response-to-store';
import type { SettingRaportSheetType } from '~/types/raport/setting-raport-type';
import { CurrentSettingRaportRombel } from '~/context-reduct/selectores/setting-raport-selector';
import { useSettingRaportDefault } from '~/domain/raport/value-default/setting-raport-default';
import { resolveSettingRaport } from '~/domain/raport/value-default/setting-raport-data';
import { AksesUpdateRaporCurrentRombel } from '~/context-reduct/selectores/akses-update-raport-selector';

export default function SettingTitimangsaRaportPage(){
    const tapel = currentTapel({variant:'full'});
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)
    const semester = currentTapelProperties({variant:'getSemesterWithGanjilGenap'});
    const rombel = useAppSelector(state=>state.fokusRombel.value) ?? '';
    const settingRaportServer = useAppSelector(CurrentSettingRaportRombel);
    const settingRaportDefault = useSettingRaportDefault();
    const {actions, state} = useCrudSettingRaport();
    const settingRaport = resolveSettingRaport(settingRaportServer, settingRaportDefault);
    const sourceDate = settingRaport.titimangsa_raport
        ?? settingRaportDefault.titimangsa_raport
        ?? new Date();
    const sourceDateTimestamp = sourceDate.getTime();

    const [titimangsaState, setTitimangsaState] = useState(() => ({
        rombel,
        date: sourceDate,
        isDirty: false
    }));
    const titimangsa = titimangsaState.rombel === rombel
        ? titimangsaState.date
        : sourceDate;
    const isFromServer = Boolean(
        settingRaportServer?.idbaris !== undefined
        && settingRaportServer.idbaris !== 0
        && settingRaportServer.titimangsa_raport
        && isSameDay(titimangsa, settingRaportServer.titimangsa_raport)
    );

    const handleDate = (tgl:Date|string)=>{
        const tglParse = parsingDate(tgl, 'cek')
        setTitimangsaState({rombel, date: tglParse, isDirty: true});
    }

    useEffect(()=>{
        setTitimangsaState(current => {
            if (current.rombel !== rombel) {
                return {rombel, date: sourceDate, isDirty: false};
            }
            if (!current.isDirty && current.date.getTime() !== sourceDateTimestamp) {
                return {rombel, date: sourceDate, isDirty: false};
            }
            return current;
        });
    }, [rombel, sourceDateTimestamp]);

    const onSubmit = useCallback(async ()=>{
        const mergeData = {...settingRaportDefault,...settingRaport, titimangsa_raport: titimangsa, rombel};
        const dto = DtoSettingRaport.toSheet(mergeData);
        toast.promise(
            actions.update(dto), {
                loading:'Sedang mengirimkankdan data',
                success:(dataRespon)=>{
                    const {success, data, detailResponse} = dataRespon;
                    DispatchingResponseToStore(success, data as unknown as SettingRaportSheetType[], detailResponse!, rombel );
                    
                    return 'Berhasil menyimpan data';
                },
                error:(err)=>err
            }
        )

    },[settingRaport, settingRaportDefault, actions, rombel, titimangsa])

    return (
        <div className="p-1 h-dvh">
            <h3 className="text-2xl mb-0 text-center font-extrabold uppercase">Setting Titimangsa Raport</h3>
            <h3 className="text-xl mb-0 text-center font-extrabold uppercase">{tapel} Semester {semester}</h3>
            <h3 className="text-xl mb-7 text-center font-extrabold uppercase">kelas {rombel}</h3>
            <div className="relative w-full md:w-10/12 border rounded-2xl mx-auto bg-sky-100 shadow-2xs shadow-purple-300">
                <BadgeSourceSetting isFromServer={isFromServer} className='absolute -top-1 left-0'/>
                <div className="text-3xl font-bold text-center p-2">
                    { titimangsa ? titimangsa.toLocaleDateString('id-ID', {dateStyle:'full'})
                        : (
                            '-'
                        )
                    }
                </div>
                <CalendarPicker
                            id="titimangsa_raport"
                            label="Atur Titimangsa Raport"
                            className="w-1/2 border rounded-2xl my-3 shadow-md shadow-purple-300 mx-auto"
                            currentDate={titimangsa}
                            handleChangeDate={handleDate}
                            isLimited={false}
                            
                            />
                            {
                                aksesSimpan.editable && <ButtonSaveAwesome 
                                    disabled={state.isSubmitting}
                                    labelButton='Simpan' 
                                    className='px-4 py-0 mt-4 mb-3 mx-auto'
                                    onClick={onSubmit}
                                    >
                                    {
                                        state.isSubmitting && (<Loader size={12} className="animate-spin self-center"/>)
                                    }
                                </ButtonSaveAwesome>

                            }
            </div>
        </div>
    )
}