import "../../style.css";
import { header } from "../components/header.js";
import { searchBar } from "../components/searchBar.js";
import { getListing, deleteListing } from "./listings.js";

header();

const profile = JSON.parse(localStorage.getItem("profile"));

document.querySelector("#search-bar").innerHTML = searchBar();

const queryString = document.location.search;
const params = new URLSearchParams(queryString);
const id = params.get("id");
const listingDetails = document.getElementById("listing-details");

listingDetails.innerHTML = "<p>Loading listing...</p>";

getListing(id).then((listing) => {
  const lastBid = listing.bids[listing.bids.length - 1];
  const currentBid = lastBid ? lastBid.amount : 0;
  const isOwner = profile && profile.name === listing.seller.name;

  listingDetails.innerHTML = `
    <!-- Main layout -->    

        <div class="grid grid-cols-1 md:grid-cols-2 gap-10 px-6 py-10">

        <!-- Listing images -->
            <div>
                <img src="${listing.media[0].url}" alt="${listing.media[0].alt}" id="main-image" class="w-full h-96 object-cover rounded-lg">

                <div class="grid grid-cols-3 gap-2 mt-3">
                    ${listing.media
                      .map(
                        (image) => `
                        <img
                            src="${image.url}"
                            alt="${image.alt}"
                            class="w-full h-24 object-cover rounded-lg cursor-pointer"
                            onclick="document.getElementById('main-image').src = '${image.url}'"
                        >
                    `,
                      )
                      .join("")}
                </div>
            </div>

        <!-- Listing information -->

            <div>
                <h1 class="font-heading text-4xl text-charcoal mb-4">${listing.title}</h1>
                <p class="font-body text-sm text-charcoal/60 mb-4">Seller: ${listing.seller.name}</p>
                <p class="font-body text-xl text-charcoal mb-6">Current bid $${currentBid}</p>
                <div class="flex items-center gap-12 mb-6 text-sm text-charcoal/80">
                    <p>${listing._count.bids} bids</p>
                    <p><i class="fa-regular fa-clock"></i> ${new Date(listing.endsAt).toLocaleDateString("en-GB")}</p>
                </div>
                <p class="font-body text-sm text-charcoal/60 mt-6">Category: ${listing.tags.join(", ")}</p>
                <p class="font-body text-base text-charcoal/80 leading-relaxed mt-8">${listing.description}</p>
                ${
                  isOwner
                    ? `
                    <div class="flex gap-3 mt-6">
                        <a
                        href="/src/pages/edit-listing.html?id=${id}"
                        class="bg-olive text-ivory font-body rounded-lg px-8 py-2 hover:bg-olive/80 shadow-md"
                        >
                        Edit
                        </a>

                        <button
                        id="delete-listing"
                        class="bg-taupe text-charcoal font-body rounded-lg px-8 py-2 hover:bg-charcoal/80 shadow-md cursor-pointer"
                        >
                        Delete
                        </button>
                    </div>
                    `
                    : `
                    <button class="bg-olive text-ivory font-body rounded-lg px-10 py-2 mt-6 hover:bg-olive/80 shadow-md cursor-pointer">
                        Place bid
                    </button>
                    `
                }
            </div>

        <!-- Bid history -->
        
            <div>
                <div class="mt-12">
                    <h2 class="font-heading text-2xl text-charcoal mb-4">
                        Bid history
                    </h2>

                    ${[...listing.bids]
                      .reverse()
                      .map(
                        (bid) => `
                        <div class="flex justify-between border-b border-olive/30 py-3">
                        <p>${bid.bidder.name}</p>
                        <p>$${bid.amount}</p>
                    </div>
                `,
                      )
                      .join("")}
            </div>
        </div>
    `;

  if (isOwner) {
    const deleteButton = document.querySelector("#delete-listing");

    deleteButton.addEventListener("click", async () => {
      const confirmDelete = confirm(
        "Are you sure you want to delete this listing?",
      );

      if (confirmDelete) {
        try {
          await deleteListing(id);
          window.location.href = "/index.html";
        } catch (error) {
          alert("Unable to delete listing. Please try again.");
          console.error(error);
        }
      }
    });
  }
});
