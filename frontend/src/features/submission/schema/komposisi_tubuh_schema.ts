import z from "zod";

export const KomposisiTubuhSchema = z.object({
  berat_badan: z.number({
    error: "Berat badan wajib diisi",
  })
    .nonnegative("Berat badan tidak bisa minus"),

  tinggi_badan: z.number({
    error: "Tinggi badan wajib diisi",
  })
    .nonnegative("Tinggi badan tidak bisa minus"),

  indeks_massa_tubuh: z.number({
    error: "Indeks massa tubuh wajib diisi",
  })
    .nonnegative(),

  air_tubuh: z.number({
    error: "Jumlah air tubuh wajib diisi",
  })
    .nonnegative("Nilai tidak bisa negatif"),

  massa_lemak: z.number({
    error: "Jumlah massa lemak wajib diisi",
  })
    .nonnegative("Nilai tidak bisa negatif"),

  massa_otot: z.number({
    error: "Jumlah massa otot wajib diisi",
  })
    .nonnegative("Nilai tidak bisa negatif"),

  massa_tulang: z.number({
    error: "Jumlah massa tulang wajib diisi",
  })
    .nonnegative("Nilai tidak bisa negatif"),

  visceral_fat_rating: z.number({
    error: "Peringkat lemak visceral wajib diisi",
  })
    .nonnegative("Nilai tidak bisa negatif"),

  fat_percentage_lower_limit: z.number({
    error: "Batas bawah rasio lemak wajib diisi",
  })
    .nonnegative("Nilai tidak bisa negatif").max(100, "Nilai tidak bisa diatas 100%"),

  fat_percentage_upper_limit: z.number({
    error: "Batas atas rasio lemak wajib diisi",
  })
    .nonnegative("Nilai tidak bisa negatif").max(100, "Nilai tidak bisa diatas 100%"),

  fat_mass_lower_limit: z.number({
    error: "Batas bawah massa lemak wajib diisi",
  })
    .nonnegative("Nilai tidak bisa negatif"),

  fat_mass_upper_limit: z.number({
    error: "Batas atas massa lemak wajib diisi",
  })
    .nonnegative("Nilai tidak bisa negatif"),
}).superRefine((arg, ctx) => {
  const batasBawahPersen = arg.fat_percentage_lower_limit
  const batasAtasPersen = arg.fat_percentage_upper_limit

  if (batasBawahPersen > batasAtasPersen) {
    ctx.addIssue({
      "code": "custom",
      "message": "Batas bawah persen tidak bisa diatas batas atas",
      "path": ["fat_percentage_lower_limit"]
    })
  }

  const batasBawahMass = arg.fat_mass_lower_limit
  const batasAtasMass = arg.fat_mass_upper_limit

  if (batasBawahMass > batasAtasMass) {
    ctx.addIssue({
      "code": "custom",
      "message": "Batas bawah massa tidak bisa diatas batas atas",
      "path": ["fat_mass_lower_limit"]
    })
  }
});
