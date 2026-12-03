import { TdEdura, ThEdura, TRowEdura } from "~/components/tabels/tabel-components";
import TableWithScrolling from "~/components/tabels/table-with-scrolling";
import useSettingRaport from "~/domain/raport/value-default/setting-raport-data";
import BadgeSourceSetting from "~/pages/raport/comp/badge-source-setting";

export default function TableSettingDeskripsiKompetensi(){
    const settingRaport = useSettingRaport();
    const data = settingRaport?.refrensi_deskripsi_mapel ?? [];
    return (
        <>
        <BadgeSourceSetting isFromServer={settingRaport?.idbaris !== 0}/>
                        
            <TableWithScrolling>
                <thead>
                    <TRowEdura>
                        <ThEdura>No.</ThEdura>
                        <ThEdura>Kode</ThEdura>
                        <ThEdura>Mata Pelajaran</ThEdura>
                        <ThEdura className="text-wrap">Refrensi Kompetensi Deskripsi</ThEdura>
                    </TRowEdura>
                </thead>
                <tbody>
                    {
                        data.length === 0 ?  (
                            <TRowEdura>
                                <TdEdura colSpan={4} className="text-center">Tidak ada data</TdEdura>
                            </TRowEdura>
                        ):(
                            data.map((mapel, iMapel)=>
                                <TRowEdura key={mapel.kode_mapel+'_'+iMapel}>
                                    <TdEdura className="text-center">{iMapel + 1}.</TdEdura>
                                    <TdEdura className="text-start">{mapel.kode_mapel}</TdEdura>
                                    <TdEdura className="text-start">{mapel.mapel_name}</TdEdura>
                                    <TdEdura className="text-center uppercase">{mapel.kompetensi}</TdEdura>
                                </TRowEdura>
                            )
                        )
                    }
                </tbody>
            </TableWithScrolling>
        </>
    )
}