import type { EkskrakurikurikulerDataType, EkskulAppType } from "~/domain/ekstrakurikuler/ekstrakurikuler-type"
import { useEffect, useState } from "react"
import { SelectionNavigator } from "~/components/selects/selection-navigator"
import { useImmer } from "use-immer"
import { useExportTarget } from "~/layouts/exports/export-target-provider"
import TableEkskulERaport from "./compt-olah-ekskul/tabel-ekskul-e-raport"
import { ButtonExportExcel } from "~/controllers/raport/export-import/buttton-export-excel"

type Props = {
    initialDataEkskul:EkskrakurikurikulerDataType[],
    options: EkskulAppType[],
    rombel: string
}
export default function EkskullERaportPage({initialDataEkskul, options, rombel}:Props){
    const exportRef = useExportTarget('print-area-modal') as React.Ref<HTMLDivElement>;
    
    const [ekskulSelected, setEkskulSelected] = useState<EkskulAppType>();
    const [data, setData] = useImmer<EkskrakurikurikulerDataType[]>(initialDataEkskul);
    useEffect(()=>{
        setData(initialDataEkskul);
    },[setData, initialDataEkskul])
    return (
        <div className="p-1 relative">
            <div className="p-1 min-h-dvh" ref={exportRef}>
                <h3 className="text-2xl mb-0 font-extrabold uppercase text-center">Nilai dan Deskripsi </h3>
                <h4 className="text-xl mb-0 font-extrabold uppercase text-center"> Ekstrakurikuler {ekskulSelected?.nama ?? '(Pilih Ekstrakurikuler)'}</h4>
                <h4 className="text-lg mb-7 font-extrabold uppercase text-center">Kelas {rombel}</h4>
                
                <TableEkskulERaport data={data} ekskul_name={ekskulSelected?.nama ?? ''}/>
            </div>
            <div className="border print:hidden z-50 sticky bottom-0 flex flex-row justify-evenly items-center rounded-t-xl p-2 bg-linear-to-b from-sky-400 via-rose-200 to-purple-500 gap-2">
                <SelectionNavigator
                    options={options}
                    value={ekskulSelected}
                    getLabel={(item)=>item?.nama ?? ''}
                    getValue={(item)=>item?.nama ?? ''}
                    onValueChange={setEkskulSelected}
                />
                {
                    initialDataEkskul.length > 0 && (
                        <ButtonExportExcel className="px-4 py-0 text-[12px]" nama_file={'ekskul edura  '+ ekskulSelected?.nama + ' kelas '+ rombel} labelName="Export" />
                    )
                }
                
            </div>

        </div>
    )
}