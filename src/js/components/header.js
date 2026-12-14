import { logoutUser } from "../../api/auth.js";

function handleLogout() {
  logoutUser();
  window.location.href = "/index.html";
}

export function header() {
  const accessToken = localStorage.getItem("accessToken");
  const isLoggedIn = accessToken !== null;
  let navigation;
  let mobileNavigation;

  if (isLoggedIn) {
    navigation = `
                <a href="/src/pages/create-listing.html">+ Create Listing</a>
                <span>Credits $</span>
                <a href="/src/pages/profile.html" aria-label="My profile">
                    <i class="fa-regular fa-user"></i>
                </a>
                <button type=button id=logout aria-label="Log out">
                    <i class="fa-solid fa-arrow-right-from-bracket">
                </i></button>
            `;
  } else {
    navigation = `
                <a href="/src/pages/login.html">Log in</a>
                <a href="/src/pages/register.html">Register</a>
            `;
  }

  if (isLoggedIn) {
    mobileNavigation = `
                <a href="/src/pages/create-listing.html" aria-label="Create listing">
                        <i class="fa-solid fa-plus"></i>
                </a>
                <span>Credits $</span>
                <a href="/src/pages/profile.html" aria-label="My profile">
                    <i class="fa-regular fa-user"></i>
                </a>
                <button type="button" id="logout-mobile" aria-label="Log out">
                    <i class="fa-solid fa-arrow-right-from-bracket"></i>
                </button>
            `;
  } else {
    mobileNavigation = `
                    <a href="/src/pages/login.html">Log in</a>
                    <a href="/src/pages/register.html">Register</a>
            `;
  }

  const headerHTML = `
        <!--Desktop header -->
        <div class="hidden md:flex items-center justify-between">
            <a href="/" aria-label="Lotique homepage">
                <img src="/src/assets/Lotique_logo_full.png" alt="Lotique logo" class="w-60">
            </a>

            <nav aria-label="Main navigation">
                ${navigation}
            </nav>
        </div>

        <!-- Mobile header -->
        <div class="md:hidden">
            <nav aria-label="Mobile navigation">
                ${mobileNavigation}
            </nav>
        </div>
    `;

  document.querySelector("#header").innerHTML = headerHTML;

  document.querySelector("#logout")?.addEventListener("click", handleLogout);
  document
    .querySelector("#logout-mobile")
    ?.addEventListener("click", handleLogout);
}
