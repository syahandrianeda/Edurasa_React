import type { Updater } from "node_modules/use-immer/dist/index.mjs"
import type { DataRekapRaportOlahNilaiView } from "../rekap-raport-olah-nilai-view"
import type { jp_mapelApp } from "~/types/mapel/jp_mapel"
import type { OlahNilaiPerbandinganDataType } from "~/types/raport/OlahNilaiPerbandingan"

export type ModalPengolahanNilaiRiwayatRaport= {
    rombel: string
    source: DataRekapRaportOlahNilaiView[],
    koleksiMapel:jp_mapelApp[]
    updateData:Updater<DataRekapRaportOlahNilaiView[]>
}

export type ModalPengolahanNilaiKoreksian = {
    rombel: string,
    source: OlahNilaiPerbandinganDataType[],
    koleksiMapel: jp_mapelApp[],
    updateData:Updater<OlahNilaiPerbandinganDataType[]>
}