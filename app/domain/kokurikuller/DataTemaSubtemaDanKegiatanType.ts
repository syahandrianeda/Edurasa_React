import type { UserFriends } from "~/types";
import type { KelompokKokurikulerAppType } from "~/types/kokurikuler/kelompok-kokurikuler-type";
import type { ProfilLulusanAppType } from "~/types/kokurikuler/profil-lulusan-sheet-type";
import type { faseMerdekaType } from "~/types/kurikulum/kurikulum-type";
import type { KoleksiTemaKokurikuler } from "./koleksi-kokurikuler-sekolah";

export type ProfilLulusanByUserInKegiatan = {
    user?: UserFriends,
    data_kokurikuler_id: number|null,
    // subdimensi_id:number[]
    profil_lulusan_user: ProfilLulusanAppType[]
}
export type KegiatanKokurikulerType = {
    idbaris:number,
    nama_kegiatan: string, 
    tujuan_akhir_kegiatan: string,
    profil_lulusan:ProfilLulusanAppType[]
    profil_lulusan_byUser: ProfilLulusanByUserInKegiatan[],
    profil_lulusan_id: number[]
    // user?:UserPtk
}
export type DataKegiatanDanCapaianKokurikuler = {
    jenis_kegiatan: string, 
    dataKegiatan:KegiatanKokurikulerType[]
}

export type DataSubTemaDanKegiatanKokurikuler = {
    subtema_id: number, 
    subtema: string,
    fase: faseMerdekaType,
    jenis_kegiatan: DataKegiatanDanCapaianKokurikuler[],
    tema: string,
}
export type DataTemaSubtemaDanKegiatanKokurikulerType = {
    tema: string;
    dataSubtema: DataSubTemaDanKegiatanKokurikuler[];
};

export type DataRekapKokurikuler  = KelompokKokurikulerAppType & {
 data: KoleksiTemaKokurikuler[];
}

