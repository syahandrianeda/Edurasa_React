import { Badge } from "~/components/ui/badge";
import type { JenisKurikulumType } from "~/domain/kurikulum/jenis-kurikulum-type";

export default function BadgeKurikulum({data}:{data:JenisKurikulumType|null}){
    switch(data){
        case 'kurmer':
            return <Badge className="bg-green-300 border-sky-800 text-sky-900 text-[10px]" variant={"default"}>Kurmer</Badge>;
        case 'kurtilas':
            return <Badge className="bg-amber-300 border-sky-800 text-sky-900 text-[10px]" variant={"default"}>Kurtilas</Badge>;
        default:
            return null
    }
}