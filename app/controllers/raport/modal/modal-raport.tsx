import { ModalEdura } from "~/components/modals/modal-components";
import { useModal, type ModalState } from "~/components/modals/modal-provider";
import RegisterContentModalRaport from "./register-content-modal-raport";


function titleModal(state:ModalState):string{
    switch (state.type){
        case 'RIWAYAT BERAT TINGGI BADAN':
            return 'Riwayat Berat dan Tinggi Badan';
        case 'NILAI RAPORT SEMESTER SEBELUMNYA':
            return 'Rekap Nilai Raport Koreksian';
        case 'NILAI RAPORT KOREKSIAN':
            return 'Rekapitulasi Nilai Raport Koreksian'
        default:
            return state.type as string
    }
}

export default function ModalRiwayatRaport(){
    const {state, actions} = useModal()
    return (
        <ModalEdura 
            state={state} 
            actions={actions} 
            className="sm:min-w-5xl  md:min-w-2xl lg:min-w-4xl gap-0 overflow-x-auto"
            title={()=>titleModal(state)}
            // description="Modal Data Siswa"
        >
            <RegisterContentModalRaport state={state}/>
        </ModalEdura>
    )
}
