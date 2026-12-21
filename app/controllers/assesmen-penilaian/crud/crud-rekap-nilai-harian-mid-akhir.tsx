import { createCrudProvider } from "~/crud/crud-template-provider";
import type { ImportKategoriAssesmenSkorKdServiceInterface } from "~/domain/interfaces/import-kategori-assesmen-skor-kd-service-interface";
import type { ValidatedResponseSiswa } from "~/types/penilaian/rekap_sementara_sheet_type";


export const {
    CrudProvider: CrudRekapNilaiHarianMidAkhir,
    useCrud: useCrudRekapNilaiHarianMidAkhir,
} = createCrudProvider<ValidatedResponseSiswa, ImportKategoriAssesmenSkorKdServiceInterface>()