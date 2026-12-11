export function header(isLoggedIn = false) {
  let navigation;
  let mobileNavigation;

  if (isLoggedIn) {
    navigation = `
            <a href="/src/pages/create-listing.html">+ Create Listing</a>
            <span>Credits $</span>
            <a href="/src/pages/profile.html" aria-label="My profile">
                <i class="fa-regular fa-user"></i>
            </a>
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
        `;
  } else {
    mobileNavigation = `
                <a href="/src/pages/login.html">Log in</a>
                <a href="/src/pages/register.html">Register</a>
        `;
  }

  return `
        <!--Desktop header -->
        <div class="hidden md:flex items-center justify-between">
            <a href="/" aria-label="Lotique homepage">
                <img src="/src/assets/Lotique_logo_full.png" alt="Lotique logo">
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
            <div class="flex items-center justify-between">
                <a href="/" aria-label="Lotique homepage">
                    <img src="/src/assets/Lotique_logo_full.png" alt="Lotique logo">
                </a>
            </div>
        </div>
    `;
}
