import {  type Updater } from "use-immer";
import { toast } from "sonner";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type";
import ButtonSaveAwesome from "~/components/button-awesome/save-button";
import { Loader } from "lucide-react";

type Props = {
    data:SettingPredikatSheetType[], 
    setData: Updater<SettingPredikatSheetType[]>
    onSubmit:()=>void,
    isSubmitting: boolean
}

export default function TableSEttingPredikat({data, setData, onSubmit, isSubmitting}:Props) {

    // Mengubah nama predikat
    const handleChangePredikat = ( index: number, value: string ) => {
        setData(draft => {
            const item = draft.find(item => item.index === index);
            if (!item) return;

            item.predikat = value;
        });
    };

    // Mengubah nilai minimal
    const handleChangeMin = ( index: number, value: number ) => {

        setData(draft => {

            const currentIndex = draft.findIndex( item => item.index === index );

            if (currentIndex === -1) return;

            const current = draft[currentIndex];

            current.min = value;

            // Sinkronisasi max pada predikat di bawahnya
            const below = draft[currentIndex + 1];

            if (below && below.max !== value) {

                toast.warning(
                    `Skor minimal ${current.predikat} harus sama dengan skor maksimal ${below.predikat}. Nilainya akan disamakan.`
                );

                below.max = value;
            }
        });
    };

    // Mengubah nilai maksimal
    const handleChangeMax = ( index: number, value: number ) => {
        setData(draft => {

            const currentIndex = draft.findIndex( item => item.index === index );

            if (currentIndex === -1) return;

            const current = draft[currentIndex];
            current.max = value;

            // Sinkronisasi min pada predikat di atasnya
            const above = draft[currentIndex - 1];

            if (above && above.min !== value) {

                toast.warning(
                    `Skor maksimal ${current.predikat} harus sama dengan skor minimal ${above.predikat}. Nilainya akan disamakan.`
                );

                above.min = value;
            }
        });
    };

    return (
        <TableWithScrolling>
            <thead>
                <TRowEdura>
                    <ThEdura rowSpan={2} className="text-center">
                        No.
                    </ThEdura>

                    <ThEdura rowSpan={2} className="text-center">
                        Predikat
                    </ThEdura>

                    <ThEdura colSpan={2}>
                        Batasan Nilai/Skor
                    </ThEdura>
                </TRowEdura>

                <TRowEdura>
                    <ThEdura>Nilai Minimal (≥)</ThEdura>
                    <ThEdura>Nilai Maksimal (&lt;)</ThEdura>
                </TRowEdura>
            </thead>

            <tbody>
                {data.map((item, i) => (
                    <TRowEdura key={item.index}>

                        <TdEdura className="text-center">
                            {i + 1}.
                        </TdEdura>

                        <TdEdura className="p-0">

                            <input
                                disabled={isSubmitting}
                                type="text"
                                value={item.predikat}
                                onChange={e =>
                                    handleChangePredikat(
                                        item.index,
                                        e.target.value
                                    )
                                }
                                className="w-full h-full bg-transparent text-center p-1"
                            />
                        </TdEdura>
                        
                        <TdEdura className="p-0">
                            <input
                                disabled={isSubmitting}
                                type="number"
                                value={item.min}
                                onChange={e =>
                                    handleChangeMin(
                                        item.index,
                                        Number(e.target.value)
                                    )
                                }
                                className="w-full h-full bg-transparent font-bold text-center p-1"
                            />
                        </TdEdura>

                        <TdEdura className="p-0">
                            <input
                                disabled={isSubmitting}
                                type="number"
                                value={item.max}
                                onChange={e =>
                                    handleChangeMax(
                                        item.index,
                                        Number(e.target.value)
                                    )
                                }
                                className="w-full h-full bg-transparent text-center p-1"
                            />
                        </TdEdura>

                    </TRowEdura>
                ))}
            </tbody>
            <tfoot>
                <TRowEdura>
                    <ThEdura colSpan={4}>
                        <ButtonSaveAwesome disabled={isSubmitting} className="px-4 py-0 mt-1 mb-2 mx-auto" labelButton="Simpan" onClick={onSubmit}>
                            {
                                isSubmitting && (<Loader size={12} className="animate-spin self-center"/>)

                            }
                        </ButtonSaveAwesome>
                    </ThEdura>
                </TRowEdura>
            </tfoot>
        </TableWithScrolling>
    );
}

// export default function TableSEttingPredikat(){
//     return (
//         <TableWithScrolling>
//             <thead>
//                 <TRowEdura>
//                     <ThEdura rowSpan={2} className="text-center">No.</ThEdura>
//                     <ThEdura rowSpan={2} className="text-center">Predikat</ThEdura>
//                     <ThEdura colSpan={2}>Batasan Nilai/Skor</ThEdura>
//                 </TRowEdura>
//                 <TRowEdura>
//                     <ThEdura>Nilai Minimal (≥) </ThEdura>
//                     <ThEdura>Nilai Maksimal ({`<`})</ThEdura>
//                 </TRowEdura>
//             </thead>
//             <tbody>
//                 <TRowEdura>
//                     <TdEdura className="text-center">1.</TdEdura>
//                     <TdEdura className="p-0">
//                         <input 
//                             type="text" 
//                             value="Sangat Baik" 
//                             readOnly
//                             className="w-full h-full bg-transparent text-center p-1"
//                             />
//                     </TdEdura>
//                     <TdEdura className="p-0">
//                         <input 
//                             type="number" 
//                             value={90} 
//                             readOnly
//                             className="w-full h-full bg-transparent text-center p-1"
//                             />
//                     </TdEdura>
//                     <TdEdura className="p-0">
//                         <input 
//                             type="number" 
//                             value={100} 
//                             readOnly
//                             className="w-full h-full bg-transparent text-center p-1"
//                             />
//                     </TdEdura>
//                 </TRowEdura>
//                 <TRowEdura>
//                     <TdEdura className="text-center">2.</TdEdura>
//                     <TdEdura className="p-0">
//                         <input 
//                             type="text" 
//                             value="Baik" 
//                             readOnly
//                             className="w-full h-full bg-transparent text-center p-1"
//                             />
//                     </TdEdura>
//                     <TdEdura className="p-0">
//                         <input 
//                             type="number" 
//                             value={80} 
//                             readOnly
//                             className="w-full h-full bg-transparent text-center p-1"
//                             />
//                     </TdEdura>
//                     <TdEdura className="p-0">
//                         <input 
//                             type="number" 
//                             value={90} 
//                             readOnly
//                             className="w-full h-full bg-transparent text-center p-1"
//                             />
//                     </TdEdura>
//                 </TRowEdura>
//                 <TRowEdura>
//                     <TdEdura className="text-center">3.</TdEdura>
//                     <TdEdura className="p-0">
//                         <input 
//                             type="text" 
//                             value="Cukup" 
//                             readOnly
//                             className="w-full h-full bg-transparent text-center p-1"
//                             />
//                     </TdEdura>
//                     <TdEdura className="p-0">
//                         <input 
//                             type="number" 
//                             value={70} 
//                             readOnly
//                             className="w-full h-full bg-transparent text-center p-1"
//                             />
//                     </TdEdura>
//                     <TdEdura className="p-0">

//                         <input 
//                             type="number" 
//                             value={80} 
//                             readOnly
//                             className="w-full h-full bg-transparent text-center p-1"
//                             />
//                     </TdEdura>
//                 </TRowEdura>
//                 <TRowEdura>
//                     <TdEdura className="text-center">4.</TdEdura>
//                     <TdEdura className="p-0">
//                         <input 
//                             type="text" 
//                             value="Perlu Bimbingan" 
//                             readOnly
//                             className="w-full h-full bg-transparent text-center p-1"
//                             />
//                     </TdEdura>
//                     <TdEdura className="p-0">
//                         <input 
//                             type="number" 
//                             value={0} 
//                             readOnly
//                             className="w-full h-full bg-transparent text-center p-1"
//                             />
//                     </TdEdura>
//                     <TdEdura className="p-0">
//                         <input 
//                             type="number" 
//                             value={70} 
//                             readOnly
//                             className="w-full h-full bg-transparent text-center p-1"
//                             />
//                     </TdEdura>
//                 </TRowEdura>
//             </tbody>
//         </TableWithScrolling>
//     )

// }