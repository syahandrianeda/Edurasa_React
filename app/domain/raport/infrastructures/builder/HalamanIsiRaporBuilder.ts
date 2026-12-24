import type { DataDeskripsiRaportSheetType, NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";
import type { DataItemNilaiRaport, HalamanIsiRaportType, KelompokDataItemNilaiRaport } from "../../types/halaman-raport/HalamanIsiRaportType";
import type { SiswaType } from "~/types/siswa";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import getOrCreateMap from "~/lib/getOrCreateMapper";
import type { BeratBadanIndukType, RekapAbsensiBukuIndukType, TinggiBadangIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import DataPrestasi from "~/pages/raport/comp-isi/data-prestasi";
import type { RaportKokurikuleAppType } from "~/types/kokurikuler/raport-kokurikuler-sheet-type";

export default class HalamanIsiRapotBuilder{
    static build(
        nilaiRaportAppType:NilaiRaportAppType[], 
        mapelRombel:jp_mapelApp[],
        dataSiswa: SiswaType[],
        raportKokurikuler:RaportKokurikuleAppType[]
    ):HalamanIsiRaportType[]{
        const results: HalamanIsiRaportType[] = [];
        
        for(const siswa of dataSiswa){
            const result:HalamanIsiRaportType = Object.create(null);
            const foundRaportKokurikuler = raportKokurikuler.find(s=>s.siswa_id === siswa.id);
            const foundDataNilai = nilaiRaportAppType.find(s=>s.idsiswa === siswa.id);
            
            const dataItemRaport = this.buildDataItemNilaiRaport(siswa,mapelRombel, foundDataNilai?.dataDeskripsiSpreadSheet);//foundDataNilai?.dataNilai)
            const dataNilai = this.buildKelompokDataItemNilaiRaport(dataItemRaport)
            const dataDeskripsi = foundDataNilai?.dataDeskripsi
            const perkembanganKesehatan = foundDataNilai?.dataKesehatan ?? null;
            const dataTinggiBadan:TinggiBadangIndukType|undefined= foundDataNilai?.dataTinggiBadan
            const dataBeratBadan:BeratBadanIndukType|undefined = foundDataNilai?.dataBeratBadan
            const kehadiran:RekapAbsensiBukuIndukType = {
                Sakit: foundDataNilai?.dataAbsensi?.Sakit || null,
                Ijin: foundDataNilai?.dataAbsensi?.Ijin || null,
                Alpa: foundDataNilai?.dataAbsensi?.Alpa || null,
            }
            const dataPrestasi = foundDataNilai?.dataPrestasi ?? [];
            const saran = foundDataNilai?.SARAN ??''
            result.dataSiswa = siswa;
            result.dataNilai = dataNilai;
            result.dataEkskul = foundDataNilai?.dataEkskul?.nilaiEkskul?.filter(s=>s.ekskul_name!=='') ?? [],
            result.perkembanganKesehatan = perkembanganKesehatan
            result.titimangsaa = foundDataNilai?.TITIMANGSA_RAPORT ?? new Date();
            result.dataTinggiBadan = dataTinggiBadan;
            result.dataBeratBadan = dataBeratBadan;
            result.kehadiran = kehadiran;
            result.dataPrestasi = dataPrestasi,
            result.saran = saran;
            result.dataDeskripsi = dataDeskripsi ?? [];
            result.raportKokurikuler = foundRaportKokurikuler?.deskripsi_raport_kokurikuler ?? ''
            results.push(result);
        }
        return results
    };
    private static buildDataItemNilaiRaport(siswa:SiswaType, mapelRombel:jp_mapelApp[], dataNilai?:Partial<DataDeskripsiRaportSheetType>):DataItemNilaiRaport[]{
        return mapelRombel.filter(s=>s.data_students.some(t=>t.id === siswa.id)).map((itemNilai, index)=>{;
                const kode = itemNilai.kode;
                const kodeDeskirpsi = itemNilai.kode +'_deskripsi';
                const nilai = dataNilai as unknown as Record<string, number | null> | undefined;
                const deskripsi = dataNilai as unknown as Record<string, string | null> | undefined;
                return {
                    kelompok: itemNilai.source.grup,
                    noUrut: index+1,
                    kode: itemNilai.source.kode,
                    isAgama: itemNilai.source.kelompok === 'Agama',
                    mapelName: itemNilai.nama_mapel,
                    nilaiRaportMapel: nilai?.[kode] ?? null,
                    deskripsiRaportMapel: deskripsi?.[kodeDeskirpsi] ?? null,
                }
            });
    }
    private static buildKelompokDataItemNilaiRaport(data:DataItemNilaiRaport[]):KelompokDataItemNilaiRaport[]{
        // const result:KelompokDataItemNilaiRaport[] = [];
        const map = new Map<string, DataItemNilaiRaport[]>();
        for(const item of data){
            const kelompok = getOrCreateMap(map, item.kelompok, ()=>([]));
            kelompok.push(item)
        }
        return [...map.entries()].map(([namaGrup, data])=>({namaGrup, data}))
    }

    // private static groupingMapelHalamanRaport(mapelRombel:jp_mapelApp[]) {
    //     const mapGroup = new Map<string, Map<string, jp_mapelApp[]>>();
    //     for(const mapel of mapelRombel){
    //         const {source} = mapel;
    //         const grup = getOrCreateMap(mapGroup, source.grup, ()=>(
    //             new Map<string, jp_mapelApp[]>
    //         ));

    //         const nextMap = getOrCreateMap(grup, source.kelompok, ()=>([]));
    //         nextMap.push(mapel)
    //     }

    //     return [...mapGroup.entries()].map(([grup, mapMapel])=>{
    //         const kelompok = [...mapMapel.entries()].map(([kelompok, dataMapel])=>{
    //             const mapelChecker = dataMapel.map(cekkerMapel=>{
    //                 const asMember = (idSiswa: number):boolean => cekkerMapel.data_students.findIndex(s=>s.id === idSiswa) !== -1;
    //                 return {
    //                     ...cekkerMapel,
    //                     asMember
    //                 }
    //             })
    //             return {
    //                 nama: kelompok,
    //                 mapelChecker
    //             }
    //         })
    //         return {
    //             grup,
    //             kelompok
    //         }
    //     })
    // }
}