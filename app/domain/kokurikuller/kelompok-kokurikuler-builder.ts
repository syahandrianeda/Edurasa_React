import type { DataKokurikulerAppType, DataKokurikulerType } from "~/types/kokurikuler/data-kokurikuler-sheet-type";
import type { ProfilLulusanAppType, ProfilLulusanSheetType } from "~/types/kokurikuler/profil-lulusan-sheet-type";
import type { DataTemaSubtemaDanKegiatanKokurikulerType } from "./DataTemaSubtemaDanKegiatanType";
import type { KokurikulerKegiatanAppType } from "~/types/kokurikuler/kokurikuler-kegiatan-sheet-type";
import type { faseMerdekaType } from "~/types/kurikulum/kurikulum-type";
import getOrCreateMap from "~/lib/getOrCreateMapper";
import buildProfilLulusanApp from "./build-profil-lulusan-app";
import type { DataKegiatanPadaJenisKegiatan, JenisKegiatanSubtemaKokurikuler, KoleksiDataSubTemaKokurikuler, KoleksiTemaKokurikuler, ProfilLulusanByUserInKegiatan } from "./koleksi-kokurikuler-sekolah";
import type { UserFriends } from "~/types";


export default class KelompoKokurikulerBuilder{
    static builldFromDataKokulerWithProfilLulusan (
        // diambil dari sheet `data_kokurikuler`;
        kokurikuler:DataKokurikulerAppType[], 
        profil_lulusan: ProfilLulusanSheetType[],
        user_param: UserFriends[]
    ):KoleksiTemaKokurikuler[]{
       
        const mapper = new Map<string, 
                        {   idbaris:number,
                            dataSubTemaMapper: Map<number, 
                                {
                                    tema:string, subtema: string, fase: faseMerdekaType,
                                    dataJenisKegiatanMapper: Map<string, {
                                        jenis_kegiatan: string,
                                        dataKegiatanMapper: Map<number, 
                                        {
                                            jenis_kegiatan:string,
                                            nama_kegiatan: string,
                                            tujuan_akhir_kegiatan: string,
                                            profil_lulusan_id: number[],
                                            profil_lulusan_mapper: Map<number, {data_kokurikuler_id:number, user:number, profil_lulusan_id:number[]}>
                                        }>

                                    }>,
                                    data_kokurikuler_id:number[]
                                    
                                }>,
                        }>();
        
        const mappingProfilLulusan = new Map<number, (typeof profil_lulusan)[number]>(
            profil_lulusan.map(pl => [pl.idbaris, pl])
        );
       
        for(const itemKokurikuler of kokurikuler){
            const {
                idbaris, 
                idbaris_tema, 
                idbaris_kegiatan, 
                tema, 
                subtema, 
                fase,
                jenis_kegiatan,
                nama_kegiatan, 
                tujuan_akhir_kegiatan, 
                profil_lulusan_id, 
                user_id, 
            } = itemKokurikuler;

            const currentTema = getOrCreateMap(mapper, tema, ()=>({
                data_kokurikuler_id:[],
                idbaris,
                dataSubTemaMapper: new Map<number, 
                                {
                                    tema:string, subtema: string, fase: faseMerdekaType,
                                    dataJenisKegiatanMapper: Map<string, {
                                        jenis_kegiatan: string,
                                        dataKegiatanMapper: Map<number, 
                                        {
                                            jenis_kegiatan:string,
                                            nama_kegiatan: string,
                                            tujuan_akhir_kegiatan: string,
                                            profil_lulusan_id: number[],
                                            profil_lulusan_mapper: Map<number, {data_kokurikuler_id:number, user:number, profil_lulusan_id:number[]}>
                                        }>

                                    }>,
                                    data_kokurikuler_id:[]
                                    
                                }>()
                }));
            
                
            const currentSubtema = getOrCreateMap(currentTema.dataSubTemaMapper, idbaris_tema, ()=>(
                {
                    tema, subtema, fase,
                    dataJenisKegiatanMapper: new Map<string, {
                        jenis_kegiatan: string,
                        dataKegiatanMapper: Map<number, 
                        {
                            jenis_kegiatan:string,
                            nama_kegiatan: string,
                            tujuan_akhir_kegiatan: string,
                            profil_lulusan_id: number[],
                            profil_lulusan_mapper: Map<number, {data_kokurikuler_id:number, user:number, profil_lulusan_id:number[]}>
                        }>,
                        
                    }>(),
                    data_kokurikuler_id:[]
                }
            ));
            currentSubtema.data_kokurikuler_id.push(idbaris);

            const currentJenisKegiatan = getOrCreateMap(currentSubtema.dataJenisKegiatanMapper, jenis_kegiatan, ()=>(
                {
                    jenis_kegiatan,
                    dataKegiatanMapper: new Map<number, 
                    {
                        jenis_kegiatan:string,
                        nama_kegiatan: string,
                        tujuan_akhir_kegiatan: string,
                        profil_lulusan_id: number[],
                        profil_lulusan_mapper: Map<number, {data_kokurikuler_id:number, user:number, profil_lulusan_id:number[]}>
                    }>()
                }
            ))

            const currentKegiatan = getOrCreateMap(currentJenisKegiatan.dataKegiatanMapper, idbaris_kegiatan, ()=>(
                {
                    jenis_kegiatan,
                    nama_kegiatan,
                    tujuan_akhir_kegiatan,
                    profil_lulusan_id: [],
                    profil_lulusan_mapper: new Map<number, {data_kokurikuler_id:number, user:number, profil_lulusan_id:number[]}>()
                }
            ));
            currentKegiatan.profil_lulusan_id.push(...[...new Set([...profil_lulusan_id])]);
            const currentProfilLulusanByUser = getOrCreateMap(currentKegiatan.profil_lulusan_mapper, user_id, ()=>(
                {
                    data_kokurikuler_id: idbaris,
                    user:user_id , 
                    profil_lulusan_id:[]
                }
            ));
            currentProfilLulusanByUser.profil_lulusan_id.push(...profil_lulusan_id);
        }

        return [...mapper.entries()].map(([tema, sourceDataSubtema])=>{
            const {dataSubTemaMapper, idbaris} = sourceDataSubtema;
            const dataSubTema:KoleksiDataSubTemaKokurikuler[] = [...dataSubTemaMapper.entries()].map(([subtema_id, subtemaValue])=>{
                const {subtema, tema, dataJenisKegiatanMapper, fase, data_kokurikuler_id} = subtemaValue;
               
                const data_jenis_kegiatan:JenisKegiatanSubtemaKokurikuler[] = [...dataJenisKegiatanMapper.entries()].map(([jenis_kegiatan, valueJenisKegiatan])=>{
                    const {dataKegiatanMapper, jenis_kegiatan:lain, } = valueJenisKegiatan;
                    const data_kegiatan:DataKegiatanPadaJenisKegiatan[] = [...dataKegiatanMapper.entries()].map(([idbaris_kegiatan, valueKegiatan])=>{
                        const {nama_kegiatan, jenis_kegiatan, tujuan_akhir_kegiatan, profil_lulusan_id,  profil_lulusan_mapper} = valueKegiatan;
                        const data_profil_lulusan_sheet:ProfilLulusanSheetType[] = profil_lulusan_id.map(id=>mappingProfilLulusan.get(id)!);
                        const data_profil_lulusan:ProfilLulusanAppType[] = buildProfilLulusanApp(data_profil_lulusan_sheet);
                        const data_profil_lulusan_by_user: ProfilLulusanByUserInKegiatan[] = [...profil_lulusan_mapper.entries()].map(([userId, pfUser])=>{
                            const {data_kokurikuler_id, user:userIdProfiLulusan, profil_lulusan_id} = pfUser;
                            const user = userId === 27 ? {id:27, name:'Admin'} as UserFriends : user_param.find(s=>s.id === userId);
                            const data_profil_lulusan_sheet: ProfilLulusanSheetType[] = profil_lulusan_id.map(id=>mappingProfilLulusan.get(id)!);
                            const data_profil_lulusan: ProfilLulusanAppType[] = buildProfilLulusanApp(data_profil_lulusan_sheet);
                            return {
                                user,
                                data_kokurikuler_id,
                                data_profil_lulusan,
                                data_profil_lulusan_sheet

                            }
                        })
                        return {
                            idbaris_kegiatan,
                            nama_kegiatan,
                            jenis_kegiatan,
                            tujuan_akhir_kegiatan,
                            data_profil_lulusan,
                            data_profil_lulusan_sheet,
                            data_profil_lulusan_id: profil_lulusan_id,
                            data_profil_lulusan_by_user,
                            member_rombel:[]
                        }
                    }).sort((a,b)=>a.idbaris_kegiatan - b.idbaris_kegiatan)
                    return {
                        jenis_kegiatan,
                        data_kegiatan
                    }
                })
                return {
                    subtema_id,
                    tema,
                    subtema,
                    fase,
                    data_jenis_kegiatan,
                    data_kokurikuler_id,
                    

                }
            })
            return {
                tema,
                dataSubTema,
                idbaris
            }
        })
        //.sort((a,b)=>Math.max(...a.dataSubTema.flatMap(n=>n.data_jenis_kegiatan.flatMap(t=>t.data_kegiatan.map(u=>u.idbaris_kegiatan))))-Math.max(...b.dataSubTema.flatMap(n=>n.data_jenis_kegiatan.flatMap(t=>t.data_kegiatan.map(u=>u.idbaris_kegiatan)))))



    }
}