import type { PengolahanPrestasiRaport } from "./prestasi-raport-type";
import type { Updater } from "use-immer";

export type ModalPengolahanPrestasiRaport = {
    data: PengolahanPrestasiRaport,
    updateData:Updater<PengolahanPrestasiRaport[]>,
    noUrut: number|null

} 

