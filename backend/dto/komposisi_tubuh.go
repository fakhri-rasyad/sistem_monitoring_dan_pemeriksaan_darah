package dto

type KomposisiTubuh struct {
	DTOBase

	Berat  float64 `json:"berat_badan"`
	Tinggi float64 `json:"tinggi_badan"`

	MassaLemak  float64 `json:"massa_lemak"`
	MassaOtot   float64 `json:"massa_otot"`
	MassaTulang float64 `json:"massa_tulang"`

	VisceralFatRating int `json:"visceral_fat_rating"`

	FatPercentageLowerLimit float64 `json:"fat_percentage_lower_limit"`
	FatPercentageUpperLimit float64 `json:"fat_percentage_upper_limit"`

	FatMassLowerLimit float64 `json:"fat_mass_lower_limit"`
	FatMassUpperLimit float64 `json:"fat_mass_upper_limit"`

	AirTubuh        float64 `json:"air_tubuh"`
	IndeksMassaTubh float64 `json:"indeks_massa_tubuh"`
}

type KomposisiTubuhCreate struct {
	Berat  float64 `json:"berat_badan"`
	Tinggi float64 `json:"tinggi_badan"`

	MassaLemak  float64 `json:"massa_lemak"`
	MassaOtot   float64 `json:"massa_otot"`
	MassaTulang float64 `json:"massa_tulang"`

	VisceralFatRating int `json:"visceral_fat_rating"`

	FatPercentageLowerLimit float64 `json:"fat_percentage_lower_limit"`
	FatPercentageUpperLimit float64 `json:"fat_percentage_upper_limit"`

	FatMassLowerLimit float64 `json:"fat_mass_lower_limit"`
	FatMassUpperLimit float64 `json:"fat_mass_upper_limit"`

	AirTubuh        float64 `json:"air_tubuh"`
	IndeksMassaTubh float64 `json:"indeks_massa_tubuh"`
}
