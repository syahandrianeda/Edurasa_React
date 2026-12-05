import { Badge } from "~/components/ui/badge"
import { cn } from "~/lib/utils"

type Props = {
    isFromServer:boolean,
    className?:string
}
export default function BadgeSourceSetting({isFromServer, className}:Props){
    return (
        <div className={cn('text-[8px] print:hidden my-1 bg-white w-fit pe-4 rounded-s-full rounded-e-full', className)}>
            <div className='flex items-center gap-2'>
                <Badge variant={"default"} className={cn('rounded-full w-2 aspect-square', isFromServer? 'bg-green-300':'bg-rose-300')}/>
                <span>{isFromServer?'Telah':'Belum'} disimpan</span>
            </div>
        </div>
    )
}