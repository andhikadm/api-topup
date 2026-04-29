import axios from "axios";
import { HSRCheckRequest, HSRUserResponse } from "./hsr.types";

export const checkHSRUser = async (data: HSRCheckRequest): Promise<HSRUserResponse> => {
  // Simulasi logic pengecekan API (Misal ke API pihak ketiga seperti SmileOne/Unipin dll)
  const response = await axios.get('https://gold.razer.com/api/ext/unified/users/' + data.userId, {
    params: {
        'serverId': data.serverId, // prod_official_asia, prod_official_eur, prod_official_usa, prod_official_cht
        'merchantServiceId': '564'
    },
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',
        'Accept': 'application/json, text/plain, */*',
        'accept-language': 'en-US,en;q=0.9',
        'priority': 'u=1, i',
        'referer': 'https://gold.razer.com/id/id/gold/catalog/hsr'
    }
  });

  if (response.data.username) {
    return {
      userName: response.data.username,
      userId: data.userId,
      serverId: data.serverId
    };
    
  } else {
    return 'Users tidak ditemukan atau terjadi kesalahan saat memeriksa data pengguna Honkai: Star Rail.' as any;
  }
};