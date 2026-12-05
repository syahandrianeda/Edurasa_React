import CardKalkulasiSkorSheet from "~/controllers/rekap-tagihan-harian/sheet/CardKalkulasiSkorSheet";
import type { DataRekapRaportSementaraSheetPreview } from "./SheetDetailRekapRaportSementara";


export function CardSummaryRekapRaport({ item }: { item: DataRekapRaportSementaraSheetPreview|null; }) {
    const jumlahInstrumenLain = item?.data?.data?.totalInstrumenTagihan ?? 0;
    const jumlahSkorLain = item?.data?.data?.jumlahTotalSkor ?? 0
    const skorLain = item?.data?.data?.nilaiRaport ?? 0
    
    return (
            <CardKalkulasiSkorSheet
                jumlahInstrumen={jumlahInstrumenLain}
                jumlahSkor={jumlahSkorLain}
                skor={skorLain}
                fokus={"Real Yang dikerjakan Siswa"}
            >
                <div className="text-center font-extrabold text-[10px] mb-0 leading-1">Nilai Berdasarkan Instrumen yang Dikerjakan</div>
                <div className="text-center font-extrabold text-[10px]">{item?.data?.data?.mapel?.nama}</div>
            </CardKalkulasiSkorSheet>
        );
}
