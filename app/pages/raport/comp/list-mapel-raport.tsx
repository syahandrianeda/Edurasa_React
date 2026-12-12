import { Badge } from "~/components/ui/badge";
import type { jp_mapelApp } from "~/types/mapel/jp_mapel";

export default function ListKeteranganMapelRaport({mapel}:{mapel:jp_mapelApp[]}){
    return (
        <ol className="list-disc list-outside ps-6 text-[10px]">
            <li className="list-item">
                <Badge className="bg-rose-200 p-1.5 rounded-none"/> Nilai kurang dari KKTP
            </li>
            {
                mapel.map((item, iMapel)=>
                    <li key={item.kode} className="list-item">
                        <p>
                        <strong>{item.kode}</strong> : <span>{item.nama_mapel}</span> 
                        </p>
                    </li>
                )
            }
        </ol>
    )
}