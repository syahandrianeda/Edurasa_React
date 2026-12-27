import { useEffect, useMemo } from "react";
import { SelectField } from "~/components/fields/fields";
import type { TabsConfigProps } from "~/components/tabs/generate-tabs";
import { TabConfigKopTtd } from "~/components/toolbars/config-default-toolbar";
import { Field } from "~/components/ui/field";
import { setFokusMapel } from "~/context-reduct/global-state/kurikulum/fokus-mapel-slice";
import { useAppDispatch, useAppSelector } from "~/context-reduct/hook";
import { MapelRaportCurrentRombel } from "~/context-reduct/selectores/mapel-rombel-selector";
import { KoleksiMapel } from "~/domain/mapel/koleksi-mapel";
import type { InterfaceMapel } from "~/types/mapel/mapel";
import RadioChooseFormatKategoriAssesmen from "./RadioChooseFormatKategirAssesmen";
import RadioChooseFokusStrukturKurikulum from "./RadioChooseFokusStrukturKurikulum";

export const ConfigToolbarKategoriAssesmen:TabsConfigProps =  {
        defaultValue:"tab1",
        tabList:[
            {
                value: 'tab1',
                label: 'Info'
            },
            ...TabConfigKopTtd.tabList
        ],
        contentList:[
            {
                value:'tab1',
                element:<TabSelectMapelApp/>
            },
            ...TabConfigKopTtd.contentList
        ]
}

function TabSelectMapelApp(){
    const fokusMapel = useAppSelector(state=>state.fokusMapel.data);
    const disabled =  useAppSelector(state=>state.fokusMapel.disabled);
    const user = useAppSelector(state=>state.auth.user);
    const mapelSelector = useAppSelector(MapelRaportCurrentRombel);
    
    const mapelRombel = useMemo(()=>{
        return mapelSelector.data?.map(m=>m.source);
    },[mapelSelector])
    const dispatch = useAppDispatch();
    const handleChangeMapel = (e:React.ChangeEvent<HTMLSelectElement>)=>{
        // const fokus = KoleksiMapel.find(s=>s.kode === e.currentTarget.value) as InterfaceMapel;
        const fokus = mapelRombel?.find(s=>s.kode === e.currentTarget.value) as InterfaceMapel;
        
        dispatch(setFokusMapel({
            data:fokus,
            disabled,
            name:'fokusMapel',
            loaded:true
            // user?.roles !== "Guru Mapel"?true:false
        }))
    }
    useEffect(()=>{
        const fokus = user?.roles === 'Guru Mapel'?KoleksiMapel.find(s=>s.kode === user?.kode_mapel_ampu) as InterfaceMapel:KoleksiMapel.find(s=>s.kode === 'PKN') as InterfaceMapel;
        
        dispatch(setFokusMapel({
            data:fokus,
            disabled,
            name:'fokusMapel',
            loaded:true
            // user?.roles !== "Guru Mapel"?true:false
        }))
    },[user,KoleksiMapel])
    return (
        <div className="bg-linear-to-br md:px-2 from-sky-300 to-sky-200 dark:from-sky-700 dark:to-sky-600 mt-5 grid grid-cols-1 md:grid-cols-3">
            <div className="w-11/12 mx-auto ">
                <Field className="rounded relative">
                    <SelectField 
                        id="selectMapel"
                        name="selectMapel"
                        labelSelect="Pilih Mata Pelajaran"
                        value={fokusMapel.kode}
                        onChange={handleChangeMapel}
                        disabled={user?.roles === 'Guru Mapel'}
                        className="dark:shadow-sky-300 dark:shadow-md"
                        >
                            {
                                mapelRombel?.map(({id,nama,kode})=>
                                    <option key={id} value={kode}>{nama}</option>
                                )
                            }
                        </SelectField>
                </Field>
                <div className="bg-linear-to-br from-sky-300 to-sky-200 dark:from-sky-700 dark:to-sky-600  relative mt-4 col-span-2">
                    <div className="absolute text-xs ps-1 pe-4 bg-sky-200 dark:bg-sky-500 border-t rounded-se-2xl -top-3 left-1">Tipe Nilai</div>
                    <RadioChooseFokusStrukturKurikulum classNames=" dark:bg-sky-500"/>
                </div>
            </div>
            <div className="bg-sky-100 relative mt-4 col-span-2">
                <div className="absolute text-xs ps-1 pe-4 bg-sky-50  dark:bg-sky-500 border-t rounded-se-2xl -top-4">Sumber Data</div>
            <RadioChooseFormatKategoriAssesmen/>

            </div>
        </div>
    )
}

