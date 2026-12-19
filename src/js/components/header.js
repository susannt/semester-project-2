import logoFavicon from "../../assets/Lotique_logo_favicon.png";
import logoFull from "../../assets/Lotique_logo_full.png";
import { logoutUser } from "../../api/auth.js";
import { apiClient } from "../../api/apiClient.js";

const baseUrl = import.meta.env.BASE_URL;

function handleLogout() {
  logoutUser();
  window.location.href = `${baseUrl}index.html`;
}

export function header() {
  const accessToken = localStorage.getItem("accessToken");
  const isLoggedIn = accessToken !== null;
  const profile = JSON.parse(localStorage.getItem("profile"));
  let navigation;
  let mobileNavigation;

  if (isLoggedIn) {
    navigation = `
                <a href="${baseUrl}src/pages/create-listing.html" class="inline-flex px-5 py-2.5 bg-olive items-center text-lg rounded-xl font-body text-ivory hover:bg-olive/60 shadow-md">
                    + Create Listing
                </a>
                <span id="credits-desktop" class="text-lg font-body text-charcoal/90">
                    Credits $...
                </span>
                <div class="flex items-center gap-5 text-xl">
                    <a href="${baseUrl}src/pages/profile.html" aria-label="My profile" class="text-xl font-body text-charcoal/90 hover:text-olive">
                        <i class="fa-regular fa-user"></i>
                    </a>
                    <button type=button id=logout aria-label="Log out" class="text-xl font-body text-charcoal/90 hover:text-olive cursor-pointer">
                        <i class="fa-solid fa-arrow-right-from-bracket"></i>
                    </button>
                </div>
            `;
  } else {
    navigation = `
                <a href="${baseUrl}src/pages/login.html" class="text-lg font-body text-charcoal hover:text-olive">Log in</a>
                <a href="${baseUrl}src/pages/register.html" class="text-lg font-body text-charcoal hover:text-charcoal/60">Register</a>
            `;
  }

  if (isLoggedIn) {
    mobileNavigation = `
                <a href="${baseUrl}" aria-label="Lotique homepage">
                    <img src="${logoFavicon}" alt="Lotique logo small">
                </a>
                <a href="${baseUrl}src/pages/create-listing.html" aria-label="Create listing" class="text-lg font-body text-charcoal hover:text-olive cursor-pointer">
                        <i class="fa-solid fa-plus"></i>
                </a>
                <span id="credits-mobile" class="text-sm font-body text-charcoal/90">
                    Credits $...
                </span>
                <div class="flex items-center gap-5">
                    <a href="${baseUrl}src/pages/profile.html" aria-label="My profile" class="text-lg font-body text-charcoal/90 hover:text-olive">
                        <i class="fa-regular fa-user"></i>
                    </a>
                    <button type="button" id="logout-mobile" aria-label="Log out" class="text-lg font-body text-charcoal/90 hover:text-olive cursor-pointer">
                        <i class="fa-solid fa-arrow-right-from-bracket"></i>
                    </button>
                </div>
            `;
  } else {
    mobileNavigation = `
                    <a href="${baseUrl}src/pages/login.html"  class="hover:text-olive cursor-pointer">Log in</a>
                    <a href="${baseUrl}src/pages/register.html" >Register</a>
            `;
  }

  const headerHTML = `
        <!--Desktop header -->
        <div class="hidden md:flex items-center justify-between bg-taupe px-8 py-4">
            <a href="${baseUrl}" aria-label="Lotique homepage">
                <img src="${logoFull}" alt="Lotique logo" class="w-46">
            </a>
            
            <nav aria-label="Main navigation" class="flex items-center gap-12 pr-8">
                ${navigation}
            </nav>
        </div>

        <!-- Mobile header -->
        <div class="md:hidden bg-taupe px-6 py-3">
            <nav aria-label="Mobile navigation" class="flex items-center justify-between gap-5 text-charcoal w-full">
                ${mobileNavigation}
            </nav>
        </div>
    `;

  document.querySelector("#header").innerHTML = headerHTML;

  document.querySelector("#logout")?.addEventListener("click", handleLogout);
  document
    .querySelector("#logout-mobile")
    ?.addEventListener("click", handleLogout);

  if (isLoggedIn && profile) {
    apiClient(`/auction/profiles/${profile.name}`)
      .then((response) => {
        const credits = response.data.credits;

        document.querySelector("#credits-desktop").textContent =
          `Credits $${credits}`;

        document.querySelector("#credits-mobile").textContent =
          `Credits $${credits}`;
      })
      .catch((error) => {
        console.error("Unable to show credit balance:", error);
      });
  }
}
