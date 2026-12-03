

export type SettingPredikatType = {
    index: number;
    predikat: string;
    min: number;
    max: number;
};

export type SettingPredikatSheetType = SettingPredikatType & {
    idbaris: number,
    rombel: string,
}