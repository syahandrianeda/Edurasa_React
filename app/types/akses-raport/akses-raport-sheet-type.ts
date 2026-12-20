export interface AksesUpdateRaportSheetType {
    idbaris: number, 
    rombel: string, 
    editable: number,
    user_id: number,
    oleh: string,
    semester:number,
    tapel: number,
    edited_by: string
}
export interface AksesUpdateRaportAppType {
    idbaris: number, 
    rombel: string, 
    editable: boolean,
    user_id: number,
    oleh: string,
    semester:number,
    tapel: number,
    edited_by: string
}

export const schemaAksesRaportSheet:Record<string, string> = {
    idbaris: 'number', 
    rombel: 'text', 
    editable: 'number',
    user_id: 'number',
    oleh: 'text',
    semester:'number',
    tapel: 'number',
    edited_by: 'text'
}