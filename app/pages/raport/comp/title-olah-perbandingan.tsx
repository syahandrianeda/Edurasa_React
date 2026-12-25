import {useMemo} from 'react';
import { currentTapel, currentTapelProperties } from '~/lib/current-tapel';
import { getLetters } from '~/lib/get-letters';
import { getNumberFromString } from '~/lib/get-number';
import { getRiwayatSemesterWithJenjang } from '~/lib/get-riwayat-semester';
import { cn } from '~/lib/utils';

export default function TitleOlahPerbandingan({rombel}:{rombel:string}){
    const tapelCurrent = currentTapel({variant:'full'});
    const semesterCurrent = currentTapelProperties({variant:'getSemester', tgl:new Date()});
    const kelasSebelumnya = useMemo(()=>{
        const jenjang = getNumberFromString(rombel);
        const riwayatTapel = getRiwayatSemesterWithJenjang(jenjang,new Date());
        const nameRombel = getLetters(rombel);
        const lastRiwayatTapel  = riwayatTapel.at(0);
        if(lastRiwayatTapel?.jenjang){
            return lastRiwayatTapel?.jenjang + nameRombel
        }
    }, [rombel]);
    const tapelSemesterSebelumnya = useMemo(()=>{
        const jenjang = getNumberFromString(rombel);
        const riwayatTapel = getRiwayatSemesterWithJenjang(jenjang,new Date());
        const lastRiwayatTapel = riwayatTapel.at(0);
        const semester = lastRiwayatTapel?.semester;
        const kodeTapel = String(lastRiwayatTapel?.tapel).slice(0,2).padStart(4, "20");
        const kodeTapel2 = String(lastRiwayatTapel?.tapel).slice(-2).padStart(4, "20");
        
        return kodeTapel +'/'+kodeTapel2 + ' semester ' + semester
        
    }, [rombel] )
        
    return (
        <>
        <h3 className="text-2xl mb-0 font-extrabold uppercase text-center">Perbdandingan Pengolahan Nilai Raport</h3>
        <h3 className={cn("text-lg mb-0 font-extrabold uppercase text-center", !kelasSebelumnya && 'mb-7')}>Kelas {rombel} {tapelCurrent} semester {semesterCurrent}</h3>
        {
            kelasSebelumnya && (
                <h3 className="text-lg mb-7 font-extrabold uppercase text-center">sebelumnya Data Kelas {kelasSebelumnya} {tapelSemesterSebelumnya}</h3>
            )
        }

        </>
    )
}