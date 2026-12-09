import type { TagihanHasDataResponse } from "~/domain/penilaian/type/tagihan-assesmen-type";
import type { StrukturAtpInterface, StrukturCpInterface, StrukturTpInterface } from "~/domain/trees-struktur-kurikulum";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import type { MapelWithNilaiRaportRombel } from "../../RekapRaportAsal";
import type { ormKurikulumInterface } from "~/types/kurikulum/kurikulum-type";
import type { TypeStrukturRefrenceDescription } from "../TypeStrukturRefrenceDescription";
import type { KoleksiSktrukturWithSourceSkorAndStateMaxMin } from "../../infrastructures/builder/KoleksiStrukturWithSourceSkor";
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type";
import { getPredikatBySkor } from "../../value-default/get-predikat-by-skor";
import getOrCreateMap from "~/lib/getOrCreateMapper";

export interface OptionRespource {
    kompetensi_type:TypeStrukturRefrenceDescription,
    id: number, 
    description: string,
    
    isFromTagihan:boolean,
    // skor: number|null,
    // isMax:boolean,
    // isMin:boolean,
    // predikat:string
}

export interface RefrencePredikatFromRaportAsal extends Pick<KoleksiSktrukturWithSourceSkorAndStateMaxMin, "isMax"|"isMin"|"skor"|"type"> {
    predikat:string ,
    id?: number,
    description?: string
    
}
export interface ProviderKompetensi {
    kompetensiSelected:TypeStrukturRefrenceDescription
    mapel:jp_mapelApp,
    atp_kurikulum: StrukturAtpInterface[],
    atp_tagihan:StrukturAtpInterface[]
    tp_kurikulum: StrukturTpInterface[],
    tp_tagihan:StrukturTpInterface[],
    cp_kurikulum: StrukturCpInterface[],
    cp_tagihan: StrukturCpInterface[]
    tagihan:TagihanHasDataResponse[],
    resource_description:OptionRespource[],
    refrence_descriptionMapper:Map<number, RefrencePredikatFromRaportAsal[]>
    nilaiRaportMapper:Map<number, number|null>
}



export function createProviderKompetensiDeskripsi(
        raportAsal:MapelWithNilaiRaportRombel[], 
        mapel:jp_mapelApp, 
        kurikulum:ormKurikulumInterface[],
        kompetensiSelected: TypeStrukturRefrenceDescription,
        settingPredikat: SettingPredikatSheetType[]
    ):ProviderKompetensi{
        
        const foundRaportAsalCurrentMapel = raportAsal.find(s=>s.mapel.kode === mapel.kode);
        const foundKurikulum = kurikulum.find(s=>s.mapel_kode === mapel.kode)?.fase;
        const mapperSiswaWithRefrence = new Map<number, RefrencePredikatFromRaportAsal[]>()
        const nilaiRaportMapper = new Map<number, number|null>();
        foundRaportAsalCurrentMapel?.raportSiswa?.forEach(siswa=>{
            const id = siswa.dataSiswa.id;
            nilaiRaportMapper.set(id, siswa.dataNilaiRaportSheetKd.nilaiRaport);
            const ref:RefrencePredikatFromRaportAsal[] = [];
            switch(kompetensiSelected){
                case 'atp':{
                    const dasar = siswa.dataNilaiRaportSheetKd.sourceKoleksiStrukturAtp;
                    const refModified:RefrencePredikatFromRaportAsal[] = dasar?.map(refPredikat=>{
                        const predikat = getPredikatBySkor(Number(refPredikat.skor), settingPredikat)?.predikat ?? '';
                        return {
                            isMax: refPredikat.isMax,
                            isMin: refPredikat.isMin,
                            type: refPredikat.type,
                            skor: refPredikat.skor,
                            id: (refPredikat.struktur as StrukturAtpInterface)?.atp_id,
                            description: (refPredikat.struktur as StrukturAtpInterface).atp_description,

                            predikat,

                        }
                    }) ?? [];

                    ref.push(...refModified)
                };
                break;
                case 'tp':{
                    const dasar = siswa.dataNilaiRaportSheetKd.sourceKoleksiStrukturTp;
                    const refModified:RefrencePredikatFromRaportAsal[] = dasar?.map(refPredikat=>{
                        const predikat = getPredikatBySkor(Number(refPredikat.skor), settingPredikat)?.predikat ?? '';
                        return {
                            isMax: refPredikat.isMax,
                            isMin: refPredikat.isMin,
                            type: refPredikat.type,
                            skor: refPredikat.skor,
                            id: (refPredikat.struktur as StrukturTpInterface)?.tp_id,
                            description: (refPredikat.struktur as StrukturTpInterface).tp_description,

                            predikat,

                        }
                    }) ?? [];

                    ref.push(...refModified)
                };
                break;
                case 'cp':{
                    const dasar = siswa.dataNilaiRaportSheetKd.sourceKoleksiStrukturCp;
                    const refModified:RefrencePredikatFromRaportAsal[] = dasar?.map(refPredikat=>{
                        const predikat = getPredikatBySkor(Number(refPredikat.skor), settingPredikat)?.predikat ?? '';
                        return {
                            isMax: refPredikat.isMax,
                            isMin: refPredikat.isMin,
                            type: refPredikat.type,
                            skor: refPredikat.skor,
                            id: (refPredikat.struktur as StrukturCpInterface)?.cp_id,
                            description: (refPredikat.struktur as StrukturCpInterface).cp_description,

                            predikat,

                        }
                    }) ?? [];

                    ref.push(...refModified)
                };
                break;
                    
            }
            
            getOrCreateMap(mapperSiswaWithRefrence, id, ()=>ref)

        }) ?? []
        const cp_kurikulum:StrukturCpInterface[] = foundKurikulum?.flatMap(m=>m.elemen_cp.map(n=>({cp_id:n.id_elemen_cp, cp_description: n.cp_utama}))) ?? [];
        const tp_kurikulum:StrukturTpInterface[] = foundKurikulum?.flatMap(m=>m.elemen_cp.flatMap(cp=>cp.tp_fase_properties.map(tp=>({tp_id:tp.idbaris_tp, tp_description:tp.tp})))) ?? [];
        const atp_kurikulum:StrukturAtpInterface[] = foundKurikulum?.flatMap(m=>m.elemen_cp.flatMap(tp=>tp.tp_fase_properties.flatMap(atp=>atp.atp.map(dd=>({atp_id:dd.idbaris_atp, atp_description: dd.atp}))))) ?? [];
        const cp_tagihan = foundRaportAsalCurrentMapel?.collectionCp ?? []
        const tp_tagihan = foundRaportAsalCurrentMapel?.collectionTp ?? []
        const atp_tagihan = foundRaportAsalCurrentMapel?.collectionAtp ?? [];
        const tagihan = foundRaportAsalCurrentMapel?.sourceTagihan ?? [];
        
        const resource_description:OptionRespource[] =[];
        

        switch(kompetensiSelected){
            case 'atp':{
                const mainAtp = new Set(atp_tagihan.map(m=>m.atp_id));
                const mergeAtp = atp_kurikulum.map(kurikulum=>{
                    const id = kurikulum.atp_id;
                    const description = kurikulum.atp_description;
                    const kompetensi_type = kompetensiSelected;
                    const isFromTagihan = mainAtp.has(kurikulum.atp_id)
                    return {
                        id,
                        description,
                        kompetensi_type, 
                        isFromTagihan
                    }
                }).sort((a, b) => Number(b.isFromTagihan) - Number(a.isFromTagihan));
                
                resource_description.push(...mergeAtp)
            };
            break;
            case 'tp':{
                
                const mainTp = new Set(tp_tagihan.map(m=>m.tp_id));
                const mergeTp = tp_kurikulum.map(kurikulum=>{
                    const id = kurikulum.tp_id;
                    const description = kurikulum.tp_description
                    const kompetensi_type = kompetensiSelected;
                    const isFromTagihan = mainTp.has(kurikulum.tp_id)
                    return {
                        id,
                        description,
                        kompetensi_type, 
                        isFromTagihan
                    }
                }).sort((a, b) => Number(b.isFromTagihan) - Number(a.isFromTagihan));;
                resource_description.push(...mergeTp)
            }
            break;
            case 'cp':{
                const mainCp = new Set(cp_tagihan.map(m=>m.cp_id));
                const mergeCp = cp_kurikulum.map(kurikulum=>{
                    const id = kurikulum.cp_id;
                    const description = kurikulum.cp_description
                    const kompetensi_type = kompetensiSelected;
                    const isFromTagihan = mainCp.has(kurikulum.cp_id)
                    return {
                        id,
                        description,
                        kompetensi_type, 
                        isFromTagihan
                    }
                }).sort((a, b) => Number(b.isFromTagihan) - Number(a.isFromTagihan));
                resource_description.push(...mergeCp)
                
            }
            break;

        }
        
        
        /** putuskan darimana sumbernya 
         * sumber resourceDescription
        */
        return {
            kompetensiSelected,
            mapel,
            cp_kurikulum, 
            tp_kurikulum, 
            atp_kurikulum,
            cp_tagihan, 
            tp_tagihan,
            atp_tagihan,
            tagihan,
            resource_description,
            refrence_descriptionMapper: mapperSiswaWithRefrence,
            nilaiRaportMapper

        }

}