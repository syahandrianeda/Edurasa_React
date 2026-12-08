import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif"
import type { MapelWithNilaiRaportRombel } from "~/domain/raport/RekapRaportAsal"
import type { jp_mapelApp } from "~/types/mapel/jp_mapel"
import type { DeskripsiRaportAppType, NilaiKeyMapel, NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type"
import type { RefrensiDeskripsiMapel, SettingRaportAppType } from "~/types/raport/setting-raport-type"
import TableOlahDeskripsi from "./comp-olah-deskripsi/tabel-olah-deskripsi";
import {useEffect, useMemo, useState} from 'react';
import type { TypeStrukturRefrenceDescription } from "~/domain/raport/types/TypeStrukturRefrenceDescription";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group"
import { Label } from "~/components/ui/label"
import { SelectionNavigator } from "~/components/selects/selection-navigator"
import getOrCreateMap from "~/lib/getOrCreateMapper"
import { getSessionApp } from "~/infrastructures/session-storage/app-session"
import type{ UserPtk } from "~/types"
import type { ormKurikulumInterface } from "~/types/kurikulum/kurikulum-type"
import { createProviderKompetensiDeskripsi } from "~/domain/raport/types/olah-deskripsi/provider-kompetensi-deskripsi"
import RefrensiDeskripsiOlehTagihan from "./comp-olah-deskripsi/refrensi-deskripsi-oleh-tagihan"
import type { SiswaType } from "~/types/siswa"
import { functionGetDescriptionString, type DataSettingOlahDeskripsiType, type SettingMapelDeskripsi } from "~/domain/raport/types/olah-deskripsi/setting-olah-deskripsi"
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type"
import { useImmer } from "use-immer"
import ButtonSaveAwesome from "~/components/button-awesome/save-button"
import { isEqualArrayObject } from "~/lib/isEqualArrayObject"
import BadgeSourceSetting from "./comp/badge-source-setting"

type Props = {
    siswa:SiswaWithValidation[],
    raportAsal: MapelWithNilaiRaportRombel[],
    raportSiap: NilaiRaportAppType[],
    mapelRaport: jp_mapelApp[],
    rombel: string
    kurikulum:ormKurikulumInterface[]
    setting?: SettingRaportAppType, 
    settingPredikat: SettingPredikatSheetType[]
}

export default function OlahDeskripsiRaportPage({siswa, rombel, raportAsal, raportSiap, mapelRaport, kurikulum, setting, settingPredikat}:Props){
    const user = getSessionApp<UserPtk>();
    const isGuruMapel = user?.jabatan === 'Guru Mapel';
    const intialKodeMapel = isGuruMapel ? user.kode_mapel_ampu : 'PKN';
    const initialMapel = mapelRaport.find(s=>s.kode === intialKodeMapel);
    const initialKompetensiSelected = setting?.refrensi_deskripsi_mapel?.find(s=>s.kode_mapel === intialKodeMapel)?.kompetensi ?? 'tp';
    // const initialRaportAsal = raportAsal.find(s=>s.mapel.kode === intialKodeMapel);
    const initialOptionsControl = isGuruMapel ? mapelRaport.filter(s=>s.kode === intialKodeMapel): mapelRaport;
    const [mapel, setMapel] = useState<jp_mapelApp|null>(initialMapel||null);
    
    const [kompetensiSelected, setKompetensiSelected] = useState<TypeStrukturRefrenceDescription>(initialKompetensiSelected);

    const [updateSetting, setUpdateSetting] = useState<Pick<SettingRaportAppType,"idbaris"|"refrensi_deskripsi_mapel">>(setting ?? {
        idbaris:0
    });

    useEffect(() => {
        if (!mapel) return;

        setUpdateSetting(current => {
            const refrensiByKode = new Map(
                (current.refrensi_deskripsi_mapel ?? []).map(refrensi => [refrensi.kode_mapel, refrensi])
            );
            refrensiByKode.set(mapel.kode, {
                kode_mapel: mapel.kode,
                mapel_name: mapel.nama_mapel,
                kompetensi: kompetensiSelected
            });

            return {
                ...current,
                refrensi_deskripsi_mapel: Array.from(refrensiByKode.values())
            };
        });
    }, [mapel, kompetensiSelected]);
    
    const sourceRaportAsal = useMemo(()=>{
        if(!mapel) return;
        return createProviderKompetensiDeskripsi(raportAsal,mapel, kurikulum,kompetensiSelected,  settingPredikat)
    }, [mapel, raportAsal,kompetensiSelected, kurikulum,  settingPredikat,createProviderKompetensiDeskripsi]);


    const initialUpdateRaport:DataSettingOlahDeskripsiType[] = useMemo(()=>{
        // if(!mapel) return []
        
        return mapelRaport.find(s=>s.kode === mapel?.kode)?.data_students.map(mapelr=>{
            const findSiswa  = siswa.find(s=>s.data.id === mapelr.id)!
            const {data:dataCurrentSiswa, validation} = findSiswa;
            const foundDeskripsiAsal = sourceRaportAsal?.refrence_descriptionMapper?.get(dataCurrentSiswa.id)
            const foundDataDeskripsiCurrentSiswa = raportSiap.find(s=>s.idsiswa === dataCurrentSiswa.id);//?.dataDeskripsi;
            const dataSiap:SettingMapelDeskripsi = { mapel: mapel||undefined, kompetensi_selected:kompetensiSelected,  ...foundDataDeskripsiCurrentSiswa?.dataDeskripsi?.find(s=>s.kode === mapel?.kode)!} ;
            const deskripsiExist = !(dataSiap?.id_max === null && dataSiap?.id_min == null);
            const kompetensiMaks = foundDeskripsiAsal?.find(s=>s.isMax)
            const kompetensiMin = foundDeskripsiAsal?.find(s=>s.isMin);
            const deskripsi = functionGetDescriptionString(kompetensiMaks?.predikat ?? '',  kompetensiMaks?.description ?? '',  kompetensiMin?.predikat ?? '',kompetensiMin?.description ?? '')
            const hasNoCompetencySelection =
                (dataSiap?.id_max === null || dataSiap?.id_max === undefined) &&
                (dataSiap?.id_min === null || dataSiap?.id_min === undefined);
            const data:SettingMapelDeskripsi = hasNoCompetencySelection ? Object.assign({},dataSiap, {
                id_max: kompetensiMaks?.id ?? null,
                id_min: kompetensiMin?.id ?? null,
                predikat_max: kompetensiMaks?.predikat ?? '',
                predikat_min: kompetensiMin?.predikat ?? '',
                description_max: kompetensiMaks?.description ?? '',
                description_min: kompetensiMin?.description ?? '', 
                deskripsi
                
                
            }): dataSiap;
            

            
            return {
                siswa:findSiswa,
                data,//:foundDataDeskripsiCurrentSiswa
                idbaris: foundDataDeskripsiCurrentSiswa?.idbaris ?? 0,
                foundDeskripsiAsal,
                deskripsiExist,
                getDescriptionRaport:functionGetDescriptionString
            }
        })  ?? [];
    }, [mapelRaport, raportSiap, siswa, kompetensiSelected, mapel, sourceRaportAsal?.refrence_descriptionMapper]);

    const [updateDeskripsi, setUpdateDeskripsi] = useImmer<DataSettingOlahDeskripsiType[]>(initialUpdateRaport)

    useEffect(()=>{
        setUpdateDeskripsi(initialUpdateRaport)
    }, [initialUpdateRaport, setUpdateDeskripsi])
    console.log({initialUpdateRaport, sourceRaportAsal,  raportAsal});
    const   statusSaveServer  =  !updateDeskripsi.every(s=>s.idbaris === 0)  && 
                            isEqualArrayObject(initialUpdateRaport, updateDeskripsi)  && updateDeskripsi.every(s=>s.deskripsiExist)
    const  onSubmit  =  ()=> {

        console.log(updateDeskripsi)
        alert (' Maaf, fitur segera launching')
    }
    return (
        <div className="p-1 relative">
            <BadgeSourceSetting isFromServer={statusSaveServer} className="sticky top-14 z-50"/>
            <div className="h-full mb-7">
                <h3 className="text-2xl mb-0 text-center uppercase font-extrabold">Pengolahan Predikat dan Deskripsi Raport</h3>
                <h3 className="text-xl mb-0 text-center uppercase font-extrabold">Mata Pelajaran {mapel?.nama_mapel ?? '(Silakan Pilih Mapel)'} </h3>
                <h3 className="text-xl mb-7 text-center uppercase font-extrabold">Kelas {rombel}</h3>
                <div className="mb-7">
                    <RefrensiDeskripsiOlehTagihan sourceRaportAsal={sourceRaportAsal}/>
                </div>
                <TableOlahDeskripsi data={updateDeskripsi}  optionDeskripsi ={sourceRaportAsal?.resource_description  ??[]} setData={setUpdateDeskripsi} optionPredikat={settingPredikat}/>
            </div>
            <div className="border print:hidden z-50 sticky bottom-0 flex flex-row justify-evenly items-center rounded-t-xl p-2 bg-linear-to-b from-sky-400 via-rose-200 to-purple-500 gap-2">
                <RadioGroup 
                    value={kompetensiSelected}
                    onValueChange={(value)=>setKompetensiSelected(value as TypeStrukturRefrenceDescription)}
                    className="gap-1 bg-sky-50 w-1/3 rounded-2xl p-1"
                    >
                    <div className="text-[10px] font-bold border-b border-black">Refrensi Deskripsi</div>
                    <div className="flex gap-2">
                        <RadioGroupItem value="atp" id="radio_atp"/>
                        <Label htmlFor="radio_atp" className="text-[10px]">ATP</Label>
                    </div>
                    <div className="flex gap-2">
                        <RadioGroupItem value="tp" id="radio_tp"/>
                        <Label htmlFor="radio_tp" className="text-[10px]">TP</Label>
                    </div>
                    <div className="flex gap-2">
                        <RadioGroupItem value="cp" id="radio_cp"/>
                        <Label htmlFor="radio_cp" className="text-[10px]">CP</Label>
                    </div>
                </RadioGroup>
                <div className="w-full">
                    <SelectionNavigator
                        options={initialOptionsControl ?? []}
                        value={mapel}
                        getValue={(item)=>String(item?.kode ?? ``)}
                        getLabel={(item=>item?.nama_mapel ?? '')}
                        onValueChange={setMapel}
                        className="w-full"
                        placeholder="Pilih Mapel"

                    />
                </div>
                <div className="w-full flex justify-center flex-row">
                     <ButtonSaveAwesome className="px-4 py-0" labelButton="Simpan" onClick={onSubmit}/>
                </div>
            </div>
        </div>
    )
}