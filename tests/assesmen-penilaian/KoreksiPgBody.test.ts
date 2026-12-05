import { createElement, useCallback, useState } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { KoreksiPgBody } from "~/controllers/assesmen-penilaian/modals/fields/KoreksiPgBody";
import type { HandleUpdateResponKoreksi } from "~/domain/bank-soal/koreksi";
import type { DataTemplateKoreksiSiswa } from "~/types/penilaian/DataTemplateKoreksiSiswa";

vi.mock("~/controllers/assesmen-penilaian/modals/fields/popover-preview-soal-pg-koreksian", () => ({
    default: () => null
}));

describe("KoreksiPgBody", () => {
    it("syncs an initial score after render without updating the parent during render", () => {
        const handleUpdateSpy = vi.fn();
        const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

        function Harness() {
            const [skor, setSkor] = useState<number | undefined>();
            const handleUpdate = useCallback<HandleUpdateResponKoreksi>((bentukSoal, noPrefix, patch) => {
                handleUpdateSpy(bentukSoal, noPrefix, patch);
                setSkor(patch.skor);
            }, []);
            const data = [{
                no_prefix: 1,
                soal: {
                    json_alat_jawab: {
                        valid: [0],
                        OpsiPilihanJawaban: [{index: 0, content: "Pilihan A"}]
                    }
                },
                respon: {respon: "A", skor}
            }] as unknown as DataTemplateKoreksiSiswa[];

            return createElement(
                "table",
                null,
                createElement(KoreksiPgBody, {data, handleUpdate})
            );
        }

        try {
            render(createElement(Harness));

            expect(handleUpdateSpy).toHaveBeenCalledTimes(1);
            expect(handleUpdateSpy).toHaveBeenCalledWith("pg", 1, {skor: 100});
            expect(screen.getByText("100")).toBeTruthy();
            expect(consoleError.mock.calls.flat().join(" ")).not.toContain("Cannot update a component");
        } finally {
            consoleError.mockRestore();
        }
    });
});
