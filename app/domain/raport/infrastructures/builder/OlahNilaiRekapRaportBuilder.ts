import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import type { MapelWithNilaiRaportRombel } from "../../RekapRaportAsal";
import type { DataRekapRaportOlahNilaiView, RekapOlahNilaiView } from "../../types/rekap-raport-olah-nilai-view";
import {
    calculateOlahNilaiRanks,
    calculateOlahNilaiRanksSebelumnya,
    calculateOlahNilaiSummary,
    calculateOlahNilaiSummarySebelumnya
} from "./olahNilaiRekapRaportCalculations";
import type { NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";
import type { BukuIndukSheetType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { DataSemesterSebelumnyaOlahPerbandingan, OlahNilaiPerbandinganDataType } from "~/types/raport/OlahNilaiPerbandingan";

export default class OlahNilaiRekapRaportBuilder{
    static fromSheetKd(
        dataSiswa:SiswaWithValidation[], 
        mapelRaport:jp_mapelApp[], 
        dataNilaiPerKategoriTagihan: MapelWithNilaiRaportRombel[]
    ):DataRekapRaportOlahNilaiView[]
    {
        const result: DataRekapRaportOlahNilaiView[] = dataSiswa.map(({data, validation}) => {
            const dataNilai: RekapOlahNilaiView[] = mapelRaport.map(mapel => {
                const foundCurrentMapel = dataNilaiPerKategoriTagihan.find(
                    mapelNilai => mapelNilai.mapel.kode === mapel.kode
                );
                const foundCurrentSiswa = foundCurrentMapel?.raportSiswa.find(
                    siswa => siswa.dataSiswa.id === data.id
                );

                if (!foundCurrentSiswa) {
                    return {mapel, nilai: undefined, asMember: false};
                }

                return {
                    mapel,
                    nilai: foundCurrentSiswa.dataNilaiRaportSheetKd.nilaiRaport,
                    asMember: true
                };
            });

            return {
                idbaris:0,
                dataSiswa: {data, validation},
                dataIdentitasMapel: mapelRaport,
                dataNilai,
                ...calculateOlahNilaiSummary(dataNilai),
                rangking: null
            };
        });

        const ranks = calculateOlahNilaiRanks(result);
        
        return result
            .map(data => ({
                ...data,
                rangking: ranks.get(data.dataSiswa.data.id) ?? null
            }))
            .sort((a, b) =>
                (a.dataSiswa.data.pd_nama ?? "").localeCompare(b.dataSiswa.data.pd_nama ?? "")
            );
    }

    static fromSheetNilaiRaport( dataSiswa:SiswaWithValidation[], mapelRaport:jp_mapelApp[], dataSheet: NilaiRaportAppType[] ):DataRekapRaportOlahNilaiView[]{
        const result:DataRekapRaportOlahNilaiView[] = dataSiswa.map(itemDataSiswa=>{
            const foundServer= dataSheet.find(s=>s.idsiswa === itemDataSiswa.data.id);
            const dataNilai:RekapOlahNilaiView[] = mapelRaport.map(mapel=>{
                const nilai = foundServer?.dataNilai?.[mapel.kode];
                const asMember = mapel.data_students.findIndex(s=>s.id === itemDataSiswa.data.id) !== -1
                return {
                    mapel,
                    nilai,
                    asMember
                }
            });
            
            return {
                idbaris:foundServer?.idbaris ?? 0,
                dataSiswa: itemDataSiswa,
                dataIdentitasMapel: mapelRaport,
                dataNilai,
                ...calculateOlahNilaiSummary(dataNilai),
                rangking: null
            };
        })
         
        const ranks = calculateOlahNilaiRanks(result);
         
        return result
            .map(data => ({
                ...data,
                rangking: ranks.get(data.dataSiswa.data.id) ?? null
            }))
            .sort((a, b) =>
                (a.dataSiswa.data.pd_nama ?? "").localeCompare(b.dataSiswa.data.pd_nama ?? "")
            );
    }
    private static getRiwayatCollectionMapelInduk(data:BukuIndukSheetType[], mapelRaport:jp_mapelApp[]):jp_mapelApp[]{
        const firstDataInduk = data.at(0);
        const result:jp_mapelApp[] = []
        for(const currentMapel of mapelRaport){
            const found = (firstDataInduk as unknown as Record<string, number|null>)?.[currentMapel.kode]
            if(found){
                result.push(currentMapel)
            }
        }
        /** di buku induk tidak ada mapel agama, jadi insert mapel agama */
        const mapelAgama = mapelRaport.filter(s=>s.source.kelompok === 'Agama');
        result.push(...mapelAgama);
        /** msekipun terdetetksii adanya data propery key mapel, jika datanya semua null artinya mapel tersebut tidak ada */
        const filteringNilaiWichNull = result.filter(s=>{
            const kode = s.kode as keyof BukuIndukSheetType;
            const nilaiInduk = data.every((s)=>(s as unknown as BukuIndukSheetType)[kode] === null);
            return !nilaiInduk
        })
        return filteringNilaiWichNull;
    }
    static perbandinganRaport( dataSiswa:SiswaWithValidation[], mapelRaport:jp_mapelApp[], dataSheet: NilaiRaportAppType[] , lastDataInduk:BukuIndukSheetType[]):OlahNilaiPerbandinganDataType[]{
        const dataIdentitasMapelSebelumnya = this.getRiwayatCollectionMapelInduk(lastDataInduk, mapelRaport)
        const result:OlahNilaiPerbandinganDataType[] = dataSiswa.map(itemDataSiswa=>{
            const foundServer= dataSheet.find(s=>s.idsiswa === itemDataSiswa.data.id);
            const foundInduk = lastDataInduk.find(s=>s.tokensiswa === itemDataSiswa.data.id);
            const dataNilai:DataSemesterSebelumnyaOlahPerbandingan[]= mapelRaport.map(mapel=>{
                const nilai = foundServer?.dataNilai?.[mapel.kode];
                const asMember = mapel.data_students.findIndex(s=>s.id === itemDataSiswa.data.id) !== -1
                const kodeAgama = mapel.source.kelompok === 'Agama' ? 'PA' : mapel.kode;
                const existInLast = dataIdentitasMapelSebelumnya.findIndex(s=>s.kode === mapel.kode) !== -1
                const nilaiSebelumnya = asMember
                    ? (foundInduk?.[kodeAgama as keyof BukuIndukSheetType] as  number | null) ?? null
                    : null;
                return {
                    mapel,
                    nilai,
                    asMember,
                    nilaiSebelumnya,
                    existInLast
                }
            });
            
            return {
                idbaris:foundServer?.idbaris ?? 0,
                dataSiswa: itemDataSiswa,
                dataIdentitasMapel: mapelRaport,
                dataNilai,
                dataIdentitasMapelSebelumnya,
                ...calculateOlahNilaiSummarySebelumnya(dataNilai),
                ...calculateOlahNilaiSummary(dataNilai),
                rangking: null,
                rangkingSebelumnya:null
            };
        })
         
        const ranks = calculateOlahNilaiRanks(result);
        const ranksSebelumnya = calculateOlahNilaiRanksSebelumnya(result);
         
        return result
            .map(data => ({
                ...data,
                rangkingSebelumnya: ranksSebelumnya.get(data.dataSiswa.data.id) ?? null,
                rangking: ranks.get(data.dataSiswa.data.id) ?? null,
            }))
            .sort((a, b) =>
                (a.dataSiswa.data.pd_nama ?? "").localeCompare(b.dataSiswa.data.pd_nama ?? "")
            );
        

    }
    static perbandinganRaportNilaiAsal( dataSiswa:SiswaWithValidation[], 
        mapelRaport:jp_mapelApp[], 
        dataNilaiPerKategoriTagihan: MapelWithNilaiRaportRombel[],
        lastDataInduk:BukuIndukSheetType[]):OlahNilaiPerbandinganDataType[]{
            
        const dataIdentitasMapelSebelumnya = this.getRiwayatCollectionMapelInduk(lastDataInduk, mapelRaport)
        const result: OlahNilaiPerbandinganDataType[] = dataSiswa.map(({data, validation}) => {
            const foundInduk = lastDataInduk.find(s=>s.tokensiswa === data.id);
            const dataNilai: DataSemesterSebelumnyaOlahPerbandingan[] = mapelRaport.map(mapel => {
                const kodeAgama = mapel.source.kelompok === 'Agama' ? 'PA' : mapel.kode;
                const existInLast = dataIdentitasMapelSebelumnya.findIndex(s=>s.kode === mapel.kode) !== -1
                const foundCurrentMapel = dataNilaiPerKategoriTagihan.find(
                    mapelNilai => mapelNilai.mapel.kode === mapel.kode
                );
                const foundCurrentSiswa = foundCurrentMapel?.raportSiswa.find(
                    siswa => siswa.dataSiswa.id === data.id
                );
                
                const nilaiSebelumnya = foundCurrentSiswa
                    ? (foundInduk?.[kodeAgama as keyof BukuIndukSheetType] as  number | null) ?? null
                    : null;
            
                if (!foundCurrentSiswa) {
                    return {mapel, nilai: undefined, asMember: false,
                        nilaiSebelumnya,
                        existInLast
                    };
                }

                return {
                    mapel,
                    nilai: foundCurrentSiswa.dataNilaiRaportSheetKd.nilaiRaport,
                    asMember: true,
                    nilaiSebelumnya,
                    existInLast
                };
            });

            return {
                idbaris:0,
                dataSiswa: {data, validation},
                dataIdentitasMapel: mapelRaport,
                dataIdentitasMapelSebelumnya,
                dataNilai,
                ...calculateOlahNilaiSummary(dataNilai),
                ...calculateOlahNilaiSummarySebelumnya(dataNilai),
                rangking: null,
                rangkingSebelumnya:null
            };
        });

        const ranks = calculateOlahNilaiRanks(result);
        const ranksSebelumnya = calculateOlahNilaiRanksSebelumnya(result);
        
        return result
            .map(data => ({
                ...data,
                rangking: ranks.get(data.dataSiswa.data.id) ?? null,
                 rangkingSebelumnya: ranksSebelumnya.get(data.dataSiswa.data.id) ?? null,
            }))
            .sort((a, b) =>
                (a.dataSiswa.data.pd_nama ?? "").localeCompare(b.dataSiswa.data.pd_nama ?? "")
            );
    }
}