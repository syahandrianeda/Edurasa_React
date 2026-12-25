import { keySpreadSheetNilaiRaportSiap } from "~/domain/raport/types/olah-deskripsi/key-mapel-sheet-nilai-raport";
import type { DataSettingOlahDeskripsiType } from "~/domain/raport/types/olah-deskripsi/setting-olah-deskripsi";
import type { TypeStrukturRefrenceDescription } from "~/domain/raport/types/TypeStrukturRefrenceDescription";
import type { DeskripsiMapelIndukType } from "~/types/buku-induk/buku-induk-sheet-type";
import type { DeskripsiKdTerrendahType, DeskripsiKdTertinggiType } from "~/types/buku-induk/DeskripsiKdTertinggiTerrendahType";
import type { KompetensiTerrendahIndukType, KompetensiTertitnggiIndukType, PredikatTerendahKompetensiIndukType, PredikatTertinggiKompetensiIndukType } from "~/types/buku-induk/PredikatTertinggiKompetensiIndukType";
import type { RefrenceKompetensiMapelIndukType } from "~/types/buku-induk/refrensi-deskripsi-buku-induk-type";
import type { DataDeskripsiRaportSheetType, DeskripsiRaportAppType, NilaiRaportSheetType } from "~/types/raport/nilai-raport-sheet-type";

export default class DtoNilaiDeskripsiRaport{
    static toDeskripsiRaportSheetType(data: DeskripsiRaportAppType){
        
        const keySpreadshet = keySpreadSheetNilaiRaportSiap(data.kode);
        const resultDeskripsi:DataDeskripsiRaportSheetType = Object.create(null);
        for(const [key, value] of Object.entries(data)){
            // if(key === keySpreadshet.mapel_description){
            if(key === 'deskripsi'){
                (resultDeskripsi as DeskripsiMapelIndukType)[keySpreadshet.mapel_deskripsi as keyof DeskripsiMapelIndukType] = value;
            };

            if(key === 'id_max'){
                (resultDeskripsi as KompetensiTertitnggiIndukType)[keySpreadshet.mapel_kdmaks as keyof KompetensiTertitnggiIndukType] = typeof value === "number"
                            ? value
                            : typeof value === "string" && value.trim() !== ""
                                ? Number.isFinite(Number(value)) ? Number(value) : 0
                                : 0;
            }

            if(key === 'id_min'){
                (resultDeskripsi as KompetensiTerrendahIndukType)[keySpreadshet.mapel_kdmin as keyof KompetensiTerrendahIndukType] = typeof value === "number"
                            ? value
                            : typeof value === "string" && value.trim() !== ""
                                ? Number.isFinite(Number(value)) ? Number(value) : 0
                                : 0;
            }
            
            if(key === 'description_max'){
                (resultDeskripsi as DeskripsiKdTertinggiType)[keySpreadshet.mapel_deskripsi_kdmaks as keyof DeskripsiKdTertinggiType] = value
            }

            if(key === 'description_min'){
                (resultDeskripsi as DeskripsiKdTerrendahType)[keySpreadshet.mapel_deskripsi_kdmin as keyof DeskripsiKdTerrendahType] = value
            }
            if(key === 'predikat_max'){
                (resultDeskripsi as PredikatTertinggiKompetensiIndukType)[keySpreadshet.mapel_predikat_kdmaks as keyof PredikatTertinggiKompetensiIndukType] = value
            }
            
            if(key === 'predikat_min'){
                (resultDeskripsi as PredikatTerendahKompetensiIndukType)[keySpreadshet.mapel_predikat_kdmin as keyof PredikatTerendahKompetensiIndukType] = value
            }

            if(key === 'kompetensi_selected'){
                (resultDeskripsi as RefrenceKompetensiMapelIndukType)[keySpreadshet.mapel_refrence as keyof RefrenceKompetensiMapelIndukType] = value !=='' ? value as TypeStrukturRefrenceDescription: null
            }
            
        }
        return resultDeskripsi

    }
    static arrayToDeskripsiInduk(data:DeskripsiRaportAppType[]){
        return data.map(this.toDeskripsiRaportSheetType)
    }
    static fromOlahDeskripsiToNilaiRaportSheetType(source:DataSettingOlahDeskripsiType):Pick<NilaiRaportSheetType,"idbaris"|"idsiswa"|keyof DataDeskripsiRaportSheetType>{
        const dataDeskripsi = source.data;
        const keySpreadshet = keySpreadSheetNilaiRaportSiap(dataDeskripsi.kode);
        const resultDeskripsi:DataDeskripsiRaportSheetType = Object.create(null);
        for(const [key, value] of Object.entries(dataDeskripsi)){
            // if(key === keySpreadshet.mapel_description){
            if(key === 'deskripsi'){
                (resultDeskripsi as DeskripsiMapelIndukType)[keySpreadshet.mapel_deskripsi as keyof DeskripsiMapelIndukType] = value;
            };

            if(key === 'id_max'){
                (resultDeskripsi as KompetensiTertitnggiIndukType)[keySpreadshet.mapel_kdmaks as keyof KompetensiTertitnggiIndukType] = typeof value === "number"
                            ? value
                            : typeof value === "string" && value.trim() !== ""
                                ? Number.isFinite(Number(value)) ? Number(value) : 0
                                : 0;
            }

            if(key === 'id_min'){
                (resultDeskripsi as KompetensiTerrendahIndukType)[keySpreadshet.mapel_kdmin as keyof KompetensiTerrendahIndukType] = typeof value === "number"
                            ? value
                            : typeof value === "string" && value.trim() !== ""
                                ? Number.isFinite(Number(value)) ? Number(value) : 0
                                : 0;
            }
            
            if(key === 'description_max'){
                (resultDeskripsi as DeskripsiKdTertinggiType)[keySpreadshet.mapel_deskripsi_kdmaks as keyof DeskripsiKdTertinggiType] = value
            }

            if(key === 'description_min'){
                (resultDeskripsi as DeskripsiKdTerrendahType)[keySpreadshet.mapel_deskripsi_kdmin as keyof DeskripsiKdTerrendahType] = value
            }
            if(key === 'predikat_max'){
                (resultDeskripsi as PredikatTertinggiKompetensiIndukType)[keySpreadshet.mapel_predikat_kdmaks as keyof PredikatTertinggiKompetensiIndukType] = value
            }
            
            if(key === 'predikat_min'){
                (resultDeskripsi as PredikatTerendahKompetensiIndukType)[keySpreadshet.mapel_predikat_kdmin as keyof PredikatTerendahKompetensiIndukType] = value
            }

            if(key === 'kompetensi_selected'){
                (resultDeskripsi as RefrenceKompetensiMapelIndukType)[keySpreadshet.mapel_refrence as keyof RefrenceKompetensiMapelIndukType] = value !=='' ? value as TypeStrukturRefrenceDescription: null
            }
            
        }

        return {
            idbaris: source.idbaris,
            idsiswa:source.siswa.data.id,
            ...resultDeskripsi
        }
    }
    static arrayFromOlahDeskripsiToNilaiRaportSheetType(source:DataSettingOlahDeskripsiType[]): Pick<NilaiRaportSheetType,"idbaris"|"idsiswa"|keyof DataDeskripsiRaportSheetType>[]{
        return source.map(this.fromOlahDeskripsiToNilaiRaportSheetType);
    }
}