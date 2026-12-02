import { cn } from "~/lib/utils"

export default function InfoStatusServerMapel({hasRegisteredMapel, className}:{hasRegisteredMapel:boolean, className?:string}){
    const message:string = hasRegisteredMapel ?
        `Data mata pelajaran di kelas Anda telah disimpan di server`:
        `Mata Pelajaran ini adalah mata pelajaran yang telah ditetapkan aplikasi. Anda belum menyimpan mata pelajaran yang telah Anda laksanakan di kelas.`
    return (
        <div className={cn("p-1 border rounded-2xl shadow-md shadow-sky-900", className)}>{message}</div>
    )
}