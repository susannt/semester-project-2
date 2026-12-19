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

    const tagFilter = document.querySelector("#tag-filter");

    const tags = [
      ...new Set(listings.flatMap((listing) => listing.tags || [])),
    ];

    tags.forEach((tag) => {
      tagFilter.innerHTML += `<option value="${tag}">${tag}</option>`;
    });

    displayListings(listings);
  } catch (error) {
    listingsContainer.innerHTML =
      "<p>Unable to load listings. Please try again.</p>";
    console.error(error);
  }
}

renderListings();

const searchInput = document.querySelector("#search-input");

const tagFilter = document.querySelector("#tag-filter");

function filterListings() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedTag = tagFilter.value;

  const filteredListings = listings.filter((listing) => {
    const matchesSearch = listing.title.toLowerCase().includes(searchTerm);
    const matchesTag = !selectedTag || listing.tags?.includes(selectedTag);

    return matchesSearch && matchesTag;
  });

  displayListings(filteredListings);
}

searchInput.addEventListener("input", filterListings);
tagFilter.addEventListener("change", filterListings);
