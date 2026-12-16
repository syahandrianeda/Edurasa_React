import type { KokurikulerKegiatanAppType, KokurikulerKegiatanSheetType } from "~/types/kokurikuler/kokurikuler-kegiatan-sheet-type"
import type { DataKegiatanDanCapaianKokurikuler, 
    DataSubTemaDanKegiatanKokurikuler, DataTemaSubtemaDanKegiatanKokurikulerType, KegiatanKokurikulerType } from "./DataTemaSubtemaDanKegiatanType"
import getOrCreateMap from "~/lib/getOrCreateMapper";
import DataKesehatan from "~/pages/raport/comp-isi/data-kesehatan";
import type { faseMerdekaType } from "~/types/kurikulum/kurikulum-type";

/**
 * function ini untuk membentuk data_kokurikuler (fitur e-rapor), namun ia tidak mempunyai data tentang profil lulusan-nya
 * @param data 
 * @returns 
 */
export default function mainKokurikulerTema(data:KokurikulerKegiatanSheetType[]):DataTemaSubtemaDanKegiatanKokurikulerType[]{
    
    const mapping = new Map<string, {
                        subtemaMapper:Map<number, {
                            jenisKegiatanMapper: Map<string, {
                                dataKegiatan:KokurikulerKegiatanAppType[]
                            }>,
                            subtema_id: number, 
                            subtema:string,
                            fase: faseMerdekaType
                        }>,
                        idbaris:number
                    }>();
    for(const item of data){
        const {idbaris, idbaris_tema, tema, subtema, tujuan_akhir_kegiatan, nama_kegiatan, jenis_kegiatan, fase} = item;
        const currentTema= getOrCreateMap(mapping, tema, ()=>{
            const subtemaMapper= new Map<number, {jenisKegiatanMapper: Map<string, {dataKegiatan:KokurikulerKegiatanAppType[]}>}>()
            return {
                subtemaMapper,
                idbaris
            }
        });

        const currentSubtema = getOrCreateMap(currentTema.subtemaMapper, idbaris_tema, ()=>(
            {
                subtema_id: idbaris_tema,
                subtema,
                fase,
                jenisKegiatanMapper: new Map<string, {dataKegiatan:KokurikulerKegiatanAppType[]}>()
            }
        ));

        const currentJenisKegiatan = getOrCreateMap(currentSubtema.jenisKegiatanMapper, jenis_kegiatan, ()=>(
            {
                dataKegiatan: []
            }
        ));

        currentJenisKegiatan.dataKegiatan.push({...item,profil_lulusan:[], profil_lulusan_byUser:[]})

        
    };
    
    return [...mapping.entries()].map(([tema, dataSubtemaMapper])=>{
        const idbaris = dataSubtemaMapper.idbaris
        const dataSubtema:DataSubTemaDanKegiatanKokurikuler[] = [...dataSubtemaMapper.subtemaMapper.entries()].map(([subtema_id, dataItemSubtema])=>{
            const {subtema, fase,  jenisKegiatanMapper} = dataItemSubtema;
            const jenis_kegiatan:DataKegiatanDanCapaianKokurikuler[] = [...jenisKegiatanMapper.entries()].map(([jenis_kegiatan, dataItemKegiatan])=>{
                const {dataKegiatan:source} = dataItemKegiatan
                const dataKegiatan: KegiatanKokurikulerType[] = source.map(final=>{
                    return {
                        idbaris: final.idbaris,
                        nama_kegiatan: final.nama_kegiatan,
                        tujuan_akhir_kegiatan: final.tujuan_akhir_kegiatan,
                        profil_lulusan: [],
                        profil_lulusan_byUser: [],
                        profil_lulusan_id:[]
                    }
                })
                    return {
                        jenis_kegiatan,
                        dataKegiatan

                    }
            })
            return {
                subtema_id,
                subtema,
                fase,
                jenis_kegiatan,
                tema
            }
        })
        
        
        return {
            tema,
            dataSubtema,
            idbaris
        }
    }).sort((a,b)=>Math.max(...b.dataSubtema.flatMap(n=>n.jenis_kegiatan.flatMap(t=>t.dataKegiatan.map(u=>u.idbaris))))-Math.max(...a.dataSubtema.flatMap(n=>n.jenis_kegiatan.flatMap(t=>t.dataKegiatan.map(u=>u.idbaris)))))
}