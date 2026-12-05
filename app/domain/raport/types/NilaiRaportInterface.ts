import type { SkorKdNullableType } from "~/domain/penilaian/type/SkorKdType";
import type { StrukturAtpType, StrukturTpType, StrukturCpType } from "~/domain/trees-struktur-kurikulum";
import type { InterfaceMapel } from "~/types/mapel/mapel";
import type { SkorNilaiFromResponWithSource } from "../infrastructures/accumulator-nilai/SkorNilaiFromResponWithSourceType";
import type { SkorNilaiFromSheetKdWithSource } from "../infrastructures/accumulator-nilai/SkorNilaiFromSheetKdWithSource";
import type { KoleksiSktrukturWithSourceSkorAndStateMaxMin } from "../infrastructures/builder/KoleksiStrukturWithSourceSkor";
import type { SourceNilaiKatetoriTagihanType } from "./RefrenceDescriptionNilaiRaport";
import type { TypeStrukturRefrenceDescription } from "./TypeStrukturRefrenceDescription";
import type { MakMinAtp, MakMinTp, MakMinCp } from "./CpDescriptionRefrence";

export interface NilaiRaportInterface {
    mapel: InterfaceMapel;
    nilaiRaport: number | null;
    nilaiRaportAtp: number | null;
    nilaiRaportCp: number | null;
    nilaiRaportTp: number | null;

    atpDescriptionRefrence?: MakMinAtp;
    tpDescriptionRefrence?: MakMinTp;
    cpDescriptionRefrence?: MakMinCp;

    typeStruktur?: TypeStrukturRefrenceDescription;

    source: SourceNilaiKatetoriTagihanType[];
    sourceResponse?: SkorNilaiFromResponWithSource | SkorNilaiFromSheetKdWithSource;
    collectionAtp: StrukturAtpType[];
    collectionTp: StrukturTpType[];
    collectionCp: StrukturCpType[];

    koleksiSkorTiapInstrumen?: (number | null)[];
    totalInstrumenTagihan?: number;
    jumlahTotalSkor?: number;


    // sourceKoleksiStrukturAtp?:KoleksiStrukturWithSourceSkor[]
    // sourceKoleksiStrukturTp?:KoleksiStrukturWithSourceSkor[]
    // sourceKoleksiStrukturCp?:KoleksiStrukturWithSourceSkor[]
    sourceKoleksiStrukturAtp?: KoleksiSktrukturWithSourceSkorAndStateMaxMin[];
    sourceKoleksiStrukturTp?: KoleksiSktrukturWithSourceSkorAndStateMaxMin[];
    sourceKoleksiStrukturCp?: KoleksiSktrukturWithSourceSkorAndStateMaxMin[];




    skorKd_atp?: SkorKdNullableType;
    skorKd_tp?: SkorKdNullableType;
    skorKd_cp?: SkorKdNullableType;

    /**
     * skorKdSheet_atp dkk ini seharusnya tidak ada dn tetap menggunakaan skorKd_atp (tanpa `sheet`) saja
     * karena ini berlaku untuk data dari `respon` mapun `sheetKd`
     */
    /**
     * @deprecated
     */
    skorKdSheet_atp?: SkorKdNullableType;
    /**
     * @deprecated
     */
    skorKdSheet_tp?: SkorKdNullableType;
    /** @deprecated */
    skorKdSheet_cp?: SkorKdNullableType;


}
