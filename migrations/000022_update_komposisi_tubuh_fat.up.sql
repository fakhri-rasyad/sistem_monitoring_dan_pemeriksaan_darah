ALTER TABLE "komposisi_tubuhs"
ADD COLUMN visceral_fat_rating INT DEFAULT 0,
ADD COLUMN fat_percentage_lower_limit DECIMAL DEFAULT 0,
ADD COLUMN fat_percentage_upper_limit DECIMAL DEFAULT 0,
ADD COLUMN fat_mass_lower_limit DECIMAL DEFAULT 0,
ADD COLUMN fat_mass_upper_limit DECIMAL DEFAULT 0;
