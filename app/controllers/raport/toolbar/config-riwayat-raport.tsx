import type { TabsConfigProps } from "~/components/tabs/generate-tabs";
import KontrolRiwayatRaport from "./riwayat-raport/kontrol-riwayat-raport";

export const ConfigRiwayatRaport:TabsConfigProps = {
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
                element:<KontrolRiwayatRaport/>
            },
        ]

}