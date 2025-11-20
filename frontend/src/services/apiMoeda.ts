export interface Currency {
  code: string;
  name: string;
  symbol: string;
}

export async function fetchCurrencyByCountry(countryName: string): Promise<string | null> {
  try {
    const res = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}`);
    if (!res.ok) throw new Error("Erro na resposta da API de moedas");
    const data = await res.json();

    if (data && data.length > 0 && data[0].currencies) {
      const firstCurrency = Object.values(data[0].currencies)[0] as { name: string };
      return firstCurrency.name;
    }
    return null;
  } catch (error) {
    console.error("Erro ao buscar moeda:", error);
    return null;
  }
}
