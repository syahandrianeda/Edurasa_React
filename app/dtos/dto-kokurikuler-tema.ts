import type { KokurikulerKegiatanSheetType } from "~/types/kokurikuler/kokurikuler-kegiatan-sheet-type";
import type { KokurikulerTemaSheetType } from "~/types/kokurikuler/kokurikuler-tema-sheet-type";
import { resolveNumber, resolveString } from "./_resolver";
import type { FaseKurikulumType } from "~/types/kurikulum/fase-kurikulum";
import type { faseMerdekaType } from "~/types/kurikulum/kurikulum-type";
import { data } from "react-router";

export default class DtoKokurikulerTema{
    static fromSheet(data: Record<string, any>):KokurikulerTemaSheetType{
        return {
            idbaris: resolveNumber(data.idbaris),
            tema: resolveString(data.tema),
            subtema: resolveString(data.subtema),
            fase: resolveString(data.fase) as faseMerdekaType
        }
    }

    static arrayFromSheet(data: Record<string, any>[]):KokurikulerTemaSheetType[]{
        return data.map(this.fromSheet);
    }
}