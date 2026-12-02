import DtoSettingJadwalMapel from "~/dtos/dto-setting-jadwal-mapel";
import type { RootState } from "../store";
import { createSelector } from "@reduxjs/toolkit";


export const settingJadwalMapelPureSelector = (state:RootState)=>state.settingJadwalMapel.data;//settingJadwal;
export const DtoSettingJadwalMapelSelector = createSelector(
    [settingJadwalMapelPureSelector],
    (dto)=>DtoSettingJadwalMapel.arrayFromSheet(dto)
)