import "../../style.css";
import { header } from "../components/header.js";
import { searchBar } from "../components/searchBar.js";
import { apiClient } from "../../api/apiClient.js";
import { getMyListings } from "./listings.js";
import { listingCard } from "../components/listingCard.js";

const baseUrl = import.meta.env.BASE_URL;

header();

document.querySelector("#search-bar").innerHTML = searchBar();

const profile = JSON.parse(localStorage.getItem("profile"));

const accessToken = localStorage.getItem("accessToken");

if (!accessToken) {
  window.location.href = `${baseUrl}src/pages/login.html`;
}

const response = await apiClient(`/auction/profiles/${profile.name}`);
const userProfile = response.data;
const listings = await getMyListings(profile.name);

console.log("My listings:", listings);

const profileSection = document.querySelector("#profile");

profileSection.innerHTML = `
  <section class="max-w-5xl mx-auto my-4 px-6">

    <div class="relative bg-taupe rounded-lg overflow-hidden shadow-sm">

      <img
        src="${userProfile.banner.url}"
        alt="${userProfile.banner.alt}"
        class="w-full h-48 object-cover"
      />

      <a
        href="${baseUrl}src/pages/edit-profile.html"
        class="absolute top-4 right-4 bg-ivory text-charcoal font-body text-sm px-4 py-2 rounded-lg shadow-md hover:bg-ivory/60"
      >
        Edit Profile
      </a>

      <div class="flex items-start gap-6 px-8 pb-8">

        <img
          src="${userProfile.avatar.url}"
          alt="${userProfile.avatar.alt}"
          class="w-28 h-28 rounded-full object-cover -mt-12 relative"
        />

        <div class="pt-3">
          <h1 class="font-heading text-charcoal text-2xl">
            ${userProfile.name}
          </h1>

          <p class="font-body text-charcoal/60 text-sm mt-2">
            ${userProfile.email}
          </p>

          <p class="font-body text-charcoal/60 text-sm mt-2">
            ${userProfile.bio || ""}
          </p>
        </div>
 
      </div>
    </div>

    </section>

    <section class="max-w-5xl mx-auto px-6">

        <nav class="bg-taupe mt-2 rounded-lg flex gap-8 px-6 py-4 font-heading text-charcoal">
            <button class="cursor-pointer hover:text-charcoal/50">My Listings</button>
            <button class="pb-1 text-charcoal/25">My Bids</button>
            <button class="pb-1 text-charcoal/25">Wins</button>
            <button class="pb-1 text-charcoal/25">Favourites</button>
        </nav>

        <div id="profile-listings" class="grid grid-cols-2 md:grid-cols-3 gap-6 mt-8"></div>

    </section>
`;

const profileListings = document.querySelector("#profile-listings");

profileListings.innerHTML = listings.map(listingCard).join("");
