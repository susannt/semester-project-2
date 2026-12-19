import "../../style.css";
import { header } from "../components/header.js";
import { getListing, deleteListing, placeBid } from "./listings.js";

const baseUrl = import.meta.env.BASE_URL;

header();

const profile = JSON.parse(localStorage.getItem("profile"));

const queryString = document.location.search;
const params = new URLSearchParams(queryString);
const id = params.get("id");
const listingDetails = document.getElementById("listing-details");

listingDetails.innerHTML = "<p>Loading listing...</p>";

getListing(id).then((listing) => {
  const lastBid = listing.bids[listing.bids.length - 1];
  const currentBid = lastBid ? lastBid.amount : 0;
  const isOwner = profile && profile.name === listing.seller.name;
  const isLoggedIn = Boolean(localStorage.getItem("accessToken"));
  const media = listing.media || [];

  listingDetails.innerHTML = `
    <!-- Main layout -->    

        <div class="grid grid-cols-1 md:grid-cols-2 gap-10 px-6 py-10">

        <!-- Listing images -->
            <div>
                ${
                  media.length > 0
                    ? `<img src="${media[0].url}" alt="${media[0].alt}" id="main-image" class="w-full h-96 object-cover rounded-lg">`
                    : `<div class="w-full h-96 bg-olive/50 flex items-center justify-center rounded-lg">
                            <i class="fa-regular fa-image text-5xl text-olive"></i>
                        </div>`
                }

                <div class="grid grid-cols-3 gap-2 mt-3">
                    ${media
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
                                href="${baseUrl}src/pages/edit-listing.html?id=${id}"
                                class="bg-olive text-ivory font-body rounded-lg px-8 py-2 hover:bg-olive/80 shadow-md"
                            >
                                Edit
                            </a>

                            <button
                                id="delete-listing"
                                class="bg-taupe text-charcoal font-body rounded-lg px-8 py-2 hover:bg-taupe/60 shadow-md cursor-pointer"
                            >
                                Delete
                            </button>
                        </div>
                    `
                    : isLoggedIn
                      ? `
                        <form id="bid-form" class="mt-6 flex flex-col gap-3">
                            <label for="bid-amount" class="font-body text-sm text-charcoal">
                                Your bid ($)
                            </label>

                            <input
                                type="number"
                                id="bid-amount"
                                name="amount"
                                min="${currentBid + 1}"
                                step="1"
                                placeholder="Enter your bid"
                                required
                                class="border border-olive/50 rounded-lg px-4 py-2 font-body"
                            />

                            <button
                                type="submit"
                                class="bg-olive text-ivory font-body rounded-lg px-10 py-2 hover:bg-olive/60 shadow-md cursor-pointer"
                            >
                                Place bid
                            </button>

                            <p id="bid-message" class="font-body text-sm"></p>
                        </form>
                    `
                      : `
                        <p class="font-body text-sm text-charcoal/60 mt-6">
                            Please log in to place a bid.
                            <a href="${baseUrl}src/pages/login.html" class="underline">Log in</a>
                        </p>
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

  const bidForm = document.querySelector("#bid-form");

  if (bidForm) {
    bidForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const amount = Number(document.querySelector("#bid-amount").value);

      if (amount <= currentBid) {
        alert("Your bid must be higher than the current bid.");
        return;
      }

      try {
        await placeBid(id, amount);
        alert("Your bid was placed successfully!");
        window.location.reload();
      } catch (error) {
        alert("Unable to place bid. Please try again.");
        console.error(error);
      }
    });
  }

  if (isOwner) {
    const deleteButton = document.querySelector("#delete-listing");

    deleteButton.addEventListener("click", async () => {
      const confirmDelete = confirm(
        "Are you sure you want to delete this listing?",
      );

      if (confirmDelete) {
        try {
          await deleteListing(id);
          window.location.href = `${baseUrl}index.html`;
        } catch (error) {
          alert("Unable to delete listing. Please try again.");
          console.error(error);
        }
      }
    });
  }
});
