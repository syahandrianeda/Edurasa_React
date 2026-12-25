import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";


export default [
    layout("layouts/auth-layout.tsx",[
        route("login","routes/login.tsx"),
    ]),
    layout("layouts/home-layout.tsx",[
        index("routes/home.tsx"),
        route("about","routes/about.tsx"),
        
    ]),

    
    layout("layouts/menu-layout.tsx",[
        route("menu","routes/app-menu.tsx"), 
    ]),
    
    layout("layouts/app-layout.tsx",[

        layout('layouts/sub-layouts/sub-setting-sekolah.tsx',[
            ...prefix('setting-sekolah',[
                index('routes/redirect-setting-sekolah.tsx'),
                route('tempat-tugas',"routes/data-sekolah.tsx"),
                route('riwayat-tempat-tugas',"routes/riwayat-tempat-tugas.tsx"),
                ]),
            ]),
        layout("layouts/provider-layout/app-provider-service.tsx",[
            layout("layouts/sub-layouts/sub-profile.tsx",[
                ...prefix('profile',[
                    index("routes/profile/index-redirect-profile.tsx"),
                    route("about","routes/profile/about.tsx"), 
                     ])
            ]),
            layout("layouts/sub-layouts/sub-buku-induk.tsx",[
                ...prefix("buku-induk",[
                    index("routes/buku-induk/redirect-ringkasan.tsx"),
                    route("ringkasan","routes/buku-induk/ringkasan.tsx"),
                    route("rekap","routes/buku-induk/rekap-induk.tsx"),
                    // route("arsip-siswa","routes/buku-induk/arsip-siswa.tsx"),
                    // route("klepper-induk","routes/buku-induk/arsip-siswa.tsx"),
                    // route("klepper-angkatan","routes/buku-induk/arsip-siswa.tsx"),
                    // route("data-ijazah","routes/buku-induk/arsip-siswa.tsx"),

                ])
            ]),
            layout("layouts/sub-layouts/sub-data-siswa.tsx",[
                ...prefix('kesiswaan',[
                    index('routes/kesiswaan.tsx'),
                    route("rombelku","routes/data-siswa.tsx"),
                    route("jenjangku","routes/data-siswa-jenjang.tsx"),
                    route("mutasi-masuk","routes/mutasi-masuk.tsx"),
                    route("mutasi-keluar","routes/mutasi-keluar.tsx"),
                    route("laporan-mutasi","routes/laporan-mutasi.tsx"),
                    route("statistik-umur","routes/statistik-umur.tsx"),
                    route("statistik-agama","routes/statistik-agama.tsx"),
                    route("cari-siswa","routes/cari-siswa.tsx"),
                    route("format","routes/format-siswa.tsx"),
                    route("input-siswa","routes/input-siswa.tsx"),
                    route("import-file-pd-siswa","routes/import-file-pd-siswa.tsx"),
                    route("update-data-siswa","routes/update-data-siswa.tsx"),
                    route("sinkron-dapodik","routes/sinkron-dapodik.tsx"),
                ]),
            ]),
            layout("layouts/sub-layouts/sub-absensi-siswa.tsx",[
                ...prefix('absensi-siswa',[
                    index("routes/absensi-siswa.tsx"),
                    route("absensi-hari-ini","routes/absensi/absensi-siswa.tsx"),
                    route("keterangan-kaldik","routes/absensi/keterangan-kaldik.tsx"),
                    route("absensi-bulanan","routes/absensi/absensi-bulanan.tsx"),
                    route("rekap-absensi-siswa","routes/absensi/rekap-absensi-siswa.tsx"),
                    route("rekap-semester-siswa","routes/absensi/rekap-absensi-semester.tsx"),
                    route("rekap-sia-semester","routes/absensi/rekap-sia-semester.tsx"),
                    route("statistik-absensi-bulanan","routes/absensi/statistik-absensi-bulanan.tsx"),
                    route("statistik-absensi-semester","routes/absensi/statistik-absensi-semester.tsx"),
                ])
            ]),
            layout("layouts/sub-layouts/sub-kaldik.tsx",[
                ...prefix('kaldik',[
                    index("routes/kaldik.tsx"),
                    route("keterangan-kaldik", "routes/kaldik/keterangan-kaldik.tsx"),
                    route("kaldik-semester-1", "routes/kaldik/kaldik-semester-1.tsx"),
                    route("kaldik-semester-2", "routes/kaldik/kaldik-semester-2.tsx"),
                    route("kaldik-setahun", "routes/kaldik/kaldik-setahun.tsx"),
                    route("hari-efektif-semester-1", "routes/kaldik/hari-efektif-semester-1.tsx"),
                    route("hari-efektif-semester-2", "routes/kaldik/hari-efektif-semester-2.tsx"),
                    route("hari-belajar-semester-1", "routes/kaldik/hari-belajar-semester-1.tsx"),
                    route("hari-belajar-semester-2", "routes/kaldik/hari-belajar-semester-2.tsx"),
                    route("jam-belajar-semester-1", "routes/kaldik/jam-belajar-semester-1.tsx"),
                    route("jam-belajar-semester-2", "routes/kaldik/jam-belajar-semester-2.tsx"),
                ])
            ]),
            layout("layouts/sub-layouts/sub-kurikulum.tsx",[
                ...prefix('kurikulum',[
                    index("routes/kurikulum/index-redirect-kurikulum.tsx"),
                    route("cp","routes/kurikulum/cp-page.tsx"),
                    route("tp","routes/kurikulum/tp-page.tsx"),
                    route("atp","routes/kurikulum/atp-page.tsx"),
                    route("mapel","routes/kurikulum/mapel-route.tsx"),
                    route("jadwal-pelajaran","routes/kurikulum/jadwal-pelajaran.tsx"),
                    route("all-jadwal-pelajaran","routes/kurikulum/jadwal-pelajaran-all.tsx"),
                    route("program-tahunan","routes/kurikulum/program-tahunan.tsx"),
                    route("program-semester","routes/kurikulum/program-semester.tsx"),
                    route("setting-kktp","routes/kurikulum/setting-kurikulum-kktp-route.tsx"),
                    // route("alokasi-waktu","routes/kurikulum/alokasi-waktu.tsx"),
                ])
            ]),
            layout("layouts/sub-layouts/sub-bank-soal.tsx",[
                ...prefix('bank-soal',[
                    index("routes/bank-soal/index-redirect-bank-soal.tsx"),
                    route("create-item-soal","routes/bank-soal/create-item-soal.tsx"),
                    route("create-items-soal","routes/bank-soal/upload-masal-soal.tsx"),
                    route("koleksi-bank-soal","routes/bank-soal/koleksi-bank-soal.tsx"),
                    route("create-paket-soal","routes/bank-soal/create-paket-soal.tsx"),
                    route("koleksi-paket-soal","routes/bank-soal/koleksi-paket-soal.tsx"),
                    route("taksonomi-bloom","routes/bank-soal/taksonomi-bloom.tsx"),

                ],
                )
            ]),
            layout("layouts/sub-layouts/sub-asessment.tsx",[
                ...prefix('penilaian',[
                    index('routes/penilaian/redirect-penilaian-route.tsx'),
                    route("list-penilaian", "routes/penilaian/list-penilaian-route.tsx"),
                    route("kompetensi-tagihan-penilaian", "routes/penilaian/kompetensi-tagihan-penilaian-route.tsx"),
                    route("tagihan-harian", "routes/penilaian/tagihan-harian-route.tsx"),
                    route("remedial-pengayaan", "routes/penilaian/remedial-pengayaan-route.tsx"),
                    route("tagihan-mid-semester", "routes/penilaian/tagihan-mid-semester-route.tsx"),
                    route("tagihan-akhir-semester", "routes/penilaian/tagihan-tagihan-akhir-semester-route.tsx"),
                    route("rekap-per-tagihan", "routes/penilaian/rekap-per-tagihan-route.tsx"),
                ])
            ]),
            layout("layouts/sub-layouts/sub-buku-raport.tsx", [
                ...prefix('raport',[
                    index('routes/raport/redirect-sampul-raport.tsx'),
                    route('sampul-raport','routes/raport/sampul-raport-route.tsx'),
                    route('Halaman-isi','routes/raport/halaman-isi-raport-route.tsx'),
                    route('e-raport-helper','routes/raport/e-raport-helper-route.tsx'),
                    route('setting-kktp','routes/raport/setting-kktp-route.tsx'),
                    route('refrensi-deskripsi-raport','routes/raport/refrensi-deskripsi-raport-route.tsx'),
                    route('setting-predikat','routes/raport/setting-predikat-raport-route.tsx'),
                    route('setting-titimangsa','routes/raport/setting-titimangsa-raport-route.tsx'),
                    route('olah-nilai-raport','routes/raport/olah-nilai-raport-route.tsx'),
                    route('nilai-raport-perbandingan','routes/raport/nilai-raport-perbandingan-route.tsx'),
                    route('olah-deskripsi-raport','routes/raport/olah-deskripsi-raport-route.tsx'),
                    route('anggota-ekskul','routes/raport/anggota-ekskul-route.tsx'),
                    route('ekskul-nilai','routes/raport/ekskul-nilai-route.tsx'),
                    route('perkembangan-fisik','routes/raport/perkembangan-fisik-route.tsx'),
                    route('data-kesehatan','routes/raport/data-kesehatan-route.tsx'),
                    route('rekap-absensi-raport','routes/raport/rekap-absensi-raport-route.tsx'),
                    route('prestasi-siswa','routes/raport/prestasi-siswa-route.tsx'),
                    route('validasi-data-siswa','routes/raport/validasi-data-siswa-route.tsx'),
                    route('saran-wali-kelas','routes/raport/saran-wali-kelas-route.tsx'),
                    route('kokurikuler-setting','routes/raport/kokurikuler-setting-route.tsx'),
                    route('kelompok-kokurikuler','routes/raport/kelompok-kokurikuler-route.tsx'),
                    route('all-kokurikuler','routes/raport/all-kokurikuler-route.tsx'),
                    route('penilaian-kokurikuler','routes/raport/penilaian-kokurikuler-route.tsx'),
                    route('deskripsi-kokurikuler','routes/raport/deskripsi-kokurikuler-route.tsx'),
                    route('export-nilai-helper','routes/raport/export-nilai-helper-route.tsx'),
                    route('kokurikuler-e-raport','routes/raport/kokurikuler-e-raport-route.tsx'),
                    route('eksport-kelompok-kokurikuler-e-raport','routes/raport/eksport-kelompok-kokurikuler-e-raport-route.tsx'),
                    route('ekskul-e-raport','routes/raport/ekskul-e-raport-route.tsx'),
                    route('akses-update-raport','routes/raport/akses-update-raportroute.tsx'),
                    route('buku-induk-raport-saat-ini','routes/raport/buku-induk-raport-saat-ini-route.tsx'),
                    route('riwayat-Raport','routes/raport/riwayat-Raport-route.tsx'),
                ])
            ]),
            layout("layouts/sub-layouts/sub-tabungan-siswa.tsx",[
                ...prefix('tabungan',[
                    index('routes/tabungan/redirect-tabungan.tsx'),
                    route('tabungan-siswa', 'routes/tabungan/tabungan-siswa-route.tsx'),
                    route('rekap-tabungan-siswa', 'routes/tabungan/rekap-tabungan-siswa-route.tsx'),
                    // route('kategori-kuangan', 'routes/tabungan/kategori-kuangan-route.tsx'),
                    // route('debit-kredit', 'routes/tabungan/debit-kredit-route.tsx'),
                    // route('rekap-debit-kredit', 'routes/tabungan/rekap-debit-kredit-route.tsx'),
                ])
            ]),
            layout("layouts/sub-layouts/sub-administrasi-surat.tsx",[
                ...prefix("arsip-surat",[
                    index('routes/administrasi-surat/redirect-surat.tsx'),
                    route('surat-keluar', "routes/administrasi-surat/surat-keluar.tsx"),
                    route('create-surat-keluar', "routes/administrasi-surat/surat-keluar-harian.tsx"),
                    route('buat-sppd', "routes/administrasi-surat/buat-sppd.tsx"),
                    route('sppd', "routes/administrasi-surat/sppd.tsx"),
                    route('surat-masuk', "routes/administrasi-surat/surat-masuk.tsx"),
                    route('create-surat-masuk', "routes/administrasi-surat/surat-masuk-harian.tsx"),
                    route('sk-siswa-aktif', "routes/administrasi-surat/sk-siswa-aktif.tsx"),
                    route('sk-nisn', "routes/administrasi-surat/sk-nisn.tsx"),
                    route('sk-kb', "routes/administrasi-surat/sk-kb.tsx"),
                    route('sk-siswa-diterima', "routes/administrasi-surat/sk-siswa-diterima.tsx"),
                    route('sk-siswa-mutasi', "routes/administrasi-surat/sk-siswa-mutasi.tsx"),
                    route('golongan-pangkat-ptk', "routes/administrasi-surat/golongan-pangkat-ptk.tsx"),
                ])
            ]),
            layout("layouts/sub-layouts/sub-galery.tsx",[
                ...prefix('gallery',[
                    index('routes/galleries/entry-point-gallery.tsx'),
                    route('gallery-schools', 'routes/galleries/gallery-schools.tsx'),
                    route('create-daftar-serah-terima-dokumen', 'routes/galleries/create-daftar-serah-terima-dokumen-route.tsx'),
                    route('form-data-serah-terima-dokumen', 'routes/galleries/form-data-serah-terima-dokumen-route.tsx')
                ])
            ])
        ]),
    ]),
    layout("layouts/app-siswa-layout.tsx",[
        // layout("layouts/provider-layout/siswa-app-provider-service.tsx",[
        //     layout("layouts/siswa-sub-layout/sub-absensi.tsx",[
        //         ...prefix('kehadiranku',[
        //                 index('routes/siswa/kehadiranku.tsx'),
        //                 route('hari-ini','routes/siswa/kehadiranku/hari-ini.tsx'),
        //                 ]
        //             )

        //         ]
        //     )
        // ]),
        layout("layouts/provider-layout/provider-layout-siswa.tsx", [
            layout("layouts/menu-siswa-layout.tsx",[
                route('menu-siswa', "routes/app-menu-siswa.tsx")
            ]),
            layout("layouts/sub-layouts/examination-fitur.tsx",[
                route("examining/:paketSoalId/mengerjakan", "routes/siswa/examining-route.tsx")
                ]),
            /**
             layoutes()
            */

        ]),

    ])


] satisfies RouteConfig;
