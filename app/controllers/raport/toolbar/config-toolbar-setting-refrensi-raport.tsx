import type { TabsConfigProps } from "~/components/tabs/generate-tabs";
import InfoSettingRefrensiDeskripsiRaport from "./InfoSettingRefrensiDeskripsiRaport";

export const ConfigSettingRefrensiDeskripsiRaport:TabsConfigProps = {
    defaultValue:'tab1',
    tabList:[
        {
            value:'tab1',
            label:'Info'
        },
    ],
    contentList:[
            {
                value:'tab1',
                element:<InfoSettingRefrensiDeskripsiRaport/>
            },
        ]

}