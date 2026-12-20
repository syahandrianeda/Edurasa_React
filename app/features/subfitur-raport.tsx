import {  BookA, BookmarkCheck, BookUser, CalendarClock, FileCog, FileText, GitCompareArrows, Grid2X2Check, Group, KeySquareIcon, MessageSquare, PersonStanding, Star, StarOff, Stethoscope, Tags, Target, UserCheck, Users, UsersRoundIcon, UserStar } from "lucide-react";
import type { typeSidebarFiturKonten } from "~/types";
import { subFiturRiwayatRaport } from "./subfitur-riwayat-raport";



export const subFiturBukuRaport:typeSidebarFiturKonten[]=[
    {
        groupTitle:'Dokumen Raport',
        breadCrumbs:[
            {
                title:'Sampul Raport',
                href: '/raport/sampul-raport',
                icon: BookUser,
                description: 'Sampul Raport',
                permission: 'view raport'
            },
            {
                title: 'Halaman Isi',
                href: '/raport/Halaman-isi',
                icon: BookA,
                description: 'Cetak Halaman Isi',
                permission: 'view raport'
            },
            {
                title: 'Akses Update Raport',
                href: '/raport/akses-update-raport',
                icon: KeySquareIcon,
                description: 'Akses Pengupdate Nilai Raport',
                permission: 'view raport'
            },
            {
                title: 'Arsipkan Buku Induk',
                href: '/raport/buku-induk-raport-saat-ini',
                icon: BookmarkCheck,
                description: 'Akses Pengupdate Nilai Raport',
                permission: 'view raport'
            },
            
        ]
    },
    {
        groupTitle: 'Setting Raport',
        breadCrumbs: [
            {
                title: 'KKTP',
                href: '/raport/setting-kktp',
                icon: Target,
                description: 'Setting KKTP untuk tiap Mata Pelajaran',
                permission: 'view raport'
            },
            {
                title: 'Refrensi Deskripsi Raport',
                href: '/raport/refrensi-deskripsi-raport',
                icon: Tags,
                description: 'Atur Kompetensi mana yang akan digunakan sebagai deskripsi raport (ATP, TP, atau CP), byDefault adalah TP',
                permission: 'view raport'
            },
            {
                title: 'Predikat Nilai Rapor',
                href: '/raport/setting-predikat',
                icon: Tags,
                description: 'Setting Predikat dan Kata Kunci Predikat Nilai',
                permission: 'view raport'
            },
            {
                title: 'Titimangsa Raport',
                href: '/raport/setting-titimangsa',
                icon: CalendarClock,
                description: 'Setting Titimangsa Raport',
                permission: 'view raport'
            },
        ]
    },
    {
        groupTitle:'Validasi Data Siswa',
        breadCrumbs: [
            {
                title: 'Data Siswa',
                href: '/raport/validasi-data-siswa',
                icon: UserCheck,
                description: 'Pastikan data profil siswa valid dan sesuai dengan data terkini',
                permission: 'view raport'
            }
        ]
    },
    {
        groupTitle: 'Setting Nilai dan Deskripsi',
        breadCrumbs: [
            {
                title: 'Olah Nilai',
                href: '/raport/olah-nilai-raport',
                icon: Grid2X2Check,
                description: 'Nilai raport yang Anda Olah untuk jadi nilai raport siap cetak',
                permission: 'view raport'
            },
            {
                title: 'Nilai Perbandingan',
                href: '/raport/nilai-raport-perbandingan',
                icon: GitCompareArrows,
                description: 'Perbandingan Nilai Raport Semester sebelumnya dengan Nilai saat ini',
                permission: 'view raport'
            },
            {
                title: 'Olah Predikat dan Deskripsi',
                href: '/raport/olah-deskripsi-raport',
                icon: FileCog,
                description: 'Nilai raport yang Anda Olah untuk jadi nilai raport siap cetak',
                permission: 'view raport'
            },
        ]
    },
    {
        groupTitle: 'Kokurikuler',
        breadCrumbs: [
            {
                title: 'Tema dan Kegiatan',
                href:'/raport/kokurikuler-setting',
                icon: Users,
                description: 'Atur Tema, kegiatan, dan kompetensi lulusan kokurikuler',
                permission:'view raport'
            },
            {
                title: 'Setting Kokurikuler',
                href:'/raport/kelompok-kokurikuler',
                icon: Group,
                description:'Sebagaimana di e-raport, kelompok kokurikuler adalah kegiatan kokurikuler yang dilasksanakan di tiap rombel',
                permission: 'view raport'
            },
            {
                title: 'Rekap Kokuler Sekolah',
                href:'/raport/all-kokurikuler',
                icon: FileText,
                description:'Menampilkan seluruh data kegiatan kokurikuler seluruh kelas (kelompok kokurikuler)',
                permission: 'view raport'
            },
            {
                title: 'Nilai Kokurikuler',
                href:'/raport/penilaian-kokurikuler',
                icon: UserCheck,
                description:'Input nilai pencapaian kegiatan kokurikuler',
                permission: 'view raport'
            },
            // {
            //     title: 'Deskripsi Kokurikuler',
            //     href:'/raport/deskripsi-kokurikuler',
            //     icon: Combine,
            //     description:'Input nilai pencapaian kegiatan kokurikuler',
            //     permission: 'view raport'
            // }
        ]
    },
    {
        groupTitle: 'Ekstrakurikuler',
        breadCrumbs: [
            {
                title: 'Anggota-ekskul',
                href:'/raport/anggota-ekskul',
                icon: UsersRoundIcon,
                description: 'Atur Anggota masing-masing ekstrakurikuler',
                permission:'view raport'
            },
            {
                title: 'Nilai Ekskul',
                href:'/raport/ekskul-nilai',
                icon: UsersRoundIcon,
                description: 'Atur Nilai Raport untuk Ekstrakurikuler',
                permission:'view raport'
            }
        ]
    },
    {
        groupTitle: 'Fisik dan kesehatan',
        breadCrumbs: [
            {
                title: 'Perkembangan Fisik',
                href:'/raport/perkembangan-fisik',
                icon: PersonStanding,
                description: 'Input perkembangan fisik siswa (tinggi dan berat badan)',
                permission:'view raport'
            },
            {
                title: 'Data Kesehatan',
                href:'/raport/data-kesehatan',
                icon: Stethoscope,
                description:'Input nilai perkembangan kesehatan (Penglihatan, pendenganran, gigi, kesehatan lainnya)',
                permission: 'view raport'
            }
        ]
    },
    {
        groupTitle: 'Prestasi Siswa',
        breadCrumbs: [
            {
                title: 'Input Prestasi',
                href:'/raport/prestasi-siswa',
                icon: Star,
                description: 'Input Prestasi Siswa',
                permission:'view raport'
            },
        ]
    },
    {
        groupTitle: 'Rekap Absensi',
        breadCrumbs: [
            {
                title: 'Rekap Absensi',
                href:'/raport/rekap-absensi-raport',
                icon: StarOff,
                description: 'Input Absensi Siswa',
                permission:'view raport'
            },
        ]
    },
    {
        groupTitle:'Catatan Wali Kelas',
        breadCrumbs:[
            {
                title: 'Saran',
                href: 'raport/saran-wali-kelas',
                icon: MessageSquare,
                description: 'Saran /Catatan Wali kelas pada raport',
                permission: 'view raport'
            }
        ]
    },
    {
        groupTitle: 'e-Raport',
        breadCrumbs: [
            {
                title: 'Data Kompetensi (TP)',
                href: '/raport/e-raport-helper',
                icon: BookA,
                description: 'File untuk men-sinrkonkan data e-raport',
                permission: 'view raport'
            },
            {
                title: 'Data Nilai Raport',
                href: '/raport/export-nilai-helper',
                icon: BookA,
                description: 'File untuk men-sinrkonkan data e-raport',
                permission: 'view raport'
            },
            {
                title: 'Data Kelompok Kokurikuler',
                href: '/raport/eksport-kelompok-kokurikuler-e-raport',
                icon: BookA,
                description: 'File untuk men-sinrkonkan data kelompok kokurikuler e-raport',
                permission: 'view raport'
            },
            {
                title: 'Data Nilai Kokurikuler',
                href: '/raport/kokurikuler-e-raport',
                icon: BookA,
                description: 'File untuk men-sinrkonkan data e-raport',
                permission: 'view raport'
            },
            {
                title: 'Data Ekstrakurikuler',
                href: '/raport/ekskul-e-raport',
                icon: BookA,
                description: 'File untuk men-sinrkonkan data e-raport',
                permission: 'view raport'
            },
        ]
    }
    // ...subFiturRiwayatRaport
];

export const subFiturKenaikanKelas: typeSidebarFiturKonten[]=[
    {
        groupTitle: 'Kenaikan Kelas',
        breadCrumbs: [
            {
                title: 'Kenaikan Kelas',
                href:'/raport/kenaikan-kelas',
                icon:UserStar,
                description:'Keputusan akhir kelas (naik/tidak naik) kelas',
                permission:'view raport'
            }
        ]
    }
];


export const subFiturKelulusan: typeSidebarFiturKonten[]=[
    {
        groupTitle: 'Kelulusan',
        breadCrumbs: [
            {
                title: 'Keputusan Kelulusan',
                href:'/raport/keputusan-kelulusan',
                icon:UserStar,
                description:'Keputusan akhir tingkat (lulus/tidak lulus)',
                permission: 'view raport'
            }
        ]
    }
]

export const subFiturBukuRaportSemester1:typeSidebarFiturKonten[] = [
    ...subFiturBukuRaport,
    ...subFiturRiwayatRaport

]
export const subFiturBukuRaportSemester2:typeSidebarFiturKonten[] = [
    ...subFiturBukuRaport,
    ...subFiturKenaikanKelas,
    ...subFiturRiwayatRaport

]