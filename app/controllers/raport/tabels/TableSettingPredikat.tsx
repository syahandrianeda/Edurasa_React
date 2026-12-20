import {  type Updater } from "use-immer";
import { toast } from "sonner";
import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import type { SettingPredikatSheetType } from "~/types/raport/predikat-raport-type";
import ButtonSaveAwesome from "~/components/button-awesome/save-button";
import { Loader } from "lucide-react";
import { AksesUpdateRaporCurrentRombel } from "~/context-reduct/selectores/akses-update-raport-selector";
import { useAppSelector } from "~/context-reduct/hook";

type Props = {
    data:SettingPredikatSheetType[], 
    setData: Updater<SettingPredikatSheetType[]>
    onSubmit:()=>void,
    isSubmitting: boolean
}

export default function TableSEttingPredikat({data, setData, onSubmit, isSubmitting}:Props) {
    const aksesSimpan = useAppSelector(AksesUpdateRaporCurrentRombel)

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
                                className="w-full text-center m-0 p-1 bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"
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
                                className="w-full text-center m-0 p-1 bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"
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
                                className="w-full text-center m-0 p-1 bg-transparent outline-none focus-visible:ring-0 focus-within:ring-0 focus-visible:outline-none focus-within:outline-none"
                            />
                        </TdEdura>

                    </TRowEdura>
                ))}
            </tbody>
            <tfoot>
                <TRowEdura>
                    <ThEdura colSpan={4}>
                        {
                            aksesSimpan.editable && (
                                    <ButtonSaveAwesome disabled={isSubmitting} className="px-4 py-0 mt-1 mb-2 mx-auto" labelButton="Simpan" onClick={onSubmit}>
                                        {
                                            isSubmitting && (<Loader size={12} className="animate-spin self-center"/>)

                                        }
                                    </ButtonSaveAwesome>
                            )
                        }
                    </ThEdura>
                </TRowEdura>
            </tfoot>
        </TableWithScrolling>
    );
}
