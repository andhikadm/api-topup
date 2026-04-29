import axios from "axios";
import { FFCheckRequest, FFUserResponse } from "./ff.types";

export const checkFFUser = async (data: FFCheckRequest): Promise<FFUserResponse> => {
  // Simulasi logic pengecekan API (Misal ke API pihak ketiga seperti SmileOne/Unipin dll)
  const response = await axios.get('https://gopay.co.id/games/v1/order/prepare/FREEFIRE?userId=' + data.userId + '&zoneId=',
  {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',
      'Content-Type': 'application/json',
      'Accept-Language': 'en-US,en;q=0.9',
      'Origin': 'https://gopay.co.id',
      'Referer': 'https://gopay.co.id/games/free-fire',
      'X-Timestamp': Date.now().toString(),
    }
  });

  if (response.data && response.data.message === 'Success') {
    return {
      userName: response.data.data,
      userId: data.userId
    };
  } else {
    return 'Users tidak ditemukan atau terjadi kesalahan saat memeriksa data pengguna Free Fire.' as any;
  }
};