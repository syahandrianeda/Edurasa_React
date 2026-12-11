import { useAppSelector } from "~/context-reduct/hook";
import { useSettingRaportDefault } from "./setting-raport-default";
import { CurrentSettingRaportRombel } from "~/context-reduct/selectores/setting-raport-selector";
import type { SettingRaportAppType } from "~/types/raport/setting-raport-type";

export function resolveSettingRaport(
    settingRaportServer: SettingRaportAppType | undefined,
    settingRaportDefault: SettingRaportAppType
): SettingRaportAppType {
    return settingRaportServer && settingRaportServer.idbaris !== 0
        ? settingRaportServer
        : settingRaportDefault;
}

export default function useSettingRaport(){
    const settingRaportServer = useAppSelector(CurrentSettingRaportRombel);
    const SettingRaportDefault = useSettingRaportDefault();
    return resolveSettingRaport(settingRaportServer, SettingRaportDefault);
}