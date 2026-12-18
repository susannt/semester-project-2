import { apiClient } from "../../api/apiClient.js";

const LISTINGS_ENDPOINT = "/auction/listings";

export async function getListings() {
  const response = await apiClient(
    `${LISTINGS_ENDPOINT}?_active=true&_bids=true`,
  );

  return response.data;
}

export async function getListing(id) {
  const response = await apiClient(
    `${LISTINGS_ENDPOINT}/${id}?_seller=true&_bids=true`,
  );

  return response.data;
}

export async function createListing(listingData) {
  const response = await apiClient("/auction/listings", {
    method: "POST",
    body: JSON.stringify(listingData),
  });

  return response.data;
}
