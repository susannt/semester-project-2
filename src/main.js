import "./style.css";
import { header } from "./js/components/header.js";
import { searchBar } from "./js/components/searchBar.js";
import { getListings } from "./js/pages/listings.js";
import { listingCard } from "./js/components/listingCard.js";

header();

document.querySelector("#search-bar").innerHTML = searchBar();

function displayListings(listings) {
  const listingsContainer = document.querySelector("#listings");

  listingsContainer.innerHTML = "";

  if (listings.length === 0) {
    listingsContainer.innerHTML = "<p>No listings found.</p>";
    return;
  }

  listings.forEach((listing) => {
    listingsContainer.innerHTML += listingCard(listing);
  });
}

let listings = [];

async function renderListings() {
  const listingsContainer = document.querySelector("#listings");

  listingsContainer.className =
    "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-6 py-8";

  listingsContainer.innerHTML = "<p>Loading listings...</p>";

  try {
    listings = await getListings();

    displayListings(listings);
  } catch (error) {
    listingsContainer.innerHTML =
      "<p>Unable to load listings. Please try again.</p>";
    console.error(error);
  }
}

renderListings();

const searchInput = document.querySelector("#search-input");

searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value.toLowerCase();

  const filteredListings = listings.filter((listing) => {
    return listing.title.toLowerCase().includes(searchTerm);
  });

  displayListings(filteredListings);
});
