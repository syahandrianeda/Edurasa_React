import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import type { MapelWithNilaiRaportRombel } from "../../RekapRaportAsal";
import type { DataRekapRaportOlahNilaiView, RekapOlahNilaiView } from "../../types/rekap-raport-olah-nilai-view";
import {
    calculateOlahNilaiRanks,
    calculateOlahNilaiSummary
} from "./olahNilaiRekapRaportCalculations";
import type { NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type";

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
        console.log({result})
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
}