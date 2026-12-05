import SelTtdGuru from "~/components/ttd/sel-ttd-guru";
import SelTtdKepsek from "~/components/ttd/sel-ttd-kepsek";
import { getSessionApp } from "~/infrastructures/session-storage/app-session";
import { getSessionRombel } from "~/infrastructures/session-storage/rombel-session";
import { currentTapelProperties } from "~/lib/current-tapel";
import type{ UserPtk } from "~/types";

type Props={
    showStempel:boolean
    showTtdKepsek:boolean,
    showTtdWalas:boolean,
    titimangsa:Date,
    user:UserPtk|null,
    rombel:string,
}
export default function TtdRekapRaport({showStempel, showTtdKepsek, showTtdWalas, titimangsa, user, rombel}:Props){
    
    const findWalas = user?.friends.find(s=>s.kode_mapel_ampu === rombel);
    const jabatanGuru = findWalas?.jabatan ?? '';
    const mapel_or_kelas_ampu = findWalas?.kode_mapel_ampu?? ''
    const namaGuru = findWalas?.name ?? '';
    const nipGuru = findWalas?.nip ?? '';
    const idTtd = findWalas?.id_ttd ?? ''
    return (
        <table className="w-full leading-7 mt-12 mb-2 text-xs">
            <tbody>
                <tr>
                    <td className="text-center">
                        <SelTtdGuru 
                            id_ttd={idTtd}
                            showTtd={showTtdWalas} 
                            typeTitimangsa='none' 
                            jabatan={jabatanGuru} 
                            kode_mapel_ampu={mapel_or_kelas_ampu}
                            namaGuru={namaGuru}
                            nipGuru={nipGuru}
                        />
                        
                    </td>
                    <td className="w-1/3"/>
                    <td className="text-center">
                        <SelTtdKepsek 
                            showStempel={showStempel} 
                            typeTitimangsa='titimangsa' 
                            showTtd={showTtdKepsek} 
                            titimangsa={titimangsa}
                            className=""
                            />
                    </td>
                </tr>

            </tbody>
        </table>
    )
}