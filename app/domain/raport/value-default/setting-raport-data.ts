import { useAppSelector } from "~/context-reduct/hook";
import { useSettingRaportDefault } from "./setting-raport-default";
import { CurrentSettingRaportRombel } from "~/context-reduct/selectores/setting-raport-selector";

export default function useSettingRaport(){
    const settingRaportServer = useAppSelector(CurrentSettingRaportRombel);
    const SettingRaportDefault = useSettingRaportDefault();
    return settingRaportServer ?? SettingRaportDefault;
}