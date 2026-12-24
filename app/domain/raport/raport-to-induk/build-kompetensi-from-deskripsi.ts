import type { KoleksiKompetensiERaport } from "~/domain/e-raport/koleksi-tp-e-raport";
import getOrCreateMap from "~/lib/getOrCreateMapper";
import type { DeskripsiRaportAppType, NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";
import type { TypeStrukturRefrenceDescription } from "../types/TypeStrukturRefrenceDescription";

export default class KompetensiFromDataDeskripsiHalamanIsiRaportBuilder{
    
    static build(nilaiRaport:NilaiRaportAppType[]):KoleksiKompetensiERaport[]{
        const mapelMapper = new Map<string, {
                                        kompetensiSelected: Map<string, Map<number, {
                                                id:number, 
                                                description:string, 
                                                type:TypeStrukturRefrenceDescription
                                            }>
                                        >,
                                        nama_mapel:string,
                                    }>()
        for(const nilai of nilaiRaport){
            const hasDataDeskripsi = nilai.dataDeskripsi;
            if(hasDataDeskripsi){
                for(const dataDeskripsi of hasDataDeskripsi){
                    const currentMapper = getOrCreateMap(mapelMapper, dataDeskripsi.kode, ()=>(
                        {
                            nama_mapel: dataDeskripsi.nama_mapel,
                            kompetensiSelected: new Map<string, Map<number, {id:number, description:string, type:TypeStrukturRefrenceDescription}>>(),

                        }
                    ));
                    const currentKompetensi = getOrCreateMap(currentMapper.kompetensiSelected, dataDeskripsi.kompetensi_type, ()=>( new Map<number, {id:number, description:string, type:TypeStrukturRefrenceDescription}>()));
                    getOrCreateMap(currentKompetensi, dataDeskripsi.id_max, ()=>({
                        id: dataDeskripsi.id_max,
                        description: dataDeskripsi.description_max,
                        type: dataDeskripsi.kompetensi_type ?? '' as TypeStrukturRefrenceDescription,// as string
                    }))
                    getOrCreateMap(currentKompetensi, dataDeskripsi.id_min, ()=>({
                        id: dataDeskripsi.id_min,
                        description: dataDeskripsi.description_min,
                        type: dataDeskripsi.kompetensi_type ?? '' as TypeStrukturRefrenceDescription,
                    }))
                }

            }
            
        }

        return [...mapelMapper.entries()].map(([kodeMapel, dataKompetensi])=>{
            const kompetensi = [...dataKompetensi.kompetensiSelected.values()].flatMap(n=>[...n.values()]).filter(s=>Boolean(s.id))
            return {
                kodeMapel,
                nama_mapel: dataKompetensi.nama_mapel,
                dataKompetensi: kompetensi
            }
        })
    }
}