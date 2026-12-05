import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import type { DataRekapRaportOlahNilaiView, RekapOlahNilaiView } from "../../types/rekap-raport-olah-nilai-view";
import { calculateOlahNilaiRanks, calculateOlahNilaiSummary } from "./olahNilaiRekapRaportCalculations";

export default class ConverterImportOlahNilai{
    static buildDDataRekapRaportOlahNilaiView(data:any, dataSiswa:SiswaWithValidation[], dataMapel:jp_mapelApp[]):DataRekapRaportOlahNilaiView[]{
        try{
            const realData = data.slice(4, dataSiswa.length + 4);
            const result:DataRekapRaportOlahNilaiView[] = [];
            
            /** cek apakah realData berupa array object */
            if(!Array.isArray(realData)){
                throw new Error ('Data Import bukan array')
            }

            /** meskipun realData array, cek apakah tiap datanya berupa object */
            if(Array.isArray(realData) && !realData.every(s=> typeof s === 'object')){
                throw new Error ('Meskipun berupa Array, tiap datanya bukan objek')
            }

            const header: (string)[] = [
                'No',
                'Token',
                'NIS',
                'NISN',
                'Nama Murid',
                ...dataMapel.map(m=>m.kode),
                "Jumlah Nilai",
                "Rata rata",
                "Rangking"
            ];
            const dataFormatTable:Record<string, any>[] = []
            for(const itemReal of realData){
                const arrayValue = Object.values(itemReal);
                const dataTable = Object.create(null);
                header.forEach((header, i)=>{
                    dataTable[header] = arrayValue[i]
                })
                dataFormatTable.push(dataTable)

            }
            console.log({dataFormatTable});
            for(const itemDataFormatTable of dataFormatTable){
                const token = itemDataFormatTable['Token'];
                const idSiswa = (typeof token === 'string')? Number(token) : token;
                const foundSiswa = dataSiswa.find(s=>s.data.id === idSiswa);
                if(!foundSiswa){
                    throw new Error (`Token siswa ${token} tidak ditemukan`);
                    // continue;
                }
                const dataNilai: RekapOlahNilaiView[] = dataMapel.map(mapel=>{
                    const nilaiImport = itemDataFormatTable[mapel.kode];
                    const nilai = (typeof nilaiImport === 'string' && nilaiImport !=="")? Number(nilaiImport): null;
                    const asMember = mapel.data_students.findIndex(s=>s.id === idSiswa) > -1

                    return {
                        mapel,
                        nilai,
                        asMember
                    }
                })
                // const jumlahNilaiImport = itemDataFormatTable['jumlahNilai'];
                // const jumlahNilai = (typeof jumlahNilaiImport === 'string' && jumlahNilaiImport !=='')? Number(jumlahNilaiImport): null;
                // const jumlahRerataImport = itemDataFormatTable['rerata'];
                // const rerata = (typeof jumlahRerataImport === 'string' && jumlahRerataImport !=='')? Number(jumlahNilaiImport): null;
                
                const rangkingImport = itemDataFormatTable['rangking'];
                const rangking = (typeof rangkingImport === 'string' && rangkingImport !=='')? Number(rangkingImport): null;
                
                result.push({
                    idbaris:0,
                    dataSiswa:foundSiswa,
                    dataIdentitasMapel: dataMapel,
                    dataNilai,
                    ...calculateOlahNilaiSummary(dataNilai),
                    // rerata,
                    rangking
                });
            }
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
            
            // return result

        }catch(er){
            throw er
        }
    }

    
}