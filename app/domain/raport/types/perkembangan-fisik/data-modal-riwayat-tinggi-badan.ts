import type { Updater } from "use-immer"
import type { NilaiRaportAppType } from "~/types/raport/nilai-raport-sheet-type"
import type { PengolahanPerkembanganFisik } from "./pengolahan-perkembangan-fisik"
import type { RiwayatJenjangPerSemester } from "~/lib/get-riwayat-semester"

export type DataModalRiwayatTinggiBadanType = {
    rombel:string,
    source:PengolahanPerkembanganFisik[],
    // data: PengolahanPerkembanganFisik[],
    setData: Updater<PengolahanPerkembanganFisik[]>   
}