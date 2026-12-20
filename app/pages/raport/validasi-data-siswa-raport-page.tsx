import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif"
import type { SiswaDapodikSheetToApp } from "~/types/siswa-dapodik"
import {useMemo} from 'react';
import { SincronizeDapodik } from "~/domain/dapodik/sincronize-data-dapodik";
import { DTOSiswaFileDapodik } from "~/dtos/dto-siswa-file-dapodik";
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";
import TableCompareDapodikRaport from "./raport-dapodik/tabel-compare-dapodik-raport";
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector";
import { useAppSelector } from "~/context-reduct/hook";

type Props = {
    dataSiswa: SiswaWithValidation[],
    dataDapodik: SiswaDapodikSheetToApp[],
    rombel:string
}
export default function ValidasiDataSiswaRaportPage({dataSiswa, dataDapodik, rombel}:Props){
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)
    const editable= aksesSimpan.editable
    const semester = currentTapelProperties({variant:'getSemester'}) as number;
    const tapel = currentTapel({variant:'full'});
    const dataCompare = useMemo(()=>{
        const dapodikApp = {
                        formDapodik: DTOSiswaFileDapodik.fromApiArray(dataDapodik),
                        propertyDapodik:[],
                        configRender:[],
                    }
        return new SincronizeDapodik(dapodikApp,dataSiswa).dataValidationSiswaWithDapodikSheet(rombel)

    }, [dataSiswa, dataDapodik, rombel]);

    return (
        <div className="p-1">
            <h3 className="text-2xl font-extrabold uppercase text-center mb-0">Validasi Data Murid</h3>
            <h4 className="text-xl text-center uppercase font-extrabold mb-0">Kelas {rombel} semester {semester}</h4>
            <h4 className="text-xl text-center uppercase font-extrabold mb-7">{tapel}</h4>
            <div className="bg-rose-200 w-5/12 my-2 mx-auto rounded p-4 text-center text-[10px]">
                On Proses, validasi butuh banyak eviden agar data benar-benar valid. Seperti kesesuaian dengan dokumen akte, kartu keluarga, dan data pada Dapodik
            </div>
            <TableCompareDapodikRaport data={dataCompare} editable={editable}/>

        </div>
    )
}