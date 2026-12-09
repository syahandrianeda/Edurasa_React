import type { SettingMapelDeskripsi } from "./setting-olah-deskripsi";

export function keySpreadSheetNilaiRaportSiap(kode:string):Record<string, string>{
        return {
            mapel_predikat: `${kode}_predikat`,
            mapel_deskripsi: `${kode}_deskripsi`,
            mapel_kdmin: `kdmin_${kode}`,
            mapel_kdmaks: `kdmaks_${kode}`,
            mapel_predikat_kdmaks: `predikat_kdmaks_${kode}`,
            mapel_predikat_kdmin:  `predikat_kdmin_${kode}`,
            mapel_refrence:`${kode}_kompetensi`,
            mapel_deskripsi_kdmaks:`deskripsi_kdmaks_${kode}`,
            mapel_deskripsi_kdmin:`deskripsi_kdmin_${kode}`,
            
        }
    }

export function keySettingMapelDeskripsi(data:SettingMapelDeskripsi):Record<string,any>{
    const kode = data.kode;

    return {
        mapel_predikat: `${kode}_predikat`,
        mapel_deskripsi: `${kode}_deskripsi`,
        mapel_kdmin: `kdmin_${kode}`,
        mapel_kdmaks: `kdmaks_${kode}`,
        mapel_predikat_kdmaks: `predikat_kdmaks_${kode}`,
        mapel_predikat_kdmin:  `predikat_kdmin_${kode}`,
        mapel_refrence:`${kode}_kompetensi`,
        mapel_deskripsi_kdmaks:`deskripsi_kdmaks_${kode}`,
        mapel_deskripsi_kdmin:`deskripsi_kdmin_${kode}`,
    }
}