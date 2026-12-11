import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif"
import type { MapelWithNilaiRaportRombel } from "~/domain/raport/RekapRaportAsal"
import type { jp_mapelApp } from "~/types/mapel/jp_mapel"
import type { DeskripsiRaportAppType, NilaiRaportAppType, NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type"
import type { SettingRaportAppType } from "~/types/raport/setting-raport-type"
import TableOlahDeskripsi from "./comp-olah-deskripsi/tabel-olah-deskripsi";
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import type { TypeStrukturRefrenceDescription } from "~/domain/raport/types/TypeStrukturRefrenceDescription";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group"
import { Label } from "~/components/ui/label"
import { SelectionNavigator } from "~/components/selects/selection-navigator"
import { getSessionApp } from "~/infrastructures/session-storage/app-session"
import type{ UserPtk } from "~/types"
import type { ormKurikulumInterface } from "~/types/kurikulum/kurikulum-type"
import { createProviderKompetensiDeskripsi, type ProviderKompetensi } from "~/domain/raport/types/olah-deskripsi/provider-kompetensi-deskripsi"
import RefrensiDeskripsiOlehTagihan from "./comp-olah-deskripsi/refrensi-deskripsi-oleh-tagihan"
import type { DataSettingOlahDeskripsiType } from "~/domain/raport/types/olah-deskripsi/setting-olah-deskripsi"
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type"
import { useImmer } from "use-immer"
import ButtonSaveAwesome from "~/components/button-awesome/save-button"
import { isEqualArrayObject, isEqualValue } from "~/lib/isEqualArrayObject"
import BadgeSourceSetting from "./comp/badge-source-setting"
import DtoNilaiDeskripsiRaport from "~/dtos/dto-nilai-deskripsi-raport"
import { useCrudNilaiRaport } from "~/controllers/raport/crud/crud-nilai-raport"
import { Loader } from "lucide-react";
import {toast} from 'sonner';
import DispatchingResponseToStore from "~/lib/dispatching-response-to-store"
import { keySpreadSheetNilaiRaportSiap } from "~/domain/raport/types/olah-deskripsi/key-mapel-sheet-nilai-raport"
import { ShowToasterError } from "~/lib/toaster"
import DataSettingOlahDeskripsiTypeBuilder, { type RaportSiapDeskripsiIndex } from "~/domain/raport/types/olah-deskripsi/data-olah-deskripsi-builder"
import { useCrudSettingRaport } from "~/controllers/raport/crud/crud-setting-raport"
import type { SettingRaportSheetType } from "~/types/raport/setting-raport-type"
import { useSettingRaportDefault } from "~/domain/raport/value-default/setting-raport-default"
import { schemaNilaiRaport } from "~/domain/enloaded/schema-sheet/schema-sheet-nilai-raport"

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
    const {actions, state} = useCrudNilaiRaport()
    const {actions: settingActions, state: settingState} = useCrudSettingRaport()
    const user = getSessionApp<UserPtk>();
    const isGuruMapel = user?.jabatan === 'Guru Mapel';
    const intialKodeMapel = isGuruMapel ? user.kode_mapel_ampu : 'PKN';
    const initialMapel = mapelRaport.find(s=>s.kode === intialKodeMapel);
    const initialKompetensiSelected = setting?.refrensi_deskripsi_mapel?.find(s=>s.kode_mapel === intialKodeMapel)?.kompetensi ?? 'tp';
    // const initialRaportAsal = raportAsal.find(s=>s.mapel.kode === intialKodeMapel);
    const initialOptionsControl = isGuruMapel ? mapelRaport.filter(s=>s.kode === intialKodeMapel): mapelRaport;
    const [mapel, setMapel] = useState<jp_mapelApp|null>(initialMapel||null);
    
    const [kompetensiSelected, setKompetensiSelected] = useState<TypeStrukturRefrenceDescription>(initialKompetensiSelected);

    const defaultSetting = useSettingRaportDefault();
    const [updateSetting, setUpdateSetting] = useState<Pick<SettingRaportAppType,"idbaris"|"rombel"|"refrensi_deskripsi_mapel">>(
        () => setting ?? defaultSetting
    );
    const lastSavedSettingReferences = useRef(setting?.refrensi_deskripsi_mapel ?? []);
    const hasUserChangedSetting = useRef(false);
    const inFlightSettingSave = useRef<string | null>(null);
    const failedSettingSave = useRef<string | null>(null);

    const mapelRaportByKode = useMemo(() => {
        const byKode = new Map<string, jp_mapelApp>();
        for (const item of mapelRaport) {
            if (!byKode.has(item.kode)) byKode.set(item.kode, item);
        }
        return byKode;
    }, [mapelRaport]);

    const siswaById = useMemo(() => {
        const byId = new Map<number, SiswaWithValidation>();
        for (const item of siswa) {
            if (!byId.has(item.data.id)) byId.set(item.data.id, item);
        }
        return byId;
    }, [siswa]);

    const raportSiapBySiswaId = useMemo(() => {
        const bySiswaId = new Map<number, RaportSiapDeskripsiIndex>();
        for (const raportSiswa of raportSiap) {
            if (bySiswaId.has(raportSiswa.idsiswa)) continue;

            const deskripsiByKode = new Map<string, DeskripsiRaportAppType>();
            for (const deskripsi of raportSiswa.dataDeskripsi ?? []) {
                if (!deskripsiByKode.has(deskripsi.kode)) {
                    deskripsiByKode.set(deskripsi.kode, deskripsi);
                }
            }

            bySiswaId.set(raportSiswa.idsiswa, {
                idbaris: raportSiswa.idbaris,
                deskripsiByKode,
            });
        }
        return bySiswaId;
    }, [raportSiap]);

    const selectedMapel = mapel ? mapelRaportByKode.get(mapel.kode) : undefined;

    useEffect(() => {
        if (!setting) return;

        const savedReferences = setting.refrensi_deskripsi_mapel ?? [];
        lastSavedSettingReferences.current = savedReferences;
        if (hasUserChangedSetting.current) return;

        setUpdateSetting(current => {
            if (
                current.idbaris === setting.idbaris &&
                isEqualValue(current.refrensi_deskripsi_mapel ?? [], savedReferences)
            ) {
                return current;
            }

            return {
                idbaris: setting.idbaris,
                rombel: setting.rombel ?? rombel,
                refrensi_deskripsi_mapel: setting.refrensi_deskripsi_mapel,
            };
        });
    }, [setting]);

    useEffect(()=>{
        if(!mapel) return;
        const kompetensiSettingSelectected = setting?.refrensi_deskripsi_mapel?.find(s=>s.kode_mapel === mapel?.kode)?.kompetensi ?? 'tp';;
        const kompetensiSettterSelected = updateSetting.refrensi_deskripsi_mapel?.find(s=>s.kode_mapel === mapel?.kode)?.kompetensi ;
        
        if(kompetensiSettingSelectected !== kompetensiSettterSelected){
            setKompetensiSelected(kompetensiSettingSelectected)
        }
        // setKompetensiSelected(kompetensiSettingSelectected);
    },[updateSetting, setting,  mapel?.kode]);
    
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

    useEffect(() => {
        const refrensiDeskripsiMapel = updateSetting.refrensi_deskripsi_mapel ?? [];
        if (!hasUserChangedSetting.current) return;
        if (isEqualValue(refrensiDeskripsiMapel, lastSavedSettingReferences.current)) return;
        if (settingState.isSubmitting) return;

        const payload = {
            idbaris: updateSetting.idbaris,
            rombel,
            refrensi_deskripsi_mapel: JSON.stringify(refrensiDeskripsiMapel),
        };
        const payloadKey = JSON.stringify(payload);
        if (inFlightSettingSave.current || failedSettingSave.current === payloadKey) return;

        inFlightSettingSave.current = payloadKey;
        const request = settingActions.update(payload).then(async response => {
            if (!response.success) {
                throw new Error("Gagal menyimpan referensi deskripsi raport.");
            }

            const {data, detailResponse} = response;
            if (!data || !detailResponse) {
                throw new Error("Respons penyimpanan setting raport tidak lengkap.");
            }
            const savedRows = Array.isArray(data) ? data : [data];
            const savedSetting = savedRows.find(row => row.rombel === rombel) ?? savedRows[0];
            if (!savedSetting) {
                throw new Error("Respons penyimpanan tidak mengembalikan baris setting raport.");
            }

            await DispatchingResponseToStore(
                response.success,
                savedRows as SettingRaportSheetType[],
                detailResponse,
                rombel,
            );
            lastSavedSettingReferences.current = refrensiDeskripsiMapel;
            setUpdateSetting(current => current.idbaris === savedSetting.idbaris
                ? current
                : {...current, idbaris: savedSetting.idbaris});
            failedSettingSave.current = null;
            return response;
        }).catch(error => {
            failedSettingSave.current = payloadKey;
            throw error;
        }).finally(() => {
            if (inFlightSettingSave.current === payloadKey) {
                inFlightSettingSave.current = null;
            }
        });

        toast.promise(request, {
            loading: "Sedang menyimpan referensi deskripsi raport",
            success: "Referensi deskripsi raport berhasil disimpan",
            error: error => `Gagal menyimpan referensi deskripsi raport: ${String(error)}`,
        });
    }, [updateSetting, settingState.isSubmitting, settingActions, rombel]);
    
    const sourceRaportAsal = useMemo(()=>{
        if(!selectedMapel) return;
        return createProviderKompetensiDeskripsi(raportAsal,selectedMapel, kurikulum,kompetensiSelected,  settingPredikat)
    }, [selectedMapel, raportAsal,kompetensiSelected, kurikulum,  settingPredikat,createProviderKompetensiDeskripsi]);

    
    const initialUpdateRaport:DataSettingOlahDeskripsiType[] = useMemo(()=>{
        return DataSettingOlahDeskripsiTypeBuilder.build(
            mapelRaportByKode,
            siswaById,
            raportSiapBySiswaId,
            kompetensiSelected,
            selectedMapel?.kode,
            sourceRaportAsal,
        );
    }, [mapelRaportByKode, siswaById, raportSiapBySiswaId, kompetensiSelected, selectedMapel, sourceRaportAsal]);

    const [updateDeskripsi, setUpdateDeskripsi] = useImmer<DataSettingOlahDeskripsiType[]>(initialUpdateRaport)

    useEffect(()=>{
        setUpdateDeskripsi(initialUpdateRaport)
    }, [initialUpdateRaport])
    
    
    const statusSaveServer  =  !updateDeskripsi.every(s=>s.idbaris === 0)  && 
                            isEqualArrayObject(initialUpdateRaport, updateDeskripsi)  && updateDeskripsi.every(s=>s.deskripsiExist)
    const  onSubmit  =  useCallback(async()=> {
        if(!mapel) return;
        const konfirmasi = confirm('Anda yakin akan menyimpan deskripsi ini?');
        if(!konfirmasi){
            ShowToasterError('Membatalkan pengupdate-an');
            return;
        }
        const dto= DtoNilaiDeskripsiRaport.arrayFromOlahDeskripsiToNilaiRaportSheetType(updateDeskripsi);
        const typeDeskripdi = keySpreadSheetNilaiRaportSiap(mapel?.kode ?? '')
        const schema= {
            idbaris:'number',
            idsiswa: 'number',
            [typeDeskripdi.mapel_kdmaks]: 'number',
            [typeDeskripdi.mapel_kdmin]: 'number',
            [typeDeskripdi.mapel_predikat_kdmaks]: 'text',
            [typeDeskripdi.mapel_predikat_kdmin]: 'text',
            [typeDeskripdi.mapel_deskripsi_kdmaks]: 'text',
            [typeDeskripdi.mapel_deskripsi_kdmin]: 'text',
            [typeDeskripdi.mapel_predikat]: 'text',
            [typeDeskripdi.mapel_deskripsi]: 'text',
        }
        toast.promise(
            actions.update({data:dto, rombel, schema:schemaNilaiRaport}),{
                loading:'Sedang mengupdate deskripsi mapel '+ mapel?.nama_mapel,
                success:(dataRespon)=>{
                    if(!dataRespon.success){
                        console.log({dataRespon})
                        return 'Gagal mengupdate data, lihat pesan error di console'
                    }
                    const {success, data, detailResponse} = dataRespon;
                    DispatchingResponseToStore(success, data as NilaiRaportSheetType[], detailResponse!)
                    return 'Berhasil mengupdate';
                }
            }
        )
        
        
    },[updateDeskripsi]);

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
                    disabled={state.isSubmitting}
                    value={kompetensiSelected}
                    onValueChange={(value)=>{
                        hasUserChangedSetting.current = true;
                        failedSettingSave.current = null;
                        setKompetensiSelected(value as TypeStrukturRefrenceDescription);
                    }}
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
                        onValueChange={(value)=>{
                            // hasUserChangedSetting.current = true;
                            // failedSettingSave.current = null;
                            setMapel(value);
                        }}
                        className="w-full"
                        placeholder="Pilih Mapel"

                    />
                </div>
                <div className="w-full flex justify-center flex-row">
                     <ButtonSaveAwesome disabled={state.isSubmitting} className="px-4 py-0" labelButton="Simpan" onClick={onSubmit}>
                        {
                            state.isSubmitting && <Loader size={8} className="animate-spin"/>
                        }
                     </ButtonSaveAwesome>
                </div>
            </div>
        </div>
    )
}