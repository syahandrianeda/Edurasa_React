import type { ResponNilaiSiswaRepositoryInterface } from "~/domain/interfaces/respon-nilai-siswa-repository-interface";
import type { ResponNilaiSiswaServiceInterface } from "~/domain/interfaces/respon-nilai-siswa-service-interface";
import ResponNilaiSheetRepository from "../repositories/respon-nilai-sheet-repository";
import type { ApiResponse } from "~/configs/appscript-config";
import type { NilaiSiswaSheetType } from "~/types/penilaian/nilai-siswa-sheet-type";

export default class ResponNilaiSheetService implements ResponNilaiSiswaServiceInterface{
    constructor(public repo: ResponNilaiSiswaRepositoryInterface = new ResponNilaiSheetRepository()){}
    
    async create(param: Record<string, any>): Promise<ApiResponse<NilaiSiswaSheetType>> {
        return await this.repo.update(param);
    }

    async update(param: Record<string, any>): Promise<ApiResponse<NilaiSiswaSheetType>> {
        return await this.repo.update(param);
    }
}