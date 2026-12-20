import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import DtoKokurikulerData from "~/dtos/dto-kokurikuler-data";
import { ProfilLulusanSheetTypeSelector } from "./orphan-profil-lulusan-selector";
import { KokurikulerKegiatanSheetTypeSelector } from "./kokurikuler-kegiatan-app-type-selector";
import mainKokurikulerTema from "~/domain/kokurikuller/main-kokurikuler-tema";
import { mapperKegiatanInDataKokurikuler } from "~/domain/kokurikuller/mapper-kegiatan-in-data-kokurikuler";
import type { DataRekapKokurikuler, DataTemaSubtemaDanKegiatanKokurikulerType } from "~/domain/kokurikuller/DataTemaSubtemaDanKegiatanType";
import buildProfilLulusanApp from "~/domain/kokurikuller/build-profil-lulusan-app";
import KelompoKokurikulerBuilder from "~/domain/kokurikuller/kelompok-kokurikuler-builder";
import type { UserFriends } from "~/types";
import DtoKelompokokurikuler from "~/dtos/dto-kokurikuler-kelompok-kokurikuler";
import getOrCreateMap from "~/lib/getOrCreateMapper";
import type { DataKegiatanPadaJenisKegiatan, KoleksiTemaKokurikuler } from "~/domain/kokurikuller/koleksi-kokurikuler-sekolah";
import { DataSiswaAktifRombel } from "./data-siswa-aktif";
import type { CapaianProfilLulusanKokurikulerSiswa, DataNilaiKokurikulerSiswa, DataPenilaianKokurikulerType } from "~/types/kokurikuler/data-penilaian-kokurikuler";
import { RaportKokurikulerCurrentRombelSelector } from "./raport-kokurikuler-selector";
import type { JsonDataNilaiRaportKokurikuler } from "~/types/kokurikuler/raport-kokurikuler-sheet-type";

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
                                const user = user_id === 27? {name:'Admin', id:27} as UserFriends :userSelector.find(s => s.id === user_id);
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
        });//.sort((a,b)=>Math.min(...b.dataSubtema.map(n=>n.subtema_id))-Math.min(...a.dataSubtema.map(n=>n.subtema_id)));
        // const result:DataKokurikulerType[] = []
        return tema_subtema
    }
)

export const KelompokKokurikulerSelector = createSelector(
    [
        (state:RootState)=>state.kelompokKokurikuler.data
    ],
    (dto)=>DtoKelompokokurikuler.arrayFromSheet(dto)
)

export const SettingKokurikulerSelector = createSelector(
    [
         DataKokurikulerAppTypeSelector ,
         ProfilLulusanSheetTypeSelector,
         (state:RootState)=>state.auth.user?.friends,
         KelompokKokurikulerSelector
    ],
    (kokurikuler, profil_lulusan, friends, memberKegiatan):KoleksiTemaKokurikuler[]=>{
        if(!friends) return [];
        // (parameter) memberKegiatan: KelompokKokurikulerAppType[]
        
        const mapperIdKegiatan = new Map<number, {member_rombel:string[]} >();
        for(const kelompokId of memberKegiatan){
            const {idbaris, rombel, kokurikuler_kegiatan_id} = kelompokId;
            for(const id of kokurikuler_kegiatan_id){
                const currentId = getOrCreateMap(mapperIdKegiatan, id, ()=>(
                    {
                        member_rombel:[]
                    }
                ));
                currentId.member_rombel.push(rombel)
            }
        }
        const sorted = [...kokurikuler.sort((a,b)=>a.idbaris_kegiatan - b.idbaris_kegiatan)]
        const result =  KelompoKokurikulerBuilder.builldFromDataKokulerWithProfilLulusan(sorted, profil_lulusan,friends);
        return result.map(m=>{
            const {tema, dataSubTema} = m
            const dataSubTemaRefactor = dataSubTema.map(st=>{
                const {subtema, tema, data_kokurikuler_id, data_jenis_kegiatan}=st
                const data_jenis_kegiatan_refaktor = data_jenis_kegiatan.map(jk=>{
                    const {jenis_kegiatan, data_kegiatan} = jk;
                    const data_kegiatan_refaktor = data_kegiatan.map(kg=>{
                        const {idbaris_kegiatan} = kg;
                        /**
                         */
                        const member_rombel =  mapperIdKegiatan.get(idbaris_kegiatan)?.member_rombel ?? []
                        return {
                            ...kg,
                            member_rombel
                        }
                    })
                    return {
                        ...jk,
                        data_kegiatan:data_kegiatan_refaktor
                    }
                })
                return {
                    ...st,
                    data_jenis_kegiatan: data_jenis_kegiatan_refaktor,
                }
            })
            return {
                ...m,
                dataSubTema: dataSubTemaRefactor
            }
        })
    }
)

export const RekapKokurikuler = createSelector(
    [
         KelompokKokurikulerSelector,
        SettingKokurikulerSelector,
    ],
    (sheetKelompokKokurikuler, setting):DataRekapKokurikuler[]=>{
        
        
        return sheetKelompokKokurikuler.map(kelompok=>{
            const {rombel} = kelompok;
            const data = setting.filter(s=>s.dataSubTema.some(t=>t.data_jenis_kegiatan.some(u=>u.data_kegiatan.some(v=>v.member_rombel.includes(rombel))))).map(m=>{
                        const {tema, dataSubTema} = m
                        const dataSubTemaRefactor = dataSubTema.filter(s=>s.data_jenis_kegiatan.some(t=>t.data_kegiatan.some(u=>u.member_rombel.includes(rombel)))).map(st=>{
                            const {subtema, tema, data_kokurikuler_id, data_jenis_kegiatan}=st
                            const data_jenis_kegiatan_refaktor = data_jenis_kegiatan.map(jk=>{
                                const {jenis_kegiatan, data_kegiatan} = jk;
                                const data_kegiatan_refaktor = data_kegiatan
                                    .filter(kg=>kg.member_rombel.includes(rombel))
                                    .map(kg=>({
                                        ...kg,
                                        member_rombel: kg.member_rombel
                                    }))
                                return {
                                    ...jk,
                                    data_kegiatan:data_kegiatan_refaktor
                                }
                            })
                            return {
                                ...st,
                                data_jenis_kegiatan: data_jenis_kegiatan_refaktor,
                            }
                        })
                        return {
                            ...m,
                            dataSubTema: dataSubTemaRefactor
                        }
                    })
            return {
                ...kelompok,
                data

            }
        }).sort((a,b)=>a.rombel.localeCompare(b.rombel))
    }
)

export const DataPenilalianKokurikulerRombelSelector = createSelector(
    [
        RekapKokurikuler,
        DataSiswaAktifRombel,
        RaportKokurikulerCurrentRombelSelector,
        (state:RootState)=>state.fokusRombel.value
    ],
    (rekap, dataSiswa, nilaiRaportKokurikuler, rombel):DataPenilaianKokurikulerType[]=>{
        //DataRekapKokurikuler
        if(!rombel ) return [];
        const dataTema= rekap.find(s=>s.rombel === rombel)?.data?.at(0)
        if(!dataTema) return [];
        
        /** mapper nilai raport kokurikuler */
        const currentNilaiMapper = new Map<number, 
                                            {
                                                idbaris:number, 
                                                deskripsi_raport_kokurikuler:string,
                                                kegiatan: Map<number,
                                                    {
                                                        dataNilaiRaport:JsonDataNilaiRaportKokurikuler
                                                    }>
                                            }>();
        for(const siswa of nilaiRaportKokurikuler){
            const currentSiswaMapper = getOrCreateMap(currentNilaiMapper, siswa.siswa_id, ()=>({
                idbaris: siswa.idbaris,
                deskripsi_raport_kokurikuler: siswa.deskripsi_raport_kokurikuler,
                kegiatan: new Map()
            }))
            for(const nilaiKegiatan of siswa.json_data_nilai){
                    getOrCreateMap(currentSiswaMapper.kegiatan, nilaiKegiatan.kegiatan_id, ()=>(
                        {
                            dataNilaiRaport: nilaiKegiatan
                        }
                    ));
            }
        }

        const currentDataTama = new Map<number, DataKegiatanPadaJenisKegiatan>() ;
        //RaportKokurikuleAppType[]
        for(const subtema of dataTema.dataSubTema){
            const {data_jenis_kegiatan, tema, subtema_id} = subtema;
            for(const jenis_kegiatan of data_jenis_kegiatan){
                const {data_kegiatan, jenis_kegiatan:nama_jenis_kkegiatan} = jenis_kegiatan;
                for(const kegiatan of data_kegiatan){
                    const {idbaris_kegiatan, nama_kegiatan, tujuan_akhir_kegiatan, jenis_kegiatan:nama_jenis_kegiatan_inGroup} = kegiatan;
                    // const currentIdbaris = 
                    getOrCreateMap(currentDataTama, idbaris_kegiatan, ()=>kegiatan);
                    // currentIdbaris.push(kegiatan);
                }
            }
        }
        
        return dataSiswa.map(siswa=>{
            const currentNilaiSiswa = currentNilaiMapper.get(siswa.id);
            const test = [...currentDataTama.values()]
            const dataNilai: DataNilaiKokurikulerSiswa[] = [...currentDataTama.values()].map(kegiatan=>{
                const {idbaris_kegiatan, jenis_kegiatan, nama_kegiatan, tujuan_akhir_kegiatan,  data_profil_lulusan, data_profil_lulusan_sheet} = kegiatan;
                /**
                 *  profil_lulusan_id:number,
                     dimensi: string, 
                     subdimens: string,
                     predikat: PredikatCapaianType|null
                 */
                const curruntCapaianSiswaMapper = currentNilaiSiswa?.kegiatan.get(idbaris_kegiatan)?.dataNilaiRaport;
                
                const capaian_profil_lulusan: CapaianProfilLulusanKokurikulerSiswa[] = data_profil_lulusan_sheet.map(pf=>{
                    // const currentNilaiPredikatCapaian = curruntCapaianSiswaMapper?.capaian_profil_lulusan?.profil_lulusan_id === pf.idbaris;
                    const currentNilaiPredikatCapaian = curruntCapaianSiswaMapper?.profil_lulusan_id === pf.idbaris;
                   
                    if(currentNilaiPredikatCapaian){
                        
                        return {
                            profil_lulusan_id: curruntCapaianSiswaMapper.profil_lulusan_id,
                            dimensi:pf.dimensi,
                            subdimens:pf.subdimensi,
                            predikat: curruntCapaianSiswaMapper.capaian_profil_lulusan ?? null,
    
                        }
                    }
                    return {
                            profil_lulusan_id:pf.idbaris,
                            dimensi:pf.dimensi,
                            subdimens:pf.subdimensi,
                            predikat:null,
    
                        }



                })
                return {
                    idbaris_kegiatan,
                    jenis_kegiatan,
                    nama_kegiatan,
                    tujuan_akhir_kegiatan,
                    capaian_profil_lulusan
                    // capaian_profil_lulusan:[]
                }
            });

            return {
                idbaris: currentNilaiSiswa?.idbaris ?? 0,
                siswa,
                dataNilai,
                deskripsi_raport_kokurikuler:currentNilaiSiswa?.deskripsi_raport_kokurikuler ?? ''
            }

        })
        
    }
)

export const KelompokKokurikulerERaportSelector = createSelector(
    [
        SettingKokurikulerSelector,
    ],
    (setting ):KoleksiTemaKokurikuler[]=>{
        return  setting.map(set=>{
            const dataSubTema = set.dataSubTema.map(st=>{
                const data_jenis_kegiatan = st.data_jenis_kegiatan.map(djk=>{
                    const data_kegiatan= djk.data_kegiatan.filter(s=>s.member_rombel.length > 0)
                    return {
                        ...djk,
                        data_kegiatan
                    }
                })
                return {
                    ...st,
                    data_jenis_kegiatan
                }
            })
            return {
                ...set,
                dataSubTema
            }
        })
    }
)



