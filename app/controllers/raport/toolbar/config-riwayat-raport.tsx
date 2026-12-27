import type { TabsConfigProps } from "~/components/tabs/generate-tabs";
import KontrolRiwayatRaport from "./riwayat-raport/kontrol-riwayat-raport";
import { TabConfigKopTtd } from "~/components/toolbars/config-default-toolbar";
import { KopCollectionTrigger } from "~/components/toolbars/kop-ttd/kop-ttd";

export const ConfigRiwayatRaport:TabsConfigProps = {
    defaultValue:'tab1',
    tabList:[
        {
            value:'tab1',
            label:'Info'
        },
        {
            value: 'tabKop',
            label: 'KOP'
        },
    ],
    contentList:[
            {
                value:'tab1',
                element:<KontrolRiwayatRaport/>
            },
        {
                    value: 'tabKop',
                    element: <KopCollectionTrigger/>
                },
        ]

}