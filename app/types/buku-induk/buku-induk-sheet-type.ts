import type { JenisKurikulumType } from "~/domain/kurikulum/jenis-kurikulum-type"
import type { DeskripsiKdTerrendahType, DeskripsiKdTertinggiType } from "./DeskripsiKdTertinggiTerrendahType"
import type { KompetensiTerrendahIndukType, KompetensiTertitnggiIndukType } from "./PredikatTertinggiKompetensiIndukType"

export interface IdentitasTapelBukuIndukType {
    kurikulum:JenisKurikulumType,
    rombel:string,
    jenjang:number, 
    semester:number,
    walikelas:string,
    walikelas_nip:string,
    kepsek:string,
    kepsek_nip:string
}
export interface IdentitasBukuIndukType extends IdentitasTapelBukuIndukType {
    tokensiswa:number
    nama:string,
    agama:string,
    aktif:string,
    tempat_lahir: string, 
    tanggal_lahir:Date, 
    gender: string,
    masuk_tgl:Date,
    keluar_tgl:Date|null,
    kelas_terakhir:string|null, 
    awal_kelas:string, 
    
    nis:string, 
    nisn: string,
    
}
export interface NilaiMapelIndukType {
    PAI         : number|null,
    PKRIS       : number|null,
    PKATO       : number|null,
    PHIND       : number|null,
    PBUDH       : number|null,
    PKHONG      : number|null,
    PA          : number|null,
    PKN: number|null,
    BINDO: number|null,
    MTK: number|null,
    IPA: number|null,
    IPAS: number|null,
    PJOK: number|null,
    SBDP: number|null,
    RUPA: number|null,
    BSUND: number|null
    BING: number|null
    KODING: number|null
}
export interface KkmMapelIndukType {
    PAI_kkm: number|null,
    PKRIS_kkm: number|null,
    PKATO_kkm: number|null,
    PHIND_kkm: number|null,
    PBUDH_kkm: number|null,
    PKHONG_kkm: number|null,
    PA_kkm: number|null,
    PKN_kkm: number|null,
    BINDO_kkm: number|null,
    MTK_kkm: number|null,
    IPA_kkm: number|null,
    IPAS_kkm: number|null,
    PJOK_kkm: number|null,
    SBDP_kkm: number|null,
    RUPA_kkm: number|null,
    BSUND_kkm: number|null
    BING_kkm: number|null
    KODING_kkm: number|null
}

export interface PredikatMapelIndukType {
    PAI_predikat: string,
    PKRIS_predikat: string,
    PKATO_predikat: string,
    PHIND_predikat: string,
    PBUDH_predikat: string,
    PKHONG_predikat: string,
    PA_predikat: string,
    PKN_predikat: string,
    BINDO_predikat: string,
    MTK_predikat: string,
    IPA_predikat: string,
    IPAS_predikat: string,
    PJOK_predikat: string,
    SBDP_predikat: string,
    RUPA_predikat: string,
    BSUND_predikat: string
    BING_predikat: string
    KODING_predikat: string
}

export interface DeskripsiMapelIndukType {
    PAI_deskripsi: string,
    PKRIS_deskripsi: string,
    PKATO_deskripsi: string,
    PHIND_deskripsi: string,
    PBUDH_deskripsi: string,
    PKHONG_deskripsi: string,
    PA_deskripsi: string,
    PKN_deskripsi: string,
    BINDO_deskripsi: string,
    MTK_deskripsi: string,
    IPA_deskripsi: string,
    IPAS_deskripsi: string,
    PJOK_deskripsi: string,
    SBDP_deskripsi: string,
    RUPA_deskripsi: string,
    BSUND_deskripsi: string
    BING_deskripsi: string
    KODING_deskripsi: string
}

export interface NilaiKeterampilanMapelIndukType {
    PAI_K: number|null,
    PKRIS_K: number|null,
    PKATO_K: number|null,
    PHIND_K: number|null,
    PBUDH_K: number|null,
    PKHONG_K: number|null,
    PA_K: number|null,
    PKN_K: number|null,
    BINDO_K: number|null,
    MTK_K: number|null,
    IPA_K: number|null,
    IPAS_K: number|null,
    PJOK_K: number|null,
    SBDP_K: number|null,
    RUPA_K: number|null,
    BSUND_K: number|null
    BING_K: number|null
    KODING_K: number|null
}
export interface TinggiBadangIndukType{
    TINGGIBADAN_SEMESTER_1: number|null;
    TINGGIBADAN_SEMESTER_2: number|null
}
export interface BeratBadanIndukType{    
    BERATBADAN_SEMESTER_1	:number|null,
    BERATBADAN_SEMESTER_2   : number|null
}
export interface PredikatKeterampilanMapelIndukType {
    PAI_K_predikat: string,
    PKRIS_K_predikat: string,
    PKATO_K_predikat: string,
    PHIND_K_predikat: string,
    PBUDH_K_predikat: string,
    PKHONG_K_predikat: string,
    PA_K_predikat: string,
    PKN_K_predikat: string,
    BINDO_K_predikat: string,
    MTK_K_predikat: string,
    IPA_K_predikat: string,
    IPAS_K_predikat: string,
    PJOK_K_predikat: string,
    SBDP_K_predikat: string,
    RUPA_K_predikat: string,
    BSUND_K_predikat: string
    BING_K_predikat: string
    KODING_K_predikat: string
}

export interface DeskripsiKeterampilanMapelIndukType {
    PAI_K_deskripsi: string,
    PKRIS_K_deskripsi: string,
    PKATO_K_deskripsi: string,
    PHIND_K_deskripsi: string,
    PBUDH_K_deskripsi: string,
    PKHONG_K_deskripsi: string,
    PA_K_deskripsi: string,
    PKN_K_deskripsi: string,
    BINDO_K_deskripsi: string,
    MTK_K_deskripsi: string,
    IPA_K_deskripsi: string,
    IPAS_K_deskripsi: string,
    PJOK_K_deskripsi: string,
    SBDP_K_deskripsi: string,
    RUPA_K_deskripsi: string,
    BSUND_K_deskripsi: string
    BING_K_deskripsi: string
    KODING_K_deskripsi: string
}
export interface EkstrukurikulerBukuIndukType{
    EKSKUL_1_NAMA	            : string,
    EKSKUL_1_NILAI	            : string,
    EKSKUL_1_KETERANGAN	        : string,
    EKSKUL_2_NAMA	            : string,
    EKSKUL_2_NILAI	            : string,
    EKSKUL_2_KETERANGAN         : string,
    EKSKUL_3_NAMA	            : string,
    EKSKUL_3_NILAI	            : string,
    EKSKUL_3_KETERANGAN         : string,
}
export interface TitimangsaRaportBukuInduk {
    TITIMANGSA_RAPORT: Date 
}
export interface TitimangsaRaportBukuIndukSheet {
    TITIMANGSA_RAPORT: string
}
export interface KondisiKesehatanBukuIndukType {
    PENDENGARAN	:string,
    PENGLIHATAN	:string,
    GIGI	: string,
    KESEHATANLAIN: string
}
export interface RekapAbsensiBukuIndukType{
    Sakit	:number|null,
    Ijin	:number|null,
    Alpa: number|null
}
export interface PrestasiBukuIndukType{
    PRESTASI_1_NAMA	: string,
    PRESTASI_1_KETERANGAN	: string
    PRESTASI_2_NAMA	: string
    PRESTASI_2_KETERANGAN	:string
    PRESTASI_3_NAMA	:string
    PRESTASI_3_KETERANGAN :string,
    
}
export interface SaranBukuIndukType{
    SARAN: string
}
export interface SpiritualBukuIndukType{
    K1_predikat	: string
    K1_deskripsi	:string
}
export interface SosialBukuIndukType{
    K2_predikat	:string
    K2_deskripsi : string
}
export interface BukuIndukSheetType extends 
        IdentitasBukuIndukType, 
        Partial<NilaiMapelIndukType>,
        Partial<KkmMapelIndukType>,
        Partial<PredikatMapelIndukType>,
        Partial<DeskripsiMapelIndukType>,
        Partial<NilaiKeterampilanMapelIndukType>,
        Partial<PredikatKeterampilanMapelIndukType>,
        Partial<DeskripsiKeterampilanMapelIndukType>,
        Partial<TinggiBadangIndukType>,
        Partial<BeratBadanIndukType>,
        Partial<KondisiKesehatanBukuIndukType>,
        Partial<EkstrukurikulerBukuIndukType>,
        Partial<TitimangsaRaportBukuInduk>,
        Partial<RekapAbsensiBukuIndukType>,
        Partial<PrestasiBukuIndukType>,
        Partial<SpiritualBukuIndukType>,
        Partial<SosialBukuIndukType>,
        Partial<SaranBukuIndukType>,
        Partial<KompetensiTertitnggiIndukType>,
        Partial<KompetensiTerrendahIndukType>,
        Partial<DeskripsiKdTerrendahType>,
        Partial<DeskripsiKdTertinggiType>
    {
    idbaris:number,
}