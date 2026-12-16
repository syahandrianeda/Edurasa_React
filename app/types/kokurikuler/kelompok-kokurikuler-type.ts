export interface KelompokKokurikulerSheetType {
    idbaris: number,
    rombel: string,
    user_id: number,
    oleh: string,
    kokurikuler_kegiatan_id: string
}

export interface KelompokKokurikulerAppType {
    idbaris: number,
    rombel: string,
    user_id: number,
    oleh: string,
    kokurikuler_kegiatan_id: number[]
}

export const schemaKelompokKokurikulerSheet:Record<string, string> = {
    idbaris: 'number',
    rombel: 'text',
    user_id: 'number',
    oleh: 'text',
    kokurikuler_kegiatan_id: 'text'
}

