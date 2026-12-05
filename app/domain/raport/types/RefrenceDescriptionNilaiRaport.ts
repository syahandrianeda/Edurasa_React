import type { CollectionNilaiMapel, RekapAtpInKoleksiMapelOnRespoonseTiapKategoriTagihan } from "~/domain/kategori-tagihan/types";
import type { KategoriTagihanType } from "~/domain/kategori-tagihan/types/entities/KategoriTagihanType";
import type { SkorKdNullableType } from "~/domain/penilaian/type/SkorKdType";
import type { TypeStrukturRefrenceDescription } from "./TypeStrukturRefrenceDescription";


export interface RefrenceDescriptionNilaiRaport {
    typeStruktur: TypeStrukturRefrenceDescription;
    idStruktur: number;
    description: string | null;
    status: 'max' | 'min';
}
export interface SourceNilaiKatetoriTagihanType {
    type: KategoriTagihanType;
    nilai: number | null;
    collectionsData?: CollectionNilaiMapel;
    strukturKurikulum?: RekapAtpInKoleksiMapelOnRespoonseTiapKategoriTagihan;
    // refrenceDescription: RefrenceDescriptionNilaiRaport[]
    skorKd_atp?: SkorKdNullableType;
    skorKd_cp?: SkorKdNullableType;
    skorKd_tp?: SkorKdNullableType;

}
