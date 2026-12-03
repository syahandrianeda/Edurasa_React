import { createCrudProvider } from "~/crud/crud-template-provider";
import type { SettingRaportServiceInterface } from "~/domain/interfaces/setting-raport-service-interface";
import type { SettingRaportSheetType } from "~/types/raport/setting-raport-type";

export const {
    CrudProvider: CrudSettingRaport,
    useCrud: useCrudSettingRaport,
} = createCrudProvider<SettingRaportSheetType, SettingRaportServiceInterface>()