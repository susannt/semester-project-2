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
  const response = await apiClient(LISTINGS_ENDPOINT, {
    method: "POST",
    body: JSON.stringify(listingData),
  });

  return response.data;
}

export async function updateListing(id, listingData) {
  const response = await apiClient(`${LISTINGS_ENDPOINT}/${id}`, {
    method: "PUT",
    body: JSON.stringify(listingData),
  });

  return response.data;
}

export async function deleteListing(id) {
  const response = await apiClient(`${LISTINGS_ENDPOINT}/${id}`, {
    method: "DELETE",
  });

  return response.data;
}

export async function getMyListings(name) {
  const response = await apiClient(`/auction/profiles/${name}/listings`);

  return response.data;
}

export async function placeBid(id, amount) {
  const response = await apiClient(`/auction/listings/${id}/bids`, {
    method: "POST",
    body: JSON.stringify({ amount }),
  });

  return response.data;
}
