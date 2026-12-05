import type { RefrensiDeskripsiMapel, SettingRaportAppType, SettingRaportSheetType } from "~/types/raport/setting-raport-type";
import { resolveDate, resolveNumber, resolveString } from "./_resolver";
import type { TypeStrukturRefrenceDescription } from "~/domain/raport/types/TypeStrukturRefrenceDescription";
import { formatDateSheet } from "~/lib/date-helper";
// import DtoResolverTypeClass from "./dto-resolver-class";

export default class DtoSettingRaport {
    static fromSheet(data:SettingRaportSheetType):SettingRaportAppType{
        return {
            idbaris: resolveNumber(data.idbaris),
            rombel: resolveString(data.rombel),
            refrensi_deskripsi_mapel: this.parseRefrensiDeskripsiMapel(data.refrensi_deskripsi_mapel),
            titimangsa_raport:data.titimangsa_raport? resolveDate(data.titimangsa_raport) as Date:undefined,
            kepsek_name: resolveString(data.kepsek_name),
            kepsek_nip: resolveString(data.kepsek_nip),
            walikelas_name: resolveString(data.walikelas_name),
            walikelas_nip: resolveString(data.walikelas_nip),
            useTtd_walas: this.numberToBoolean(data.useTtd_walas),
            useTtd_kepsek: this.numberToBoolean(data.useTtd_kepsek),
            useStempel: this.numberToBoolean(data.useStempel),
            hasRegisteredMapel: this.numberToBoolean(data.hasRegisteredMapel)
        }
    }
    static arrayFromSheet(data:SettingRaportSheetType[]):SettingRaportAppType[]{
        return data.map(this.fromSheet)
    }
    private static numberToBoolean( value: number ): boolean {
        if(typeof value !=='number') value = Number(value);
        
        if(isNaN(value)){
            value = 0
        }
        return value === 1;

    }
    
    private static convertStringToTypeStrukturRefrenceDescription(data:string):TypeStrukturRefrenceDescription{
        if(typeof data == 'string' && data !== ""){
            switch(data){
                case 'atp':
                    return 'atp';
                case 'cp':
                    return 'cp';
                case 'tp':
                    return 'tp';
                default:
                    return 'tp'
                
            }

        }
        return 'tp'
        
    }
    
    private static toRefrensiDeskripi(data:Record<string, any>):RefrensiDeskripsiMapel{
        return {
            kode_mapel: resolveString(data.kode_mapel),
            mapel_name: resolveString(data.mapel_name),
            kompetensi:DtoSettingRaport.convertStringToTypeStrukturRefrenceDescription(data.kompetensi) ?? 'tp'
        }
    }
    
    private static parseRefrensiDeskripsiMapel(data:any):RefrensiDeskripsiMapel[]{
        if(typeof data === 'string' && data !== ''){
            const parse = JSON.parse(data);
            if(Array.isArray(parse)){
                return parse.map(this.toRefrensiDeskripi)
            }
        }
        return []
    }

    static toSheet(data:SettingRaportAppType):SettingRaportSheetType{
        return {
            idbaris: resolveNumber(data.idbaris),
            rombel: resolveString(data.rombel),
            refrensi_deskripsi_mapel: JSON.stringify(data.refrensi_deskripsi_mapel),
            titimangsa_raport: formatDateSheet(data.titimangsa_raport),
            kepsek_name: resolveString(data.kepsek_name),
            kepsek_nip: resolveString(data.kepsek_nip),
            walikelas_name: resolveString(data.walikelas_name),
            walikelas_nip: resolveString(data.walikelas_nip),
            useTtd_walas: data.useTtd_walas ? 1:0,
            useTtd_kepsek: data.useTtd_kepsek ? 1:0,
            useStempel: data.useStempel ? 1:0,
            hasRegisteredMapel: data.hasRegisteredMapel ? 1:0
        }
    }
    static arrayToSheet(data:SettingRaportAppType[]):SettingRaportSheetType[]{
        return data.map(this.toSheet);
    }
}