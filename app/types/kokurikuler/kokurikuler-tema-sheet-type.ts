import type { faseMerdekaType } from "../kurikulum/kurikulum-type";

export interface KokurikulerTemaSheetType{
    idbaris	                : number,
    tema	                : string,
    subtema	                : string,
    fase                    : faseMerdekaType
}

export const schemaKokurikulerTemaSheet:Record<string, string> = {
        idbaris : 'number',
        tema	  : 'text',
        subtema     : 'text',
        fase        :'text',

}