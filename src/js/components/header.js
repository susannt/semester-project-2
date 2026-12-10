export function header() {
  return `
    <a href="/" aria-label="Lotique homepage">
        <img src="./src/assets/Lotique_logo_full.png" alt="Lotique logo">
    </a>
    
    <nav aria-label="Main navigation">
        <a href="/src/pages/create-listing.html">+ Create Listing</a>
        <button>Credits $</button>
        <a href="/src/pages/profile.html"><i class="fa-regular fa-user"></i></a>
    </nav>
    `;
}
