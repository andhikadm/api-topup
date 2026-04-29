import axios from "axios";
import { MLCheckRequest, MLUserResponse } from "./ml.types";

import { getCountryName } from "../../utils/helpers";

export const checkMLUser = async (data: MLCheckRequest): Promise<MLUserResponse> => {
  // Simulasi logic pengecekan API (Misal ke API pihak ketiga seperti SmileOne/Unipin dll)
  const response = await axios.post('https://gopay.co.id/games/v1/order/user-account',
  {
    'code': 'MOBILE_LEGENDS',
    'data': {
      'userId': data.userId,
      'zoneId': data.zoneId
    }
  },
  {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',
      'Content-Type': 'application/json',
      'Accept-Language': 'en-US,en;q=0.9',
      'Origin': 'https://gopay.co.id',
      'Referer': 'https://gopay.co.id/games/mobile-legends-bang-bang',
      'X-Timestamp': Date.now().toString(),
    }
  });

  if (response.data && response.data.message === 'Success') {
    const userData = response.data.data;
    return {
      userName: userData.username,
      countryCode: userData.countryOrigin,
      countryName: getCountryName(userData.countryOrigin) || undefined,
      userId: data.userId,
      zoneId: data.zoneId
    };
  } else {
    return 'Users tidak ditemukan atau terjadi kesalahan saat memeriksa data pengguna Mobile Legends.' as any;
  }
};