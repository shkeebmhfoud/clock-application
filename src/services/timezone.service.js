import axios from "axios";

export const getTimezone = async () => {
  const locationResponse = (
    await axios.get("https://time.now/developer/api/ip")
  ).data;

  const region = locationResponse.abbreviation;
  const timezone = locationResponse.timezone;
  const dayOfYear = locationResponse.day_of_year;
  const dayOfWeek = locationResponse.day_of_week;
  const weekNumber = locationResponse.week_number;

  return { region, timezone, dayOfYear, dayOfWeek, weekNumber };
};
