export interface NationalizeCountry {
  country_id: string;
  probability: number;
}

export interface NationalizeResponse {
  count: number;
  name: string;
  country: NationalizeCountry[];
}
