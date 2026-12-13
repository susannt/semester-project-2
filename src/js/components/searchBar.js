export function searchBar() {
  return `
        <div class="flex items-center justify-between gap-4">
            <a href="/" aria-label="Lotique homepage" class="md:hidden">
                <img src="/src/assets/Lotique_logo-text.png" alt="Lotique logo" class="w-40">
            </a>
            <form class="flex flex-1 items-center gap-2 rounded-[15px] border border-charcoal/20 px-4 py-2">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input type="search" id="search-input" name="search" placeholder="Search listings..." aria-label="Search listings">
            </form>
        </div>
    `;
}
