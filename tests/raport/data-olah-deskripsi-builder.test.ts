import { describe, expect, it } from "vitest";
import type { SiswaWithValidation } from "~/context-reduct/selectores/data-siswa-aktif";
import type { RefrencePredikatFromRaportAsal } from "~/domain/raport/types/olah-deskripsi/provider-kompetensi-deskripsi";
import DataSettingOlahDeskripsiTypeBuilder, {
    type RaportSiapDeskripsiIndex
} from "~/domain/raport/types/olah-deskripsi/data-olah-deskripsi-builder";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";
import type { SiswaType } from "~/types/siswa";

const kodeMapel = "MAT";
const siswa: SiswaWithValidation = {
    data: { id: 1 } as SiswaType,
    validation: {
        isValid: true,
        errors: {},
        duplicate: {},
    },
};

const mapel: jp_mapelApp = {
    idbaris: 1,
    kode: kodeMapel,
    idmapel: 1,
    nama_mapel: "Matematika",
    jp_perminggu: 4,
    following_students: 1,
    nama_mapel_ijazah: "Matematika",
    status: "aktif",
    index_in_rombel: 0,
    data_students: [{ id: siswa.data.id } as SiswaType],
    source: {
        id: 1,
        nama: "Matematika",
        kode: kodeMapel,
        kode_umum: kodeMapel,
        muatan: "",
        grup: "",
        kelompok: "",
    },
};

const referenceMax: RefrencePredikatFromRaportAsal = {
    isMax: true,
    isMin: false,
    skor: 95,
    type: "tp",
    id: 101,
    description: "Memahami konsep",
    predikat: "A",
};

const referenceMin: RefrencePredikatFromRaportAsal = {
    isMax: false,
    isMin: true,
    skor: 70,
    type: "tp",
    id: 102,
    description: "Menerapkan konsep",
    predikat: "B",
};

function build(sourceRows: ReadonlyMap<number, RaportSiapDeskripsiIndex>) {
    return DataSettingOlahDeskripsiTypeBuilder.build(
        new Map([[kodeMapel, mapel]]),
        new Map([[siswa.data.id, siswa]]),
        sourceRows,
        "tp",
        kodeMapel,
        {
            kompetensiSelected: "tp",
            refrence_descriptionMapper: new Map([[siswa.data.id, [referenceMax, referenceMin]]]),
            nilaiRaportMapper: new Map([[siswa.data.id, 88]]),
            resource_description: [],
        },
    )[0];
}

describe("DataSettingOlahDeskripsiTypeBuilder", () => {
    it("uses active references when a saved student row has no description for the selected subject", () => {
        const result = build(new Map([[siswa.data.id, {
            idbaris: 42,
            deskripsiByKode: new Map(),
        }]]));

        expect(result.idbaris).toBe(42);
        expect(result.data.id_max).toBe(referenceMax.id);
        expect(result.data.id_min).toBe(referenceMin.id);
        expect(result.data.nilai_raport).toBe(88);
    });

    it("translates saved competency IDs from the active reference and preserves the saved row", () => {
        const result = build(new Map([[siswa.data.id, {
            idbaris: 52,
            deskripsiByKode: new Map([[kodeMapel, {
                kode: kodeMapel,
                nilai_raport: 91,
                nama_mapel:'',
                id_max: 201,
                id_min: 202,
                predikat_max: "A",
                predikat_min: "B",
                description_max: "Deskripsi lama",
                description_min: "Deskripsi lama",
                kompetensi_type: "cp",
                predikat_mapel: "",
                deskripsi: "Deskripsi tersimpan",
                
            }]]),
        }]]));

        expect(result.idbaris).toBe(52);
        expect(result.data.id_max).toBe(referenceMax.id);
        expect(result.data.id_min).toBe(referenceMin.id);
        expect(result.data.nilai_raport).toBe(91);
        expect(result.data.kompetensi_type).toBe("cp");
    });

    it("preserves saved competency IDs when their reference type is still active", () => {
        const result = build(new Map([[siswa.data.id, {
            idbaris: 62,
            deskripsiByKode: new Map([[kodeMapel, {
                kode: kodeMapel,
                nilai_raport: 91,
                id_max: 301,
                id_min: 302,
                nama_mapel:'',
                predikat_max: "A",
                predikat_min: "B",
                description_max: "Deskripsi tersimpan",
                description_min: "Deskripsi tersimpan",
                kompetensi_type: "tp",
                predikat_mapel: "",
                deskripsi: "Deskripsi tersimpan",
            }]]),
        }]]));

        expect(result.idbaris).toBe(62);
        expect(result.data.id_max).toBe(301);
        expect(result.data.id_min).toBe(302);
        expect(result.data.nilai_raport).toBe(91);
    });

    it("uses row zero only when no saved row exists", () => {
        const result = build(new Map());

        expect(result.idbaris).toBe(0);
        expect(result.data.id_max).toBe(referenceMax.id);
    });

    it("rejects a reference mapper built for a different competence type", () => {
        expect(() => DataSettingOlahDeskripsiTypeBuilder.build(
            new Map([[kodeMapel, mapel]]),
            new Map([[siswa.data.id, siswa]]),
            new Map(),
            "tp",
            kodeMapel,
            {
                kompetensiSelected: "cp",
                refrence_descriptionMapper: new Map(),
                nilaiRaportMapper: new Map(),
                resource_description: [],
            },
        )).toThrow("Referensi raport asal tidak sesuai dengan kompetensi yang dipilih.");
    });
});
