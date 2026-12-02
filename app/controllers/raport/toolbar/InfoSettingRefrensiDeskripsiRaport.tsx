import useSettingRaport from "~/domain/raport/value-default/setting-raport-data"

export default function InfoSettingRefrensiDeskripsiRaport(){
    const dataSettingKompetensi = useSettingRaport();
    return (
        <div className="p-2 m-2 bg-sky-50 rounded-2xl print:hidden text-[10px] border shadow indent-5">
            <p>Refrensi Kompetensi Raport adalah refrensi yang akan digunakan untuk mendapatkan deskripsi pada nilai raport. Secara default, aplikasi diatur dengan merujuk pada data <strong>TP (Tujuan Pembelajaran)</strong>. Namun, Anda bebas mengatur rujukan/refrensi data deskripsi di masing-masing mata pelajaran. Setiap mata pelajaran bisa Anda pilih rujukan/refrensi kompetensi apa yang akan digunakan. Baik <strong>CP, TP, atau ATP</strong></p>
            <p>Mata pelajaran yang muncul adalah mata pelajaran yang berasal dari <strong>{dataSettingKompetensi?.hasRegisteredMapel ? 'Server':'default aplikasi'}</strong>. Artinya, Anda <strong>{dataSettingKompetensi?.hasRegisteredMapel ? 'sudah':'belum'}</strong> menyimpannya di server. Hal ini berpengaruh terhadap <strong>data mata pelajaran, urutan mata pelajaran di buku raport, dan buku induk</strong>.</p>
            <p>Jika daftar mata pelajaran dan urutan mata pelajarannya telah sesuai, Anda dapat mengabaikan pengaturan ini. Namun, jika ada <strong>ketidaksesuaian</strong>, Anda harus menyimpan daftar mata pelajaran Anda di <strong>Menu Kurikulum</strong></p>
        </div>
    )
}