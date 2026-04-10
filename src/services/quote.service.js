import axios from "axios";

export const getQuote = async () => {
  const quoteResponse = await (
    await axios.get(
      "https://motivational-spark-api.vercel.app/api/quotes/random",
    )
  ).data;

  const text = quoteResponse.quote;

  const author = quoteResponse.author || "Unknown";

  return { text, author };
};
