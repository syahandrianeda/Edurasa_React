import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import DtoKokurikulerData from "~/dtos/dto-kokurikuler-data";
import { ProfilLulusanSheetTypeSelector } from "./orphan-profil-lulusan-selector";
import { KokurikulerKegiatanSheetTypeSelector } from "./kokurikuler-kegiatan-app-type-selector";
import mainKokurikulerTema from "~/domain/kokurikuller/main-kokurikuler-tema";
import type { DataKokurikulerAppType } from "~/types/kokurikuler/data-kokurikuler-sheet-type";
import { mapperKegiatanInDataKokurikuler } from "~/domain/kokurikuller/mapper-kegiatan-in-data-kokurikuler";
import type { DataTemaSubtemaDanKegiatanKokurikulerType } from "~/domain/kokurikuller/DataTemaSubtemaDanKegiatanType";
import buildProfilLulusanApp from "~/domain/kokurikuller/build-profil-lulusan-app";

export const PureDataKokurikuler = (state:RootState)=>state.kokurikulerData.data;

export const DataKokurikulerSheetSelector = createSelector(
    [
        PureDataKokurikuler
    ],
    (data)=> DtoKokurikulerData.arrayFromSheetToDataKokurikulerSheetType(data)
)

export const DataKokurikulerAppTypeSelector = createSelector(
    [
        PureDataKokurikuler
    ],
    (data)=> DtoKokurikulerData.arrayFromSheeetToDataKokurikulerAppType(data)
)

export const DataKokurikulerSelector = createSelector(
    [
        DataKokurikulerAppTypeSelector,
        KokurikulerKegiatanSheetTypeSelector,
        ProfilLulusanSheetTypeSelector,
        (state:RootState)=> state.auth.user,
        (state:RootState)=>state.fokusRombel.value
    ],
    (dataKokulerApp, kokurikuler_kegiatan, profil_lulusan, userSelectorUser, rombel):DataTemaSubtemaDanKegiatanKokurikulerType[]=> {
        if(!rombel || !userSelectorUser) return [];
        const userSelector = userSelectorUser.friends;

        const mapping_kegitan_dataKoku = mapperKegiatanInDataKokurikuler(dataKokulerApp);
        const mappingProfilLulusan = new Map<number, (typeof profil_lulusan)[number]>(
            profil_lulusan.map(pl => [pl.idbaris, pl])
        );
        
        const kokurikulerKegiatanData =  mainKokurikulerTema(kokurikuler_kegiatan);
        const tema_subtema:DataTemaSubtemaDanKegiatanKokurikulerType[]= kokurikulerKegiatanData.map(m=>{
            const {tema, dataSubtema} = m
            const refactorDataSubtema = dataSubtema.map(itemSubtema=>{
                const {jenis_kegiatan:sourceJenisKegiatan, ...other} = itemSubtema;
                const jenis_kegiatanMap = sourceJenisKegiatan.map(itemJenisKegiatan=>{
                    const {jenis_kegiatan, dataKegiatan:sourceDataKegiatan} = itemJenisKegiatan
                    const dataKegiatan = sourceDataKegiatan.map(itemDataKegiatan=>{
                        const { idbaris, profil_lulusan, ...other} = itemDataKegiatan
                        const sheetKegiatan = mapping_kegitan_dataKoku.get(idbaris);
                        const profil_lulusan_id = sheetKegiatan?.profil_lulusan.flatMap(mp=>mp.profil_lulusan_id) ?? [];
                        const profilLulusanMateriSheet = profil_lulusan_id.map(pf=>mappingProfilLulusan.get(pf)!) ?? [];
                        const profilLulusanMateri = buildProfilLulusanApp(profilLulusanMateriSheet)
                        
                        const profil_lulusan_byUser = sheetKegiatan
                            ? [...sheetKegiatan.profil_lulusan_user.entries()].map(([user_id, profilByUser]) => {
                                const user = user_id === 27? userSelectorUser :userSelector.find(s => s.id === user_id);
                                const subdimensi_id = profilByUser.flatMap(item => item.profil_lulusan_id)
                                const profil_lulusan_userSheet = subdimensi_id
                                    .map(id => mappingProfilLulusan.get(id)!)
                                    ?? [];
                                const profil_lulusan_user = buildProfilLulusanApp(profil_lulusan_userSheet);

                                const data_kokurikuler_id = profilByUser.find(s=>s.idbaris_kegiatan === idbaris && s.user_id === user_id )?.idbaris ?? null
                                
                                return {
                                    user,
                                    subdimensi_id,
                                    data_kokurikuler_id,
                                    profil_lulusan_user
                                };
                            })
                            : [];
                        // const profilLuusanByUer = sheetKegiatan?.map(pu=>[pu.user_id, pu.profil_lulusan_id])
                        // const defineProfilLulusanFromArrayIdProfil = sheetKegiatan?.flatMap(kegiatanDataKokurikuler=> kegiatanDataKokurikuler.profil_lulusan_id).map(id=> mappingProfilLulusan.get(id)!).filter(Boolean) ?? [];
                        // const profil_lulusan_data = buildProfilLulusanApp(defineProfilLulusanFromArrayIdProfil)
                        return {
                            ...itemDataKegiatan,
                            profil_lulusan:profilLulusanMateri,
                            profil_lulusan_byUser,
                            profil_lulusan_id

                        }
                    });

                    return{
                        jenis_kegiatan, 
                        dataKegiatan
                    }
                })

                return {
                    ...other,
                    tema,
                    jenis_kegiatan: jenis_kegiatanMap
                }
            })
            return {
                tema,
                dataSubtema:refactorDataSubtema
            }
        });
        // const result:DataKokurikulerType[] = []
        return tema_subtema
    }
)