"use client";

import { FormProvider } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useForm } from "react-hook-form";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// import { toPayload } from "../mapper/toPayload";
import PatientSection from "./pasien_section";
import KunjunganSection from "./kunjungan_section";
import PemeriksaanSection from "./pemeriksaan_section";
import KomposisiTubuhSection from "./komposisi_tubuh_section";
import {
  PemeriksaanFormSchema,
  PemeriksaanFormValues,
} from "../schema/pemeriksaan_form_schema";
import { postSubmit } from "@/services/submit";
import { Dialog } from "@/components/ui/dialog";
import { handleApiError, showToastFromResponse } from "@/lib/utils";
import { MetodePembayaran } from "@/enum/metode_pembayaran";
import TagihanSection from "./tagihan_section";
import DataLabSection from "./data_lab_section";
import { SectionCard } from "@/components/shared/section_card";
import { ClipboardClock } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function PemeriksaanForm() {
  const defaultFormValues: PemeriksaanFormValues = {
    pasien: {
      pasien_create: {
        nama: "",
        alamat: "",
        tempat_lahir: "",
        tanggal_lahir: "",
        nomor_hp: "",
        email: "",
        pekerjaan_public_id: "",
      },
      pasien_public_id: null,
    },
    alergi_pasiens: [],
    pantangan_pasiens: [],
    riwayat_penyakit_pasiens: [],
    kunjungan: { tanggal: "", tensi: "" },
    pemeriksaan: {
      diperiksa_at: "",
      subjective: "",
      objective: "",
      evaluasi: "",
      planning_terapi: "",
    },
    komposisi_tubuh: {
      berat_badan: 1,
      tinggi_badan: 1,
      indeks_massa_tubuh: 0,
      air_tubuh: 0,
      massa_lemak: 0,
      massa_otot: 0,
      massa_tulang: 0,
      visceral_fat_rating: 0,
      fat_percentage_lower_limit: 0,
      fat_percentage_upper_limit: 0,
      fat_mass_lower_limit: 0,
      fat_mass_upper_limit: 0,
    },
    data_labs: [],
    tagihan: {
      biaya_konsultasi: 150000,
      biaya_alat: 20000,
      metode_pembayaran: MetodePembayaran.Cash,
    },
  };

  const form = useForm<PemeriksaanFormValues>({
    resolver: zodResolver(PemeriksaanFormSchema),
    defaultValues: defaultFormValues,
    mode: "onChange",
  });
  async function onSubmit(values: PemeriksaanFormValues) {
    try {
      const res = await postSubmit(values);

      showToastFromResponse(res);
      if (res.StatusCode >= 200 && res.StatusCode < 300) {
        form.reset(defaultFormValues);
      }
    } catch (e) {
      handleApiError(e);
    }
  }

  return (
    <FormProvider {...form}>
      <Dialog>
        <form
          onSubmit={form.handleSubmit(onSubmit, (error) => {
            console.log(error);
          })}
          className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6"
        >
          <PatientSection />

          <SectionCard icon={ClipboardClock} title="Data Kunjungan">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <KunjunganSection />
              <KomposisiTubuhSection />

              <div className="col-span-2">
                <PemeriksaanSection />
              </div>

              <DataLabSection />

              <TagihanSection />
            </div>
          </SectionCard>

          <div className="flex justify-end">
            <Button type="submit" size="lg">
              Simpan Pemeriksaan
            </Button>
          </div>
        </form>
      </Dialog>
    </FormProvider>
  );
}
