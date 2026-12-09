import { textPrefixDeskripsi, textSparatorDeskripsi } from "~/domain/raport/types/olah-deskripsi/setting-olah-deskripsi";

type  Props ={
    predikatMax : String,
    predikatMin : String,
     deskripsiMaks  : string
     deskripsiMin  : string

}
export function VisualisasiPengolahanTeksDeskripsi( {predikatMax, deskripsiMaks, predikatMin, deskripsiMin} : Props){
    if(predikatMax==='' || deskripsiMaks === '' || predikatMin === '' || predikatMin === '') return null
    return (
        <div className="text-[8px]">
             <p>{textPrefixDeskripsi}<strong className="text-green-500">{predikatMax}</strong>{textSparatorDeskripsi}<span className="text-sky-500" >{deskripsiMaks}</span></p>
             <p><strong className="text-amber-300">{predikatMin}</strong>{textSparatorDeskripsi}<span className="text-rose-500" >{deskripsiMin}</span></p>
        </div>
    )
}