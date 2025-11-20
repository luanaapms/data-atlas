import axios from "axios";

export const getCountryFlag = async (countryName: string): Promise<string | null> => {
  try {
    const res = await axios.get(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}?fields=flags`
    );

    return res.data?.[0]?.flags?.png || null;
  } catch (err) {
    console.error("Erro ao buscar bandeira:", err);
    return null;
  }
};
