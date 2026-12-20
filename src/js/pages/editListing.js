import "../../style.css";
import { header } from "../components/header.js";
import { getListing, updateListing } from "./listings.js";

const baseUrl = import.meta.env.BASE_URL;

header();

const accessToken = localStorage.getItem("accessToken");

const profile = JSON.parse(localStorage.getItem("profile"));

if (!accessToken) {
  window.location.href = `${baseUrl}src/pages/login.html`;
}

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const listing = await getListing(id);

if (listing.seller.name !== profile.name) {
  alert("You are not authorized to edit this listing.");
  window.location.href = `${baseUrl}index.html`;
}

const editListing = document.querySelector("#edit-listing");

editListing.innerHTML = `
  <section
    class="bg-taupe mx-auto my-12 max-w-3xl rounded-lg px-6 py-12 shadow-sm"
  >
    <h1 class="font-heading text-charcoal mb-8 text-center text-3xl">
      Edit Listing
    </h1>

    <form id="edit-listing-form" class="space-y-5">
      <div>
        <label for="title" class="font-body text-charcoal mb-2 block text-sm">
          Title:
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value="${listing.title}"
          required
          class="border-charcoal/20 font-body focus:ring-olive w-full rounded-lg border bg-white px-4 py-3 text-sm focus:ring-1 focus:outline-none"
        />
      </div>

      <div>
        <label for="description" class="font-body text-charcoal mb-2 block text-sm">
          Description:
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows="5"
          class="border-charcoal/20 font-body focus:ring-olive w-full rounded-lg border bg-white px-4 py-3 text-sm focus:ring-1 focus:outline-none"
        >${listing.description}</textarea>
      </div>

      <div>
        <label for="tags" class="font-body text-charcoal mb-2 block text-sm">
          Tags (comma-separated):
        </label>
        <input
          type="text"
          id="tags"
          name="tags"
          value="${listing.tags.join(", ")}"
          placeholder="e.g. Furniture, Vintage"
          class="border-charcoal/20 font-body focus:ring-olive w-full rounded-lg border bg-white px-4 py-3 text-sm focus:ring-1 focus:outline-none"
        />
      </div>

      <div>
        <label for="image" class="font-body text-charcoal mb-2 block text-sm">
          Image URLs (one per line):
        </label>
        <textarea
          id="image"
          name="image"
          rows="3"
          class="border-charcoal/20 font-body focus:ring-olive w-full rounded-lg border bg-white px-4 py-3 text-sm focus:ring-1 focus:outline-none"
        >${listing.media.map((image) => image.url).join("\n")}</textarea>
      </div>

      <div>
        <label for="endsAt" class="font-body text-charcoal mb-2 block text-sm">
          End date:
        </label>
        <input
          type="date"
          id="endsAt"
          name="endsAt"
          value="${listing.endsAt.slice(0, 10)}"
          required
          class="border-charcoal/20 font-body focus:ring-olive w-full rounded-lg border bg-white px-4 py-3 text-sm focus:ring-1 focus:outline-none"
        />
      </div>

      <div class="flex justify-center gap-3 pt-3">
        <a
            href="${baseUrl}index.html"
            class="bg-ivory text-charcoal font-body hover:bg-olive/60 px-6 py-2 rounded-lg shadow-sm"
        >
            Cancel
        </a>

        <button
            type="submit"
            class="bg-olive text-ivory font-body hover:bg-ivory/60 px-6 py-2 rounded-lg shadow-sm cursor-pointer"
        >
            Save Changes
        </button>
        </div>
    </form>
  </section>
`;

const form = document.querySelector("#edit-listing-form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = document.querySelector("#title").value;
  const description = document.querySelector("#description").value;
  const tagsInput = document.querySelector("#tags").value;
  const imageInput = document.querySelector("#image").value;
  const endsAt = document.querySelector("#endsAt").value;

  const listingData = {
    title,
    description,
    tags: tagsInput
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag !== ""),
    media: imageInput.split("\n").map((url) => ({
      url,
      alt: title,
    })),
    endsAt: new Date(`${endsAt}T23:59:59`).toISOString(),
  };

  try {
    await updateListing(id, listingData);

    window.location.href = `${baseUrl}src/pages/listing-details.html?id=${id}`;
  } catch (error) {
    alert("Unable to update listing. Please try again.");

    console.error(error);
  }
});
