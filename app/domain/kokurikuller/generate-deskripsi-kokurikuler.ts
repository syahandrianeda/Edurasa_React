import type { DataNilaiKokurikulerSiswa } from "~/types/kokurikuler/data-penilaian-kokurikuler";

export default function generateDeskripsiKokurikuler(data:DataNilaiKokurikulerSiswa[]):string|null {
    const dataOnlyHasPredikat = data
        .map(kegiatan=>({
            ...kegiatan,
            capaian_profil_lulusan: kegiatan.capaian_profil_lulusan.filter(capaian=>capaian.predikat !== null)
        }))
        .filter(kegiatan=>kegiatan.capaian_profil_lulusan.length > 0);

    if(dataOnlyHasPredikat.length === 0) return null;

    let result:string = '';
    let result2:string = '';
    result +=`Pada semester ini, ananda menunjukkan capaian yang baik dalam penguatan profil lulusan, `
    result +=`yang ditunjukkan melalui kegiatan kokurikuler `;
    for(const item of dataOnlyHasPredikat){
        const {jenis_kegiatan,nama_kegiatan, tujuan_akhir_kegiatan, capaian_profil_lulusan} = item;
        result += `${jenis_kegiatan}: ${nama_kegiatan}.\r\n`;
        for(const capaian of capaian_profil_lulusan){
            const {dimensi, subdimens, predikat} =  capaian;
            result2+=`Pada dimensi ${dimensi}, ananda ${predikat} dalam subdimensi ${subdimens} dengan tujuan akhir kegiatan ${tujuan_akhir_kegiatan}.\r\n`
        }
    }

    return result+result2
}