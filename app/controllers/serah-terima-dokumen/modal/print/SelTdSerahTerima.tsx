import { TdEdura } from "~/components/tabels/tabel-components";



export function SelTdSerahTerima({ keyData, value }: { keyData: string; value: any; }) {
    switch (keyData) {
        case 'Orang Tua':
        case 'orang_tua':
            return <TdEdura className="text-wrap">{value?.nama_ayah} / {value?.nama_ibu}</TdEdura>;
        case 'tempat_tanggal_lahir':
        case 'Tempat_tanggal_lahir':
            return <TdEdura className="text-wrap capitalize">{value?.ttl?.toLowerCase()}</TdEdura>;
        case 'kelas_ampu':
            return <TdEdura className="text-wrap capitalize">{value?.kelas_ampu?.join(', ')}</TdEdura>;
        case 'pd_nama':
            return <TdEdura className="text-nowrap capitalize">{value?.toLowerCase()}</TdEdura>;
        default:
            return <TdEdura className="text-wrap">{typeof value === 'object' ? JSON.stringify(value): value}</TdEdura>;
    }
}
