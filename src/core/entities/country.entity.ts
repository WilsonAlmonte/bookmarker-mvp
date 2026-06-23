export interface Country {
  name: string
  flagUrl: string
}

export interface CountryResponseDto {
  countries: {
    name_en: string
    flag_url_32: string
  }[]
}
