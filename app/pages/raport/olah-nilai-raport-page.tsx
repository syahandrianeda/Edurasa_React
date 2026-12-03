import { useAppSelector } from "~/context-reduct/hook"
import { InstanceDataTagihanPenilaianSector } from "~/context-reduct/selectores/daftar-tagihan-penilaian-selector";
import { currentTapel, currentTapelProperties } from "~/lib/current-tapel";

export default function OlahRekapNilaiRaportPage(){
    const rombel = useAppSelector(state=>state.fokusRombel.value);
    const semester = currentTapelProperties({variant:'getSemesterWithGanjilGenap'});
    const tapel = currentTapel({variant:'full'});
    const instancPaketSoal = useAppSelector(InstanceDataTagihanPenilaianSector)
    const dataNilaiPerKategoriTagihan = instancPaketSoal?.raporAsal;//?.find(s=>s.type === 'harian');
    const memberMapel = instancPaketSoal?.dataSiswaHasMapel;
    const mapelRaport = instancPaketSoal?.MapelRaport;
    const kategoriAssesmenPattern = instancPaketSoal?.kaleksiKategoriAssesmen;
    console.log({dataNilaiPerKategoriTagihan, memberMapel, mapelRaport, kategoriAssesmenPattern})
    return(
        <div className="p-1">
            <h3 className="text-2xl mb-0 font-extrabold uppercase text-center">Rekapitulasi Nilai Raport</h3>
            <h4 className="text-xl mb-0 font-extrabold uppercase text-center">Kelas {rombel} Semester {semester}</h4>
            <h4 className="text-lg mb-7 font-extrabold uppercase text-center">{tapel}</h4>

        </div>
    )
}