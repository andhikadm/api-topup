import axios from "axios";
import { MCGGCheckRequest, MCGGUserResponse } from "./mcgg.types";

export const checkMCGGUser = async (data: MCGGCheckRequest): Promise<MCGGUserResponse> => {
  // Simulasi logic pengecekan API (Misal ke API pihak ketiga seperti SmileOne/Unipin dll)
  const response = await axios.get('https://gopay.co.id/games/v1/order/prepare/MAGIC_CHESS_GO_GO?userId=' + data.userId + '&zoneId=' + data.zoneId,
  {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',
      'Content-Type': 'application/json',
      'Accept-Language': 'en-US,en;q=0.9',
      'Origin': 'https://gopay.co.id',
      'Referer': 'https://gopay.co.id/games/magic-chess-go-go',
      'X-Timestamp': Date.now().toString(),
    }
  });

  if (response.data && response.data.message === 'Success') {
    return {
      userName: response.data.data,
      userId: data.userId,
      zoneId: data.zoneId
    };
  } else {
    return 'Users tidak ditemukan atau terjadi kesalahan saat memeriksa data pengguna Magic Chess Go Go.' as any;
  }
};