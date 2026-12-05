import type { jp_mapelApp } from "~/types/mapel/jp_mapel";

export default function ListKeteranganMapelRaport({mapel}:{mapel:jp_mapelApp[]}){
    return (
        <ol className="list-disc list-outside ps-6 text-[10px]">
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