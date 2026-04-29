import axios from "axios";
import { GenshinCheckRequest, GenshinUserResponse } from "./genshin.types";

export const checkGenshinUser = async (data: GenshinCheckRequest): Promise<GenshinUserResponse> => {
  // Simulasi logic pengecekan API (Misal ke API pihak ketiga seperti SmileOne/Unipin dll)
  const response = await axios.get('https://gold.razer.com/api/ext/genshinimpact/users/' + data.userId,
  {
    params: {
    'serverId':  data.serverId // os_asia, os_euro , os_usa, os_cht
  },
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',
        'Accept': 'application/json, text/plain, */*',
        'accept-language': 'en-US,en;q=0.9',
        'priority': 'u=1, i',
        'referer': 'https://gold.razer.com/id/id/gold/catalog/genshin-impact'
    }
  });

  if (response.data.username) {
    return {
      userName: response.data.username,
      userId: data.userId,
      serverId: data.serverId
    };
    
  } else {
    return 'Users tidak ditemukan atau terjadi kesalahan saat memeriksa data pengguna Genshin Impact.' as any;
  }
};