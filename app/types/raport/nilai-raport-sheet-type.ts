import type { TypeStrukturRefrenceDescription } from "~/domain/raport/types/TypeStrukturRefrenceDescription";
import type { BeratBadanIndukType, DeskripsiKeterampilanMapelIndukType, DeskripsiMapelIndukType, EkstrukurikulerBukuIndukType, KondisiKesehatanBukuIndukType, NilaiKeterampilanMapelIndukType, NilaiMapelIndukType, PredikatKeterampilanMapelIndukType, PredikatMapelIndukType, PrestasiBukuIndukType, RekapAbsensiBukuIndukType, SaranBukuIndukType, TinggiBadangIndukType, TitimangsaRaportBukuInduk, TitimangsaRaportBukuIndukSheet } from "../buku-induk/buku-induk-sheet-type";
import type { KompetensiTerrendahIndukType, KompetensiTertitnggiIndukType, PredikatTerendahKompetensiIndukType, PredikatTertinggiKompetensiIndukType } from "../buku-induk/PredikatTertinggiKompetensiIndukType";
import type { InterfaceMapel } from "../mapel/mapel"
import type { DeskripsiKdTerrendahType, DeskripsiKdTertinggiType } from "../buku-induk/DeskripsiKdTertinggiTerrendahType";
import type { RefrenceKompetensiMapelIndukType } from "../buku-induk/refrensi-deskripsi-buku-induk-type";
import type { EkskrakurikurikulerDataType } from "~/domain/ekstrakurikuler/ekstrakurikuler-type";
import type { KesehatanRaportInterface } from "~/domain/raport/types/KesehatanRaportInterface";
import type { BeratBadanRaportInterface } from "~/domain/raport/types/BeratBadanRaportInterface";
import type { PerkembanganFisikHalamanisiRaport } from "~/domain/raport/types/halaman-raport/HalamanIsiRaportType";
import type { PrestasiRaportInterface } from "~/domain/raport/types/PrestasiRaportInterface";

/** tipe data yang ditujukan untk spreadsheet nilai masing-masing jenjang pada tab 'nilai_raport' */
export const namaTabSheetNilaiRaport:string = 'nilai_raport'; /// tanpa embel-embel rombel/jenjang
export interface IdentitasRaport {
    idsiswa: number,
    namasiswa: string,
    rombel:string
    nis:string,
    nisn:string,
    tempatlahir:string
    tanggallahir:string
}

export interface SemesterTapelRaport {
    semester: number,
    tapelshort: number // contoh: 2324, 2526, 2627
}

export interface NilaiKeyMapel{
    [key: InterfaceMapel['kode']] : number|null|undefined
}

export interface DataDeskripsiRaportSheetType extends NilaiMapelIndukType, 
    PredikatMapelIndukType,
    PredikatTertinggiKompetensiIndukType,
    PredikatTerendahKompetensiIndukType,
    KompetensiTertitnggiIndukType,
    KompetensiTerrendahIndukType, 
    DeskripsiMapelIndukType,
    DeskripsiKdTertinggiType,
    DeskripsiKdTerrendahType,
    RefrenceKompetensiMapelIndukType    
    {
        
    }
export interface DataDeskripsiKeterampilanRaportSheet extends NilaiKeterampilanMapelIndukType,
    PredikatKeterampilanMapelIndukType ,
    DeskripsiKeterampilanMapelIndukType
    {}
    

export interface NilaiRaportSheetType extends 
    IdentitasRaport, 
    SemesterTapelRaport,
    TitimangsaRaportBukuIndukSheet,
    // Partial<NilaiMapelIndukType>,
    Partial<DataDeskripsiRaportSheetType>,
    Partial<EkstrukurikulerBukuIndukType>,
    Partial<KondisiKesehatanBukuIndukType>,
    Partial<TinggiBadangIndukType>,
    Partial<BeratBadanIndukType>,
    Partial<RekapAbsensiBukuIndukType>,
    Partial<PrestasiBukuIndukType>,
    Partial<SaranBukuIndukType>
    {
        idbaris:number,
        
}

export interface DeskripsiRaportAppType {
    kode: string,
    nama_mapel:string, 
    nilai_raport:number|null,
    id_max:number|null,
    id_min:number|null,
    predikat_max:string,
    predikat_min:string,
    description_max?:string,
    description_min?:string,
    kompetensi_type?:TypeStrukturRefrenceDescription
    predikat_mapel:string,
    deskripsi:string
}

export interface NilaiRaportAppType extends 
Omit<IdentitasRaport, 'tanggallahir'>, 
SemesterTapelRaport, 
Partial<TitimangsaRaportBukuInduk>,
Partial<SaranBukuIndukType>
{
    idbaris:number,
    tanggallahir: Date|null,
    /** dataNilai adalah data yang ada dimana key dan value sama persis seperti di spreadsheet nilai raport,  */
    dataNilai?:NilaiKeyMapel,
    dataNilaiKeterampilan?:NilaiKeyMapel,
    dataDeskripsiSpreadSheet?:Partial<DataDeskripsiRaportSheetType>,
    dataDeskripsiKeterampilanSpreadSheet?:Partial<DataDeskripsiKeterampilanRaportSheet>,

    dataDeskripsi?:DeskripsiRaportAppType[],
    dataDeskripsiKeterampilan?:Pick<DeskripsiRaportAppType,'kode'|'deskripsi'|'predikat_mapel'|'nama_mapel'>[],
    dataEkskul?: EkskrakurikurikulerDataType
    dataKesehatan?:KesehatanRaportInterface,
    
    dataTinggiBadan:TinggiBadangIndukType,
    dataBeratBadan:BeratBadanIndukType,
    dataAbsensi:RekapAbsensiBukuIndukType
    dataPrestasi:PrestasiRaportInterface[]

}