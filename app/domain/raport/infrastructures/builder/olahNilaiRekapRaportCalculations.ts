import Decimal from "decimal.js";
import type {
    DataRekapRaportOlahNilaiView,
    RekapOlahNilaiView
} from "../../types/rekap-raport-olah-nilai-view";

type RankableRekap = {
    dataSiswa: {
        data: {
            id: number;
            pd_nama?: string | null;
        };
    };
    jumlahNilai: number | null;
};

export function calculateOlahNilaiSummary(
    dataNilai: readonly Pick<RekapOlahNilaiView, "asMember" | "nilai">[]
): Pick<DataRekapRaportOlahNilaiView, "jumlahNilai" | "rerata"> {
    const scores = dataNilai
        .map(nilai => Decimal(nilai.nilai ?? 0));
    const sourceReal = dataNilai.filter(s=>s.asMember).map(m=>m.nilai ?? null);
    const allNull = sourceReal.every(s=> s ===null)
    if (scores.length === 0) {
        return {jumlahNilai: null, rerata: null};
    }

    const total = Decimal.sum(...scores);

    return {
        jumlahNilai: allNull? null:  total.toDecimalPlaces(0).toNumber(),
        rerata: allNull? null: total.div(scores.length).toDecimalPlaces(2).toNumber()
    };
}

export function calculateOlahNilaiRanks(
    dataRekap: readonly RankableRekap[]
): Map<number, number|null> {
    const sortedData = [...dataRekap].sort((a, b) => {
        const totalDifference = (b.jumlahNilai ?? 0) - (a.jumlahNilai ?? 0);
        if (totalDifference !== 0) return totalDifference;

        const nameDifference = (a.dataSiswa.data.pd_nama ?? "").localeCompare(
            b.dataSiswa.data.pd_nama ?? "",
            "id",
            {sensitivity: "base"}
        );
        if (nameDifference !== 0) return nameDifference;

        return a.dataSiswa.data.id - b.dataSiswa.data.id;
    });
    const allNull = dataRekap.every(s=>s.jumlahNilai === null);
    if(allNull){
        return new Map(sortedData.map((data, index) => [data.dataSiswa.data.id, null]));

    }
    return new Map(sortedData.map((data, index) => [data.dataSiswa.data.id, index + 1]));
}
