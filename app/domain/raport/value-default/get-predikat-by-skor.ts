import type { SettingPredikatSheetType, SettingPredikatType } from "~/types/raport/predikat-raport-type";

export function getPredikatBySkor(
    skor: number,
    settings: SettingPredikatSheetType[]
): SettingPredikatSheetType | null {

    
    const sortedSettings = [...settings].sort(
        (a, b) => a.index - b.index
    );

    return sortedSettings.find(item => {

        // Predikat tertinggi
        if (item.index === 1 ) {
            return skor >= item.min && skor <= item.max;
        }
        // Predikat terendah
        if (item.index === 4 ) {
            return skor >= item.min && skor < item.max;
        }

        // Predikat lainnya
        return skor >= item.min && skor < item.max;

    }) ?? null;
}