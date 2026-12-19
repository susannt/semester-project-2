import logoText from "../../assets/Lotique_logo-text.png";

const baseUrl = import.meta.env.BASE_URL;

export function searchBar() {
  return `
        <div class="grid grid-cols-2 md:grid-cols-[1fr_2fr_1fr] items-center gap-4 px-6 py-4">
            <a href="${baseUrl}" aria-label="Lotique homepage" class="md:hidden">
                <img src="${logoText}" alt="Lotique logo" class="w-32 py-4 gap-4">
            </a>
            <form class="col-span-1 md:col-start-2 md:col-span-1 md:justify-self-center w-full max-w-full flex items-center gap-2 rounded-[15px] border border-charcoal/20 px-4 py-1.5">
                <i class="fa-solid fa-magnifying-glass text-charcoal/50"></i>
                <input type="search" id="search-input" name="search" placeholder="Search listings..." aria-label="Search listings" class="w-full flex-1 min-w-0 outline-none"> 
            </form>
            <select id="tag-filter">
                <option value="">All categories</option>
            </select>
        </div>
    `;
}
