import type { BukuIndukSheetType, IdentitasBukuIndukType, IdentitasTapelBukuIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { HalamanIsiRaportType } from "../types/halaman-raport/HalamanIsiRaportType";
import type { SettingRaportAppType } from "~/types/raport/setting-raport-type";
import { getNumberFromString } from "~/lib/get-number";
import type { faseMerdekaType } from "~/types/kurikulum/kurikulum-type";
import getFaseByRombel from "~/lib/get-fase-by-rombel";
import { formatDateTimeSheet } from "~/lib/date-helper";

export default class RaportToIndukKurmerBuilder{
    
    private readonly kurikulum:string =  'kurmer';
    private _dataUtama?:IdentitasTapelBukuIndukType =undefined
    
    constructor(
        private readonly dataAllInduk: BukuIndukSheetType[],
        private readonly dataRaport: HalamanIsiRaportType[],
        private readonly rombel:string,
        private readonly semester:number,
        private readonly settingRaport?: SettingRaportAppType
    ){}

    get dataUtama():IdentitasTapelBukuIndukType|undefined{
        return this._dataUtama
    }
    get dataIndukCurrentTapelSemester():BukuIndukSheetType[]{
        return this.dataAllInduk.filter(s=>s.rombel === this.rombel && s.semester === this.semester)
    }
    
    build():this{
        this.buildDataUtama();
        return this;
    }
    
    buildDataUtama():void{
        this._dataUtama =  {
            kurikulum: this.kurikulum,
            rombel:this.rombel,
            jenjang: getNumberFromString(this.rombel),
            semester: this.semester,
            ...this.dataKepsek,
            ...this.dataWalikelas
        }
    }
    
    get jenjang():number{
        return getNumberFromString(this.rombel);
    }

    get fase():faseMerdekaType{
        return getFaseByRombel(this.rombel) as faseMerdekaType
    }

    get dataKepsek():{kepsek:string, kepsek_nip:string}{
        if(this.settingRaport){
            return {
                kepsek: this.settingRaport.kepsek_name,
                kepsek_nip: this.settingRaport.kepsek_nip,
            }
        }
        return {
            kepsek:'belum ditentukan',
            kepsek_nip: 'belum ditentukan'
        }
    }

    get dataWalikelas():{walikelas:string, walikelas_nip:string}{
        if(this.settingRaport){
            return {
                walikelas: this.settingRaport.walikelas_name,
                walikelas_nip: this.settingRaport.walikelas_nip,
            }
        }
        
        return {
            walikelas:'belum ditentukan',
            walikelas_nip: 'belum ditentukan'
        }
    }

    get titimangsaString():string{
        if(this.settingRaport){
            return formatDateTimeSheet(this.settingRaport.titimangsa_raport)
        }
        return ''
    }

    get titimangsaDate():Date|null{
        if(this.settingRaport){
            return this.settingRaport.titimangsa_raport || null
        }
        return null
    }


}