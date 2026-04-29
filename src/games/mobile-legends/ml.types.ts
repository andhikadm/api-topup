export interface MLCheckRequest {
  userId: string;
  zoneId: string;
}

export interface MLUserResponse {
    userName: string;
    countryCode?: string;
    countryName?: string;
    userId: string;
    zoneId: string;
}