import DetailComp from "~/components/details-comp/detail-comp";
import { useAppSelector } from "~/context-reduct/hook";
import { RekapKokurikuler } from "~/context-reduct/selectores/data-kokurikuler-app-type-selector";
import getFaseByRombel from "~/lib/get-fase-by-rombel";

type Props = {
    rombel:string,
    jumlahKegiatanYangDilaksanakan:number
}
export default function RekapKokurikulerYangDilaksanakanDanDilaporkan({rombel, jumlahKegiatanYangDilaksanakan}:Props){
    const fase = getFaseByRombel(rombel)
    const dataRekap = useAppSelector(RekapKokurikuler);
    const dataKokurikulerCurrentRombel = dataRekap.filter(s=>s.rombel === rombel);
    const jumlahKegiatanKokurikulerCurrentFase = useAppSelector(st=>st.kokurikulerKegiatan.data)?.filter(s=>s.fase === fase)?.length
    const KegiatanYangDipilih = dataKokurikulerCurrentRombel?.map(m=>m.kokurikuler_kegiatan_id.length) || [0,0] ;
    const jumlahKegiatanYangDipilih = KegiatanYangDipilih.length>0 ?KegiatanYangDipilih?.reduce((a, b)=>a+b):0
    
    
    return (
        <DetailComp titleSummary='Kegiatan Kokurikuler yang Dilaksanakan' className='bg-transparent'>
            <div className="leading-normal">
                Dari <strong>{jumlahKegiatanKokurikulerCurrentFase} kegiatan</strong> pada fase {fase}, {
                    jumlahKegiatanYangDipilih === 0 ? (
                        <span>kelas {rombel} <strong>belum memilih kegiatan</strong>  perencanaan kegiatan Kokurikuler</span>
                    ):(
                        <span>
                            kelas {rombel} memilih <strong>{jumlahKegiatanYangDipilih} kegiatan</strong> yang direncanakan pelaksanaannya. 
                            Dan <strong>{jumlahKegiatanYangDilaksanakan} kegiatan</strong> yang dilaporkan ke Buku Raport.
                        </span>
                    )
                }

            </div>
        </DetailComp>
    )
}