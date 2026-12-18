
export interface DimensiLulusan{
    dimensi	            : string,
    kode_dimensi	    : string,
}

/** belum ada sumber, seharusnya ada tab bernama `dimensi_lulusan */
export interface DimensiulusanSheetType extends DimensiLulusan{
    idbaris : number,
}
export interface SubDimensiLulusan  {
    subdimensi	        : string,
    kode_subdimens	    : string,
    fokus_capaian       : string
}


/** belum ada sumber, seharusnya ada tab bernama `sub_dimensi_lulusan */
export interface SubDimensiLulusanSheetType extends SubDimensiLulusan{
    idbaris: number
    dimensi_id: number
}

/** sumber data dari sheet `kokurikuler` tab `profil_lulusan` ini sebenarnya sub-dimensi-lulusan tanpa relasi*/
export interface ProfilLulusanSheetType extends DimensiLulusan, SubDimensiLulusan{
    idbaris	            : number,
    
}

export type SubDimensiProfileLulusanAppType = ProfilLulusanSheetType;

export interface ProfilLulusanAppType extends DimensiLulusan {
    
    dataSubDimensi: ProfilLulusanSheetType[]
}



export const SchemaProfilLulusan = {
    idbaris	            : 'number',
    dimensi	            : 'text',
    subdimensi	        : 'text',
    kode_dimensi	    : 'text',
    kode_subdimens	    : 'text',
    fokus_capaian       : 'text'
}

