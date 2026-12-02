import { useAppSelector } from "~/context-reduct/hook";
import TableSettingDeskripsiKompetensi from "~/controllers/raport/tabels/TableSettingDeskripsiKompetensi";
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";

export default function RefrensiDeskripsiRaportPage(){
    const rombel = useAppSelector(state=>state.fokusRombel.value) 
    const tapelSemester = currentTapel({variant:'full'});
    const semester = currentTapelProperties({variant:'getSemesterWithGanjilGenap'});

    return (
        <div className="p-1 h-dvh">
            <h3 className="text-2xl mb-0 font-extrabold uppercase text-center">Pengaturan Refrensi Kompetensi Raport</h3>
            <h4 className="text-xl mb-0 font-extrabold uppercase text-center">{tapelSemester} semester {semester}</h4>
            <h4 className="text-lg mb-7 font-extrabold uppercase text-center">Kelas {rombel ?? ''}</h4>
            <TableSettingDeskripsiKompetensi/>
        </div>
    )
}