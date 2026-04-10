import axios from "axios";

const getLocation = async (params) => {
  const locationResponse = (
    await axios.get("https://nominatim.openstreetmap.org/reverse", { params })
  ).data;

  const finalData = {
    city: locationResponse.address.city,
    country: locationResponse.address.country,
    countryCode: locationResponse.address.country_code,
    displayName: locationResponse.display_name,
  };

  return finalData;
};

export { getLocation };
