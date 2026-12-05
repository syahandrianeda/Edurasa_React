import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import type { DataRekapRaportOlahNilaiView } from "../../types/rekap-raport-olah-nilai-view";
import getOrCreateMap from "~/lib/getOrCreateMapper";
import Decimal from "decimal.js";

type DataLabelRekapFooter = {
    kodeMapel:string,
    koleksiNilai:(number|null)[]
    jumlahKoleksi:number
    value: string|null
}
export type ResultRekapFooterOlahNilai = {
    label: string,
    dataLabel: DataLabelRekapFooter[]
}
export default class SummaryOlahNilaiRekapRaport{
    static buildFooterRekap(mapel:jp_mapelApp[], dataNilai:DataRekapRaportOlahNilaiView[]):ResultRekapFooterOlahNilai[]{
        const koleksiNilaiMapper = new Map<string, (number|null)[]>();
        mapel.forEach(itemMapel=>{
            const currentMapperMapel = getOrCreateMap(koleksiNilaiMapper, itemMapel.kode, ()=>([]))
            dataNilai.forEach(sourceNilai=>{
                const {dataSiswa, dataNilai} = sourceNilai;
                const foundMapelAsMembber = dataNilai.find(s=>s.asMember && s.mapel.kode === itemMapel.kode)?.nilai
                if(foundMapelAsMembber !== undefined){
                    currentMapperMapel.push(foundMapelAsMembber)
                }
            })
        });
        const nilaiTertinggi:DataLabelRekapFooter[] = [...koleksiNilaiMapper.entries()].map(([kode, koleksiNilai])=>{
            const allNull = koleksiNilai.every(s=>s === null);
            const koleksiNumber  =  koleksiNilai.filter(s=>s!==null).map(m=>Number(m))
            const value = (allNull || koleksiNilai.length === 0)? null: Math.max(...koleksiNumber).toFixed(0)
            return {
                kodeMapel: kode,
                koleksiNilai,
                jumlahKoleksi: koleksiNilai.length,
                value
            }
        });
        
        const nilaiTerendah:DataLabelRekapFooter[] = [...koleksiNilaiMapper.entries()].map(([kode, koleksiNilai])=>{
            const allNull = koleksiNilai.every(s=>s === null);
            const koleksiNumber  =  koleksiNilai.filter(s=>s!==null).map(m=>Number(m))
            const value = (allNull || koleksiNilai.length === 0)? null: Math.min(...koleksiNumber.map(m=>Number(m))).toFixed(0)
            return {
                kodeMapel: kode,
                koleksiNilai,
                jumlahKoleksi: koleksiNilai.length,
                value
            }
        });
        const nilaiRataRata:DataLabelRekapFooter[] = [...koleksiNilaiMapper.entries()].map(([kode, koleksiNilai])=>{
            const allNull = koleksiNilai.every(s=>s === null);
            const koleksiNumber  =  koleksiNilai.filter(s=>s!==null)
            const value = (allNull || koleksiNilai.length === 0)? null: Decimal.sum(...koleksiNumber).div(koleksiNumber.length).toDecimalPlaces(2).toString();
            return {
                kodeMapel: kode,
                koleksiNilai,
                jumlahKoleksi: koleksiNumber.length,
                value
            }
        });
        const jumlahPeserta:DataLabelRekapFooter[] = [...koleksiNilaiMapper.entries()].map(([kode, koleksiNilai])=>{
            const allNull = koleksiNilai.every(s=>s === null);
            const koleksiNumber  =  koleksiNilai.filter(s=>s!==null);
            const text = koleksiNumber.length +' / ' + koleksiNilai.length
            const value = (allNull || koleksiNilai.length === 0)? null: text
            return {
                kodeMapel: kode,
                koleksiNilai,
                jumlahKoleksi: koleksiNilai.length,
                value
            }
        });

        return [
            {
                label:'Jumlah Peserta / Peserta Seharusnya',
                dataLabel:jumlahPeserta
            },
            {
                label:'Rata-rata Nilai Mapel',
                dataLabel:nilaiRataRata
            },
            
            {
                label:'Nilai Tertinggi',
                dataLabel:nilaiTertinggi
            },
            {
                label:'Nilai Terendah',
                dataLabel:nilaiTerendah
            }
        ]

        // const koleksiNilai = [...koleksiNilaiMapper.entries()].map(([kode, nilai])=>)

        
    }
}