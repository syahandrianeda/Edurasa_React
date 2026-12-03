import type { ApiResponse } from "~/configs/appscript-config";
import type EnsureLoadedApiServiceInterface from "~/domain/interfaces/ensure-loaded-api-service";
import EnsureLoadedApiRepository from "./EnsureLoadedApiRepository";
import { IndexDbTabNameRepository } from "../iDb-vite/indexDb-tabname-repository";


export default class EnsurLoadedApiService implements EnsureLoadedApiServiceInterface{
    constructor(public repo =  new EnsureLoadedApiRepository()){}
    
    async callNeeded(paramSheet: Record<string, any>[]): Promise<ApiResponse<any>> {
        
        
        /** VERSI FREEBUFF */
          const auth = this.repo.dataAuth();
    
                const param = {
                action: "readMultipleTab",
                source: JSON.stringify(paramSheet),
                auth,
                };
    
    
                /**
                 * ========================================================
                 * RETRY
                 *
                 * Infrastruktur redirect Google (exec -> echo) kadang
                 * membalas halaman HTML error yang sifatnya SEMENTARA
                 * (bug Google yang diketahui, intermittent).
                 * Request diulangi beberapa kali dengan jeda
                 * sebelum benar-benar menyerah.
                 * ========================================================
                 */

                const MAX_ATTEMPT = 4;
                const RETRY_DELAY_MS = [1200, 2400, 4000];
                // const RETRY_DELAY_MS = [12000, 16000, 40000];

                let data: ApiResponse<any> | undefined;

                for (let attempt = 1; attempt <= MAX_ATTEMPT; attempt++) {
                    try {
                        data = await this.repo.callNeeded(param);
                        break;
                    } catch (er) {
                        if (attempt >= MAX_ATTEMPT) {
                            /**
                             * Gagal juga setelah percobaan terakhir.
                             * Sertakan jumlah percobaan dan petunjuk
                             * untuk gangguan redirect Google yang intermittent.
                             */
                            const text = er instanceof Error ? er.message : String(er);
                            const status = (er as { status?: number }).status
                                ?? (er as { cause?: { status?: number } }).cause?.status;
                            const hint = status === 404 || status === 405 || /HTTP (404|405)/.test(text)
                                ? " — Google membalas 404/405 pada redirect exec->echo (gangguan intermittent dari sisi Google; muat ulang halaman untuk mencoba lagi)"
                                : "";
                            throw new Error(`Gagal setelah ${MAX_ATTEMPT} percobaan: ${text}${hint}`, { cause: er });
                        }
                        const delay = RETRY_DELAY_MS[attempt - 1] ?? 40000;
                        console.warn(`[ENSURE LOADED] percobaan ${attempt} gagal, ulangi dalam ${delay}ms`, er);
                        await new Promise(resolve => setTimeout(resolve, delay));
                    }
                }

                if(data){
                    if(Array.isArray(data)){
                        return data
                    }else{
                        throw new Error(data.error?.message ?? 'Service Gagal',{cause:data})
                    }
                }else{
                    throw new Error('Respon kosong dari service')
                }
            
    }

    /**
     * ==========================================================
     * LOAD FROM INDEXED DB
     * ==========================================================
     */

    async loadFromIndexDb(
        paramSheet: Record<string, any>[]
    ): Promise<ApiResponse<any>[]> {

        const result: ApiResponse<any>[] = [];

        for (const param of paramSheet) {

        const tabName = param?.tab;

        /**
         * Tidak mempunyai nama tab.
         */
        if (!tabName) {
            continue;
        }


        /**
         * ======================================================
         * REPOSITORY BERDASARKAN NAMA TAB
         * ======================================================
         */

        const db = new IndexDbTabNameRepository<any>(tabName);


        /**
         * ======================================================
         * PASTIKAN OBJECT STORE TERSEDIA
         *
         * Jangan membuat store baru.
         * ======================================================
         */

        const exists = await db.hasStore();

        if (!exists) {
            continue;
        }


        /**
         * ======================================================
         * BACA CACHE
         * ======================================================
         */

        const cachedData = await db.getAll();
        // console.log({cachedData})

        /**
         * ======================================================
         * FORMAT RESPONSE
         *
         * Bentuk dibuat menyerupai response API sehingga
         * AppProviderService tidak perlu mengetahui sumber data.
         * ======================================================
         */

        result.push({
            success: true,
            data: cachedData,
            detailResponse: {
                    namaTab: tabName,
                    findTab: true,
                    },
            source:'indexDB'
                });
                }
        // console.log({result})

        return result;
    }
    async create(param: Record<string, any>): Promise<ApiResponse<any>> {
        return await this.repo.create(param);
    }

    async update(param: Record<string, any>): Promise<ApiResponse<any>> {
        return await this.repo.update(param);
    }
}