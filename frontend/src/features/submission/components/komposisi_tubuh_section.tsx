"use client";

import {
  FieldGroup,
  FieldLabel,
  Field,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Controller, useFormContext } from "react-hook-form";
import { useEffect } from "react";
import { SectionCard } from "@/components/shared/section_card";
import { CirclePercent } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function KomposisiTubuhSection() {
  const { control, register, setValue, watch } = useFormContext();

  const beratBadan = watch("komposisi_tubuh.berat_badan");
  const tinggiBadan = watch("komposisi_tubuh.tinggi_badan");

  useEffect(() => {
    if (!beratBadan || !tinggiBadan) {
      setValue("komposisi_tubuh.indeks_massa_tubuh", 0);
      return;
    }

    const bmi = beratBadan / Math.pow(tinggiBadan / 100, 2);

    setValue("komposisi_tubuh.indeks_massa_tubuh", Number(bmi.toFixed(2)), {
      shouldValidate: true,
      shouldDirty: true,
    });
  }, [beratBadan, tinggiBadan, setValue]);

  return (
    <SectionCard
      id="komposisi_tubuh"
      title="Data Komposisi Tubuh Pasien"
      description="Bagian pengisian data komposisi tubuh pasien pada kunjungan"
      icon={CirclePercent}
    >
      <FieldGroup>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Controller
            control={control}
            name="komposisi_tubuh.berat_badan"
            render={({ fieldState }) => (
              <Field>
                <FieldLabel>Berat Badan (Kg)</FieldLabel>
                <Input
                  {...register("komposisi_tubuh.berat_badan", {
                    valueAsNumber: true,
                  })}
                  step="0.01"
                  type="number"
                  aria-invalid={fieldState.invalid}
                  id="komposisi_tubuh.berat_badan"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            control={control}
            name="komposisi_tubuh.tinggi_badan"
            render={({ fieldState }) => (
              <Field>
                <FieldLabel>Tinggi Badan (cm)</FieldLabel>
                <Input
                  {...register("komposisi_tubuh.tinggi_badan", {
                    valueAsNumber: true,
                  })}
                  step="0.01"
                  type="number"
                  aria-invalid={fieldState.invalid}
                  id="komposisi_tubuh.tinggi_badan"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            control={control}
            name="komposisi_tubuh.indeks_massa_tubuh"
            render={({ fieldState }) => (
              <Field>
                <FieldLabel>BMI (Kg/m²)</FieldLabel>
                <Input
                  step="0.01"
                  {...register("komposisi_tubuh.indeks_massa_tubuh", {
                    valueAsNumber: true,
                  })}
                  type="number"
                  aria-invalid={fieldState.invalid}
                  id="komposisi_tubuh.indeks_massa_tubuh"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Controller
            control={control}
            name="komposisi_tubuh.air_tubuh"
            render={({ fieldState }) => (
              <Field>
                <FieldLabel>Air Tubuh (mL)</FieldLabel>
                <Input
                  {...register("komposisi_tubuh.air_tubuh", {
                    valueAsNumber: true,
                  })}
                  step="0.01"
                  type="number"
                  aria-invalid={fieldState.invalid}
                  id="komposisi_tubuh.air_tubuh"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            control={control}
            name="komposisi_tubuh.massa_otot"
            render={({ fieldState }) => (
              <Field>
                <FieldLabel>Massa Otot (Kg)</FieldLabel>
                <Input
                  {...register("komposisi_tubuh.massa_otot", {
                    valueAsNumber: true,
                  })}
                  step="0.01"
                  type="number"
                  aria-invalid={fieldState.invalid}
                  id="komposisi_tubuh.massa_otot"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            control={control}
            name="komposisi_tubuh.massa_tulang"
            render={({ fieldState }) => (
              <Field>
                <FieldLabel>Massa Tulang (Kg)</FieldLabel>
                <Input
                  {...register("komposisi_tubuh.massa_tulang", {
                    valueAsNumber: true,
                  })}
                  step="0.01"
                  type="number"
                  aria-invalid={fieldState.invalid}
                  id="komposisi_tubuh.massa_tulang"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </div>
        <Separator />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Controller
            control={control}
            name="komposisi_tubuh.massa_lemak"
            render={({ fieldState }) => (
              <Field>
                <FieldLabel>Massa Lemak (Kg)</FieldLabel>
                <Input
                  {...register("komposisi_tubuh.massa_lemak", {
                    valueAsNumber: true,
                  })}
                  step="0.01"
                  type="number"
                  aria-invalid={fieldState.invalid}
                  id="komposisi_tubuh.massa_lemak"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            control={control}
            name="komposisi_tubuh.visceral_fat_rating"
            render={({ fieldState }) => (
              <Field>
                <FieldLabel>Peringkat Lemak Visceral (1-59)</FieldLabel>
                <Input
                  {...register("komposisi_tubuh.visceral_fat_rating", {
                    valueAsNumber: true,
                  })}
                  step="1"
                  type="number"
                  aria-invalid={fieldState.invalid}
                  id="komposisi_tubuh.visceral_fat_rating"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            control={control}
            name="komposisi_tubuh.fat_percentage_lower_limit"
            render={({ fieldState }) => (
              <Field>
                <FieldLabel>Batas Bawah Persentase Lemak Tubuh (%)</FieldLabel>
                <Input
                  {...register("komposisi_tubuh.fat_percentage_lower_limit", {
                    valueAsNumber: true,
                  })}
                  step="0.01"
                  type="number"
                  aria-invalid={fieldState.invalid}
                  id="komposisi_tubuh.fat_percentage_lower_limit"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            control={control}
            name="komposisi_tubuh.fat_percentage_upper_limit"
            render={({ fieldState }) => (
              <Field>
                <FieldLabel>Batas Atas Persentase Lemak Tubuh (%)</FieldLabel>
                <Input
                  {...register("komposisi_tubuh.fat_percentage_upper_limit", {
                    valueAsNumber: true,
                  })}
                  step="0.01"
                  type="number"
                  aria-invalid={fieldState.invalid}
                  id="komposisi_tubuh.fat_percentage_upper_limit"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            control={control}
            name="komposisi_tubuh.fat_mass_lower_limit"
            render={({ fieldState }) => (
              <Field>
                <FieldLabel>Batas Bawah Massa Lemak (Kg)</FieldLabel>
                <Input
                  {...register("komposisi_tubuh.fat_mass_lower_limit", {
                    valueAsNumber: true,
                  })}
                  step="0.01"
                  type="number"
                  aria-invalid={fieldState.invalid}
                  id="komposisi_tubuh.fat_mass_lower_limit"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            control={control}
            name="komposisi_tubuh.fat_mass_upper_limit"
            render={({ fieldState }) => (
              <Field>
                <FieldLabel>Batas Atas Massa Lemak (Kg)</FieldLabel>
                <Input
                  {...register("komposisi_tubuh.fat_mass_upper_limit", {
                    valueAsNumber: true,
                  })}
                  step="0.01"
                  type="number"
                  aria-invalid={fieldState.invalid}
                  id="komposisi_tubuh.fat_mass_upper_limit"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </div>
      </FieldGroup>
    </SectionCard>
  );
}
