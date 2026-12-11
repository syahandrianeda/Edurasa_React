import type { PengolahanPerkembanganFisik } from "~/domain/raport/types/perkembangan-fisik/pengolahan-perkembangan-fisik";
import type { SiswaType } from "~/types/siswa";

export default function convertDataImportToTinggiBeratBadan (data:Record<string, any>[], dataSiswa:SiswaType[], headerKey:string[]):PengolahanPerkembanganFisik[]{
    try{
        const realData = data.slice(4, dataSiswa.length + 4);
        const results:PengolahanPerkembanganFisik[]= [];
        
        /** cek apakah realData berupa array object */
        if(!Array.isArray(realData)){
            throw new Error ('Data Import bukan array')
        }

        /** meskipun realData array, cek apakah tiap datanya berupa object */
        if(Array.isArray(realData) && !realData.every(s=> typeof s === 'object')){
            throw new Error ('Meskipun berupa Array, tiap datanya bukan objek')
        }

        const convertDataImport = realData.map((data, i)=> {
                const row = Object.fromEntries(Object.values(data).map((itemRow, index)=>{
                    const head = headerKey[index];
                    return [head, itemRow]
                }))
                return row
            }
        );

        /** create type */
        for(const conv of convertDataImport){
            const {no, token, nama, tb_1, bb_1, tb_2, bb_2} = conv;
            const idsiswa = typeof token === 'number'? token : Number(String(token).trim());
            const validSiswa = dataSiswa.find(s=>s.id === idsiswa);
            if(!validSiswa){
                throw new Error ('token siswa tidak dikenal, Anda mungkin salah mengimport data/mengedit data token siswa');
            }
            const rombel = validSiswa.nama_rombel;
            const namasiswa = nama;
            const TINGGIBADAN_SEMESTER_1 = typeof tb_1 === 'string' && tb_1 !==""? Number(tb_1):null;
            const TINGGIBADAN_SEMESTER_2 = typeof tb_2 === 'string' && tb_2 !==""? Number(tb_2):null;
            const BERATBADAN_SEMESTER_1 = typeof bb_1 === 'string' && bb_1 !==""? Number(bb_1): null;
            const BERATBADAN_SEMESTER_2 = typeof bb_2 === 'string' && bb_2 !==""? Number(bb_2): null;
            const dataBeratBadan = {BERATBADAN_SEMESTER_1, BERATBADAN_SEMESTER_2};
            const dataTinggiBadan = {TINGGIBADAN_SEMESTER_1, TINGGIBADAN_SEMESTER_2};
            results.push(
                {
                    idbaris:0,
                    idsiswa,
                    namasiswa,
                    rombel,
                    dataBeratBadan,
                    dataTinggiBadan
                }
            )

            


        }
        

        return results
    }catch(er){
        throw er;
    }
}
