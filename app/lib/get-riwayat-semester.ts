
export type RiwayatSemesterType = {
  tapel: number;
  semester: 1 | 2;
};

export type RiwayatJenjangPerSemester = RiwayatSemesterType & {
    jenjang:number
}

export function getRiwayatSemester(
  jenjang: number,
  tanggalSaatIni: Date
): RiwayatSemesterType[] {
  // Validasi parameter
  if (!Number.isInteger(jenjang) || jenjang < 1) {
    throw new Error("Jenjang harus berupa bilangan bulat minimal 1.");
  }

  if (!(tanggalSaatIni instanceof Date) || isNaN(tanggalSaatIni.getTime())) {
    throw new Error("Tanggal saat ini tidak valid.");
  }

  const bulan = tanggalSaatIni.getMonth();
  const tahunKalender = tanggalSaatIni.getFullYear();

  // Menentukan tahun awal tahun pelajaran
  const tahunAwal = bulan >= 6 ? tahunKalender : tahunKalender - 1;

  // Menentukan semester saat ini
  const semesterSaatIni: 1 | 2 = bulan >= 6 ? 1 : 2;

  // Menghitung jumlah riwayat semester
  const jumlahRiwayat = (jenjang - 1) * 2 + (semesterSaatIni - 1);

  const result: RiwayatSemesterType[] = [];

  // Posisi awal: semester sebelum semester saat ini
  let tahun = tahunAwal;
  let semester: 1 | 2 = semesterSaatIni === 1 ? 2 : 1;

  for (let i = 0; i < jumlahRiwayat; i++) {
    // Membuat kode tahun pelajaran (YYZZ)
    const tapel = Number(
      `${String(tahun % 100).padStart(2, "0")}${String(
        (tahun + 1) % 100
      ).padStart(2, "0")}`
    );

    result.push({
      tapel,
      semester,
    });

    // Mundur satu semester
    if (semester === 2) {
      semester = 1;
    } else {
      semester = 2;
      tahun -= 1;
    }
  }

  return result;
}


export function getRiwayatSemesterWithJenjang(
  jenjang: number,
  tanggalSaatIni: Date
): RiwayatJenjangPerSemester[] {
  if (!Number.isInteger(jenjang) || jenjang < 1) {
    throw new Error("Jenjang harus berupa bilangan bulat minimal 1.");
  }

  if (!(tanggalSaatIni instanceof Date) || isNaN(tanggalSaatIni.getTime())) {
    throw new Error("Tanggal saat ini tidak valid.");
  }

  const bulan = tanggalSaatIni.getMonth();
  const tahunKalender = tanggalSaatIni.getFullYear();

  // Menentukan tahun awal tahun pelajaran
  const tahunAwal =
    bulan >= 6 ? tahunKalender : tahunKalender-1

  // Menentukan semester saat ini
  const semesterSaatIni: 1 | 2 = bulan >= 6 ? 1 : 2;

  // Menghitung jumlah riwayat semester
  const jumlahRiwayat =
    (jenjang - 1) * 2 + (semesterSaatIni - 1);

  const result: RiwayatJenjangPerSemester[] = [];

  let semester: 1 | 2 = semesterSaatIni === 1 ? 2 : 1;
  let tahun = semesterSaatIni === 2 ? tahunAwal : tahunAwal-1;

  for (let i = 0; i < jumlahRiwayat; i++) {
    const tapel = Number(
      `${String(tahun % 100).padStart(2, "0")}${String(
        (tahun + 1) % 100
      ).padStart(2, "0")}`
    );

    // Menentukan jenjang berdasarkan riwayat semester
    /**
     *  jenjang - Math.floor((i + (semesterSaatIni === 1 ? 0 : 1)) / 2) - 1;
     */
    const jenjangRiwayat =
      jenjang - Math.floor(
        (i + (semesterSaatIni === 1 ? 2 : 1)) / 2 
      );

    result.push({
      tapel,
      semester,
      jenjang: jenjangRiwayat,
    });

    // Mundur satu semester
    if (semester === 2) {
      semester = 1;
    } else {
      semester = 2;
      tahun -= 1;
    }
  }

  return result;
}



export function riwayatTapelJenjangSiswa(
  masuk_tgl: Date,
  kelas_awal: number,
  kelas_akhir: number,
  keluar_tgl?: Date | null
): RiwayatJenjangPerSemester[] {
  // Validasi kelas
  if (
    !Number.isInteger(kelas_awal) ||
    !Number.isInteger(kelas_akhir) ||
    kelas_awal < 1 ||
    kelas_akhir < kelas_awal
  ) {
    throw new Error("Kelas tidak valid.");
  }

  // Validasi tanggal masuk
  if (
    !(masuk_tgl instanceof Date) ||
    isNaN(masuk_tgl.getTime())
  ) {
    throw new Error("Tanggal masuk tidak valid.");
  }

  // Validasi tanggal keluar
  if (
    keluar_tgl != null &&
    (
      !(keluar_tgl instanceof Date) ||
      isNaN(keluar_tgl.getTime())
    )
  ) {
    throw new Error("Tanggal keluar tidak valid.");
  }

  // Tanggal akhir: tanggal keluar atau tanggal sekarang
  const tanggalAkhir = keluar_tgl ?? new Date();

  if (tanggalAkhir < masuk_tgl) {
    throw new Error("Tanggal keluar tidak boleh sebelum tanggal masuk.");
  }

  // Menentukan tahun pelajaran dan semester
  const getPeriode = (tanggal: Date) => {
    const bulan = tanggal.getMonth();
    const tahun = tanggal.getFullYear();

    return {
      tahunAwal: bulan >= 6 ? tahun : tahun - 1,
      semester: (bulan >= 6 ? 1 : 2) as 1 | 2,
    };
  };

  const periodeMulai = getPeriode(masuk_tgl);
  const periodeAkhir = getPeriode(tanggalAkhir);

  // Mengubah tahun pelajaran dan semester menjadi posisi angka
  const getPosisiSemester = (
    tahun: number,
    semester: 1 | 2
  ) => tahun * 2 + semester - 1;

  const posisiMulai = getPosisiSemester(
    periodeMulai.tahunAwal,
    periodeMulai.semester
  );

  const posisiAkhir = getPosisiSemester(
    periodeAkhir.tahunAwal,
    periodeAkhir.semester
  );

  const result: RiwayatJenjangPerSemester[] = [];

  // if(posisiAkhir >=16){
  //   throw new Error("Periksa tanggal masuk siswa");
  // }
  // Menelusuri riwayat dari semester terbaru ke terlama
  for (
    let posisi = posisiAkhir;
    posisi >= posisiMulai;
    posisi--
  ) {
    const tahunAwal = Math.floor(posisi / 2);
    const semester = (posisi % 2 + 1) as 1 | 2;

    // Membentuk kode tahun pelajaran YYZZ
    const tapel = Number(
      `${String(tahunAwal % 100).padStart(2, "0")}${String(
        (tahunAwal + 1) % 100
      ).padStart(2, "0")}`
    );

    // Menghitung selisih tahun pelajaran dari periode terakhir
    const selisihTahun =
      periodeAkhir.tahunAwal - tahunAwal;

    // Menghitung jenjang dengan batas minimal kelas_awal
    const jenjang = Math.max(
      kelas_awal,
      kelas_akhir - selisihTahun
    );

    result.push({
      tapel,
      semester,
      jenjang,
    });
  }

  return result;
}