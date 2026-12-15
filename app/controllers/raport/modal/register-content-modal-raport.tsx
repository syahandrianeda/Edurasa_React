import type { ModalState } from "~/components/modals/modal-provider"
import ModalRiwayatTinggiBadan from "./modal-riwayat-tinggi-badan"
import type { PengolahanPerkembanganFisik } from "~/domain/raport/types/perkembangan-fisik/pengolahan-perkembangan-fisik"
import type { DataModalRiwayatTinggiBadanType } from "~/domain/raport/types/perkembangan-fisik/data-modal-riwayat-tinggi-badan"
import ModalRiwayatNilaiRaport from "./modal-riwayat-nilai-raport"
import ModalNilaiKoreksian from "./modal-nilai-koreksian"
import ModalPrestasiRaport from "./modal-prestasi-raport"
import FormDataSiswa from "~/controllers/data-siswa-controller/form-data-siswa"
import ModalEditProfilLulusanDiKegiatan from "~/controllers/kokurikuler/modal/ModalEditProfilLulusanDiKegiatan"

export default function RegisterContentModalRaport({state}:{state:ModalState}){
    switch(state.type){
        case 'EDIT':
            return <FormDataSiswa state={state}/>
        case 'RIWAYAT BERAT TINGGI BADAN':
            return <ModalRiwayatTinggiBadan/>;
        case 'NILAI RAPORT SEMESTER SEBELUMNYA':
            return <ModalRiwayatNilaiRaport/>
        case 'NILAI RAPORT KOREKSIAN':
            return <ModalNilaiKoreksian/>
        case 'TAMBAH PRESTASI RAPORT':
            return <ModalPrestasiRaport/>
        case 'EDIT PRESTASI RAPORT':
            return <ModalPrestasiRaport/>
        case 'EDIT PROFIL LULUSAN DI KEGIATAN':
            return <ModalEditProfilLulusanDiKegiatan/>
        default:
            return <div className="min-h-10/12 flex flex-center items-center">Modal Riwayat Raport dari data Buku Induk</div>
    }
}