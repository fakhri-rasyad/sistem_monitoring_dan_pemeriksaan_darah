import { FormProvider, useForm } from "react-hook-form";
import KomposisiTubuhSection from "./komposisi_tubuh_section";
import KunjunganSection from "./kunjungan_section";
import PemeriksaanSection from "./pemeriksaan_section";
import { Button } from "@/components/ui/button";
import {
  KunjunganFormSchema,
  KunjunganFormValue,
} from "../schema/kunjungan_form_schema";
import { zodResolver } from "@hookform/resolvers/zod";
import DataLabSection from "./data_lab_section";
import { postKunjunganSubmit } from "@/services/submit";
import { handleApiError, showToastFromResponse } from "@/lib/utils";
import { MetodePembayaran } from "@/enum/metode_pembayaran";
import TagihanSection from "./tagihan_section";
import { useRouter } from "next/navigation";

interface KunjunganFormProps {
  pasien_public_id: string;
}

export default function KunjunganForm({
  pasien_public_id,
}: KunjunganFormProps) {
  const router = useRouter();
  const defaultValue = {
    pasien_public_id: pasien_public_id,
    kunjungan: {
      tanggal: "",
      tensi: "",
    },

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
      biaya_alat: 0,
      metode_pembayaran: MetodePembayaran.Cash,
    },
  };

  const form = useForm<KunjunganFormValue>({
    resolver: zodResolver(KunjunganFormSchema),
    defaultValues: defaultValue,
  });

  async function onSubmit(values: KunjunganFormValue) {
    try {
      const res = await postKunjunganSubmit(values);

      showToastFromResponse(res);
      if (res.StatusCode >= 200 && res.StatusCode < 300) {
        form.reset(defaultValue);
        router.back();
      }
    } catch (e) {
      handleApiError(e);
    }
  }

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, (error) => {
          console.log(error);
        })}
        className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6"
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <KunjunganSection />
          <KomposisiTubuhSection />
        </div>

        <PemeriksaanSection />

        <DataLabSection />

        <TagihanSection />

        <div className="flex justify-end">
          <Button type="submit" size="lg">
            Simpan Pemeriksaan
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
