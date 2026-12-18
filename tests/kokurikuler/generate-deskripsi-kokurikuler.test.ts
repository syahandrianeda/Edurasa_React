import { describe, expect, it } from "vitest";
import generateDeskripsiKokurikuler from "~/domain/kokurikuller/generate-deskripsi-kokurikuler";
import type { DataNilaiKokurikulerSiswa } from "~/types/kokurikuler/data-penilaian-kokurikuler";

describe("generateDeskripsiKokurikuler", () => {
    it("includes rated profile dimensions when other dimensions are still empty", () => {
        const kegiatan: DataNilaiKokurikulerSiswa[] = [{
            idbaris_kegiatan: 1,
            jenis_kegiatan: "Projek",
            nama_kegiatan: "Kegiatan Bersama",
            tujuan_akhir_kegiatan: "Bekerja sama",
            capaian_profil_lulusan: [
                {
                    profil_lulusan_id: 1,
                    dimensi: "Kolaborasi",
                    subdimens: "Kerja sama",
                    predikat: "Cakap",
                },
                {
                    profil_lulusan_id: 2,
                    dimensi: "Kemandirian",
                    subdimens: "Inisiatif",
                    predikat: null,
                },
            ],
        }];

        const deskripsi = generateDeskripsiKokurikuler(kegiatan);

        expect(deskripsi).toContain("ananda Cakap dalam subdimensi Kerja sama");
        expect(deskripsi).not.toContain("subdimensi Inisiatif");
    });

    it("returns null when no profile dimension has a rating", () => {
        const kegiatan: DataNilaiKokurikulerSiswa[] = [{
            idbaris_kegiatan: 1,
            jenis_kegiatan: "Projek",
            nama_kegiatan: "Kegiatan Bersama",
            tujuan_akhir_kegiatan: "Bekerja sama",
            capaian_profil_lulusan: [{
                profil_lulusan_id: 1,
                dimensi: "Kolaborasi",
                subdimens: "Kerja sama",
                predikat: null,
            }],
        }];

        expect(generateDeskripsiKokurikuler(kegiatan)).toBeNull();
    });
});
