import type { ImportKategoriAssesmenSkorKdRepositoryInterface } from "~/domain/interfaces/import-kategori-assesmen-skor-kd-repo-interface";
import type ImportKategoriAssesmenSkorKdService from "./ImportKategoriAssesmenSkorKdService";
import RekapNilaiHarianMidAkhirRepository from "../repositories/rekap-nilai-harian-mid-akhir-repository";
import type { ApiResponse } from "~/configs/appscript-config";
import type { ParameterServiceSkorKdImport } from "~/controllers/assesmen-penilaian/modals/import-skor-kd/ParameterServiceSkorKdImport";
import type { ValidatedResponseSiswa } from "~/types/penilaian/rekap_sementara_sheet_type";

export default class RekapNilaiHarianMidAkhirService implements ImportKategoriAssesmenSkorKdService{
    constructor(public repo: ImportKategoriAssesmenSkorKdRepositoryInterface = new RekapNilaiHarianMidAkhirRepository()){}

    async update(param: ParameterServiceSkorKdImport): Promise<ApiResponse<ValidatedResponseSiswa>> {
        return await this.repo.update(param);
    }

    async create(param: ParameterServiceSkorKdImport): Promise<ApiResponse<ValidatedResponseSiswa>> {
         return await this.repo.update(param);
    }
}