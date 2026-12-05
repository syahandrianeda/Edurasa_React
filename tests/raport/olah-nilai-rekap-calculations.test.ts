import { describe, expect, it } from "vitest";
import {
    calculateOlahNilaiRanks,
    calculateOlahNilaiSummary
} from "~/domain/raport/infrastructures/builder/olahNilaiRekapRaportCalculations";

describe("olah nilai rekap calculations", () => {
    it("calculates totals and averages only from member subjects", () => {
        expect(calculateOlahNilaiSummary([
            {asMember: true, nilai: 80},
            {asMember: true, nilai: 90},
            {asMember: true, nilai: null},
            {asMember: false, nilai: 100}
        ])).toEqual({jumlahNilai: 170, rerata: 56.67});
    });

    it("returns null totals when the student has no member subjects", () => {
        expect(calculateOlahNilaiSummary([
            {asMember: false, nilai: 100}
        ])).toEqual({jumlahNilai: null, rerata: null});
    });

    it("assigns unique deterministic ranks for ties and updates ranks after score changes", () => {
        const records = [
            {dataSiswa: {data: {id: 3, pd_nama: "Citra"}}, jumlahNilai: 160},
            {dataSiswa: {data: {id: 2, pd_nama: "Budi"}}, jumlahNilai: 160},
            {dataSiswa: {data: {id: 1, pd_nama: "Andi"}}, jumlahNilai: 140}
        ];

        expect(calculateOlahNilaiRanks(records)).toEqual(new Map([
            [2, 1],
            [3, 2],
            [1, 3]
        ]));

        records[2].jumlahNilai = 170;

        expect(calculateOlahNilaiRanks(records)).toEqual(new Map([
            [1, 1],
            [2, 2],
            [3, 3]
        ]));
    });
});
