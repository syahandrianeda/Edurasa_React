import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import DtoKokurikulerProfilLulusan from "~/dtos/dto-kokurikuler-profil-lulusan";

export const PureOrphanProfilLulusanSelector = (state:RootState)=>state.profilLulusan.data;

export const ProfilLulusanSheetTypeSelector = createSelector(
    [
        PureOrphanProfilLulusanSelector
    ],
    (data)=>DtoKokurikulerProfilLulusan.arrayFromSheet(data)
);

export const ProfilLulusanAppSelector = createSelector(
    [
        PureOrphanProfilLulusanSelector
    ],
    (data)=>DtoKokurikulerProfilLulusan.fromSheetToProfilLulusanAppType(data)
)

