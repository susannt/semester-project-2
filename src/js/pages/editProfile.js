import "../../style.css";
import { header } from "../components/header.js";
import { apiClient } from "../../api/apiClient.js";

const baseUrl = import.meta.env.BASE_URL;

header();

const accessToken = localStorage.getItem("accessToken");

if (!accessToken) {
  window.location.href = `${baseUrl}src/pages/login.html`;
}

const profile = JSON.parse(localStorage.getItem("profile"));

const response = await apiClient(`/auction/profiles/${profile.name}`);

const userProfile = response.data;

const editProfile = document.querySelector("main");

editProfile.innerHTML = `
  <section class="max-w-5xl mx-auto my-4 px-6">
    <div class="relative bg-taupe rounded-lg overflow-hidden shadow-sm">

      <img
        src="${userProfile.banner.url}"
        alt="${userProfile.banner.alt}"
        class="w-full h-48 object-cover"
      />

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

  <section class="max-w-5xl mx-auto my-4 px-6">
    <div class="bg-taupe rounded-lg shadow-sm px-8 py-8">

      <h2 class="font-heading text-charcoal text-3xl mb-8">
        Edit Profile
      </h2>

      <form id="edit-profile-form" class="max-w-xl mx-auto space-y-5">

        <div>
          <label for="avatar-url" class="font-body text-charcoal mb-2 block text-sm">
            Avatar URL:
          </label>
          <input
            type="url"
            id="avatar-url"
            value="${userProfile.avatar.url}"
            required
            class="border-charcoal/20 font-body w-full rounded-lg border bg-white px-4 py-3 text-sm"
          />
        </div>

        <div>
          <label for="banner-url" class="font-body text-charcoal mb-2 block text-sm">
            Banner URL:
          </label>
          <input
            type="url"
            id="banner-url"
            value="${userProfile.banner.url}"
            required
            class="border-charcoal/20 font-body w-full rounded-lg border bg-white px-4 py-3 text-sm"
          />
        </div>

        <div>
          <label for="bio" class="font-body text-charcoal mb-2 block text-sm">
            Bio:
          </label>
          <textarea
            id="bio"
            rows="4"
            class="border-charcoal/20 font-body w-full rounded-lg border bg-white px-4 py-3 text-sm"
          >${userProfile.bio || ""}</textarea>
        </div>

        <div class="flex justify-center gap-3 pt-3">
          <a
            href="${baseUrl}src/pages/profile.html"
            class="bg-ivory text-charcoal font-body hover:bg-ivory/60 px-6 py-2 rounded-lg shadow-sm w-[140px] text-center"
          >
            Cancel
          </a>

          <button
            type="submit"
            class="bg-olive text-ivory font-body hover:bg-olive/60 px-6 py-2 rounded-lg shadow-sm cursor-pointer"
          >
            Save Changes
          </button>
        </div>

      </form>
    </div>
  </section>
`;

const form = document.querySelector("#edit-profile-form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const avatarUrl = document.querySelector("#avatar-url").value;
  const bannerUrl = document.querySelector("#banner-url").value;
  const bio = document.querySelector("#bio").value;

  const profileData = {
    bio,
    avatar: {
      url: avatarUrl,
      alt: userProfile.avatar.alt,
    },
    banner: {
      url: bannerUrl,
      alt: userProfile.banner.alt,
    },
  };

  try {
    await apiClient(`/auction/profiles/${profile.name}`, {
      method: "PUT",
      body: JSON.stringify(profileData),
    });

    window.location.href = `${baseUrl}src/pages/profile.html`;
  } catch (error) {
    alert("Unable to update profile. Please try again.");
    console.error(error);
  }
});
