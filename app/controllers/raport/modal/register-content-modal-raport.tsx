import type { ModalState } from "~/components/modals/modal-provider"
import ModalRiwayatTinggiBadan from "./modal-riwayat-tinggi-badan"
import type { PengolahanPerkembanganFisik } from "~/domain/raport/types/perkembangan-fisik/pengolahan-perkembangan-fisik"
import type { DataModalRiwayatTinggiBadanType } from "~/domain/raport/types/perkembangan-fisik/data-modal-riwayat-tinggi-badan"
import ModalRiwayatNilaiRaport from "./modal-riwayat-nilai-raport"
import ModalNilaiKoreksian from "./modal-nilai-koreksian"

export default function RegisterContentModalRaport({state}:{state:ModalState}){
    switch(state.type){
        case 'EDIT':
            return <div>EDIT</div>
        case 'RIWAYAT BERAT TINGGI BADAN':
            return <ModalRiwayatTinggiBadan/>;
        case 'NILAI RAPORT SEMESTER SEBELUMNYA':
            return <ModalRiwayatNilaiRaport/>
        case 'NILAI RAPORT KOREKSIAN':
            return <ModalNilaiKoreksian/>
        default:
            return <div className="min-h-10/12 flex flex-center items-center">Modal Riwayat Raport dari data Buku Induk</div>
    }
}