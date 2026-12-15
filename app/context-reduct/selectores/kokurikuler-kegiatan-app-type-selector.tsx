import DtoKokurikulerKegiatan from "~/dtos/dto-kokurikuler-kegiatan";
import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../store";

export const PureKokurikulerKegiatanSelector = (state:RootState)=>state.kokurikulerKegiatan.data;

export const KokurikulerKegiatanSheetTypeSelector = createSelector(
    [
        PureKokurikulerKegiatanSelector
    ],
    (data) => DtoKokurikulerKegiatan.arrayFromSheet(data)
)

