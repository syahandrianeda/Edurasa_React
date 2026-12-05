import { useEffect, useMemo } from "react";
import type { TabsConfigProps } from "~/components/tabs/generate-tabs";
import { TabConfigKopTtd } from "~/components/toolbars/config-default-toolbar";
import { setFokusMapel } from "~/context-reduct/global-state/kurikulum/fokus-mapel-slice";
import { useAppDispatch, useAppSelector } from "~/context-reduct/hook";
import { MapelRaportCurrentRombel } from "~/context-reduct/selectores/mapel-rombel-selector";
import RadioChooseFokusStrukturKurikulum from "~/controllers/rekap-tagihan-harian/toolbar/RadioChooseFokusStrukturKurikulum";
import RadioChooseFormatKategoriAssesmen from "~/controllers/rekap-tagihan-harian/toolbar/RadioChooseFormatKategirAssesmen";
import { KoleksiMapel } from "~/domain/mapel/koleksi-mapel";
import type { InterfaceMapel } from "~/types/mapel/mapel";
import ElemenToolbarInfo from "./context/elemen-toolbar-info";
import { KopCollectionTrigger } from "~/components/toolbars/kop-ttd/kop-ttd";


export const ConfigToolbarOlahNilai:TabsConfigProps = {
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
                element:<ElemenToolbarInfo/>
            },
            {
                value: 'tabKop',
                element: <KopCollectionTrigger/>
            },
            
        ]

}
