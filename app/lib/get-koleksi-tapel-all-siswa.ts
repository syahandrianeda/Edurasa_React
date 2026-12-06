import type { SiswaType } from "~/types/siswa";
import { riwayatTapelJenjangSiswa, type RiwayatJenjangPerSemester } from "./get-riwayat-semester";
import { getNumberFromString } from "./get-number";
import { currentTapel, currentTapelProperties } from "./current-tapel";

type SiswaRiwayatType = {
  masuk_tgl: Date;
  kelas_awal: number;
  kelas_akhir: number;
  keluar_tgl?: Date | null;
};

export function getKoleksiRiwayatSeluruhSiswaAktif(
  dataSiswa: SiswaType[],
  currentJenjang:number
): RiwayatJenjangPerSemester[] {
  const koleksi = new Map<string, RiwayatJenjangPerSemester>();
  const firstYearCurrentTapel = currentTapelProperties({variant:'firstYear'})
  const defaultMasukTanggal = new Date(Number(firstYearCurrentTapel),7, 1)
  for (const siswa of dataSiswa) {
    const riwayat = riwayatTapelJenjangSiswa(
      siswa?.masuk_tgl ?? defaultMasukTanggal,
      // getNumberFromString(siswa.awal_kelas ?? 1),
      1,
      // siswa.kelas_akhir,
      currentJenjang,
      undefined
      // siswa.keluar_tgl
    );

    for (const item of riwayat) {
      const uniqueKey = `${item.tapel}-${item.semester}-${item.jenjang}`;

      if (!koleksi.has(uniqueKey)) {
        koleksi.set(uniqueKey, {
          tapel: item.tapel,
          semester: item.semester,
          jenjang: item.jenjang,
        });
      }
    }
  }

  return Array.from(koleksi.values()).sort((a, b) => {
    return (
      b.tapel - a.tapel ||
      b.semester - a.semester ||
      b.jenjang - a.jenjang
    );
  });
}


export function getKoleksiRiwayatSeluruhSiswa(
  dataSiswa: SiswaType[]
): RiwayatJenjangPerSemester[] {
  const koleksi = new Map<string, RiwayatJenjangPerSemester>();
  
  const firstYearCurrentTapel = currentTapelProperties({variant:'firstYear'})
  const defaultMasukTanggal = new Date(Number(firstYearCurrentTapel),7, 1)

  for (const siswa of dataSiswa) {
    const kelas_awal = getNumberFromString(siswa.awal_kelas ?? 0);
    const kelas_akhir = siswa.kelas_keluar ? getNumberFromString(siswa.kelas_keluar) : siswa.jenjang > 6 ? 6: siswa.jenjang;
    const keluar_tgl = siswa.aktif === 'aktif'? undefined: siswa.keluar_tgl
    const riwayat = riwayatTapelJenjangSiswa(
      siswa?.masuk_tgl ?? defaultMasukTanggal,
      kelas_awal,
      kelas_akhir,
      keluar_tgl
    );

    for (const item of riwayat) {
      const uniqueKey = `${item.tapel}-${item.semester}-${item.jenjang}`;

      if (!koleksi.has(uniqueKey)) {
        koleksi.set(uniqueKey, {
          tapel: item.tapel,
          semester: item.semester,
          jenjang: item.jenjang,
        });
      }
    }
  }

  return Array.from(koleksi.values()).sort((a, b) => {
    return (
      b.tapel - a.tapel ||
      b.semester - a.semester ||
      b.jenjang - a.jenjang
    );
  });
}
