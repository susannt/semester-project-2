import "../../style.css";
import { header } from "../components/header.js";
import { createListing } from "./listings.js";

const baseUrl = import.meta.env.BASE_URL;

header();

const accessToken = localStorage.getItem("accessToken");

if (!accessToken) {
  window.location.href = `${baseUrl}src/pages/login.html`;
}

const form = document.querySelector("#create-listing-form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = document.querySelector("#title").value.trim();
  const description = document.querySelector("#description").value.trim();
  const tagsInput = document.querySelector("#tags").value;
  const imageInput = document.querySelector("#image").value;
  const images = imageInput.split("\n");
  const endsAt = document.querySelector("#endsAt").value;

  const listingData = {
    title,
    description,
    tags: tagsInput
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag !== ""),
    media: images.map((url) => ({ url, alt: title })),
    endsAt: new Date(`${endsAt}T23:59:59`).toISOString(),
  };

  try {
    const listing = await createListing(listingData);

    window.location.href = `${baseUrl}src/pages/listing-details.html?id=${listing.id}`;
  } catch (error) {
    alert("Unable to create listing. Please try again.");
    console.error(error);
  }
});
