import type { DataSkorTemplateImport, DetailSkorKdSource, KeyLabelTemplateImport, TemplateImportSkorToKd } from "~/domain/import-skor-to-kd/TemplateImportSkorToKd-type";
import type { SkorKdFromImportExcelType } from "./skor-kd-from-import-excel-type";
import type { JenisTagihanPenilaiantype } from "~/domain/asesmen-penilaian/jenis-tagihan-type";
import type { TagihanHasDataResponse } from "~/domain/penilaian/type/tagihan-assesmen-type";
import { getNumberFromString } from "~/lib/get-number";

export default class ConverterDataImportToTemplateSkorUI{
    static convert(data:SkorKdFromImportExcelType[], currentData:TagihanHasDataResponse):TemplateImportSkorToKd[]{
      //  keySkorKd:string[], jenisTagihan:JenisTagihanPenilaiantype['kode'], publikasi_id:number;
      const keySkorKd = currentData.keySkorKD;
      const jenisTagihan = currentData.jenis_tagihan.kode;
      const publikasi_id = currentData.idbaris;
      const skorKdSheet = currentData.dataSkorKd;
      
      


        return data.map(item=>{
              const siswa_id= Number(item["Token Siswa"]);
              const foundRespon = skorKdSheet.find(s=>s.siswa_id === siswa_id );
              const hasRespon = Boolean(foundRespon)?1:0
              
              /** data ini sebagai data `sheet`, anggap data ini adalah data server */
              // const data:DataSkorTemplateImport = keySkorKd.map(key=>({[key]:Number(item[key])})).reduce((a,b)=>({...a,...b}));
            
              const data:DataSkorTemplateImport = keySkorKd.map(key=> {
                const nilai = item[key] ?  getNumberFromString(item[key]):null;
                return {
                  [key]:nilai
                }
              }
              ).reduce((a,b)=>({...a,...b}));
              // console.log(item)
              if(!item){
                console.log('item excpet', item)
              }
              const detailSkor:DetailSkorKdSource[]= Object.keys(data).map(key=>{
                      // const skorRespon = skorKdSheet.find(s=>s.siswa_id === siswa_id )?.dataSkorTemplateImport?.skor ?? null
                      
                      const skorRespon = skorKdSheet.find(s=>s.siswa_id === siswa_id )?.detailSkor.find(s=>s.keySkorKd === key)?.skorRespon ?? null
                      const isSameValueBothResource = skorRespon === data[key]
                      return {
                        skorDecision: data[key] ?? null,
                        skorRespon,
                        skorSheet: data[key] ?? null,
                        fromSource: 'sheet',
                        keySkorKd:key,
                        isSameValueBothResource
                      }
                    })
                       
             
            return {
            siswa_id,
            nama_siswa: item["Nama Siswa"],
            rombel: item["Kelas"],
            hasRespon,
            key:keySkorKd,
            dataSkorTemplateImport: data,
            // detailSkor:[],
            detailSkor,
            dataSkorDecision:data,
            jenisTagihan,
            publikasi_id
          }
        })
    }
}