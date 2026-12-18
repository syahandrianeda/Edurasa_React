import type { faseMerdekaType } from "~/types/kurikulum/kurikulum-type";
import type { DataKegiatanDanCapaianKokurikuler } from "./DataTemaSubtemaDanKegiatanType";
import type { ProfilLulusanAppType, ProfilLulusanSheetType } from "~/types/kokurikuler/profil-lulusan-sheet-type";
import type { UserFriends } from "~/types";


export type ProfilLulusanByUserInKegiatan = {
    data_kokurikuler_id: number|null,
    user?: UserFriends,
    data_profil_lulusan: ProfilLulusanAppType[]
    data_profil_lulusan_sheet: ProfilLulusanSheetType[]
}
export interface DataKegiatanPadaJenisKegiatan {
    idbaris_kegiatan: number,
    nama_kegiatan: string,
    tujuan_akhir_kegiatan: string,
    data_profil_lulusan: ProfilLulusanAppType[]
    data_profil_lulusan_sheet: ProfilLulusanSheetType[]
    data_profil_lulusan_id: number[]
    data_profil_lulusan_by_user:ProfilLulusanByUserInKegiatan[]
    member_rombel:string[],
    jenis_kegiatan:string

}
/** interface ini merujuk sheet `kokurikuler_kegiatan` */
export interface JenisKegiatanSubtemaKokurikuler{
    jenis_kegiatan: string,
    data_kegiatan: DataKegiatanPadaJenisKegiatan[]


    // fase: faseMerdekaType
}

/** interface ini merujuk sheet `kokurikuler_tema` */
export interface KoleksiDataSubTemaKokurikuler {
    subtema_id: number, 
    subtema: string,
    fase: faseMerdekaType,
    data_jenis_kegiatan:JenisKegiatanSubtemaKokurikuler[],
    tema: string,
    data_kokurikuler_id:number[]
}

export interface KoleksiTemaKokurikuler {
    tema: string, 
    dataSubTema: KoleksiDataSubTemaKokurikuler[],
}