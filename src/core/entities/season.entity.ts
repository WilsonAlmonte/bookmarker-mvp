export interface Season {
  strSeason: string
  strBadge: string | null
}

export interface SeasonResponseDto {
  seasons: Season[] | null
}
