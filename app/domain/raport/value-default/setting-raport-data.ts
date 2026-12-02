import { useAppSelector } from "~/context-reduct/hook";
import { useSettingRaportDefault } from "./setting-raport-default";
import { CurrentSettingRaportJenjang } from "~/context-reduct/selectores/setting-raport-selector";

export default function useSettingRaport(){
    const settingRaportServer = useAppSelector(CurrentSettingRaportJenjang);
    const SettingRaportDefault = useSettingRaportDefault();
    return settingRaportServer ?? SettingRaportDefault;
}