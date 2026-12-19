const baseUrl = import.meta.env.BASE_URL;

export function listingCard(listing) {
  let imageHTML;

  if (listing.media.length > 0) {
    imageHTML = `
            <img src="${listing.media[0].url}" alt="${listing.media[0].alt}" class="w-full h-64 object-cover">
        `;
  } else {
    imageHTML = `
            <div class="w-full h-64 bg-olive/50 flex items-center justify-center">
                <i class="fa-regular fa-image text-3xl text-olive"></i>
            </div>
        `;
  }

  const endTime = new Date(listing.endsAt);
  const now = new Date();
  const timeLeft = endTime - now;
  const hoursLeft = Math.floor(timeLeft / (1000 * 60 * 60));
  const daysLeft = Math.floor(hoursLeft / 24);
  const bids = listing.bids || [];
  const lastBid = bids[bids.length - 1];

  let currentBid = 0;

  if (lastBid) {
    currentBid = lastBid.amount;
  }

  return `
        <article class="bg-ivory rounded-lg overflow-hidden shadow-sm hover:shadow-md pb-6">
            <a href="${baseUrl}src/pages/listing-details.html?id=${listing.id}">
                ${imageHTML}
                <h2 class="font-heading text-2xl text-charcoal px-4 pt-3">${listing.title}</h2>
                <p class="font-body text-lg text-charcoal px-4 pt-3">$${currentBid}</p>
                <div class="flex items-center justify-between font-body text-sm text-charcoal/60 pr-10 pt-2">
                    <p class="px-4">${listing._count.bids} bids</p>
                    <p class="px-4"><i class="fa-regular fa-clock"></i> ${daysLeft}d ${hoursLeft % 24}h</p>
                </div>
                <div class="flex justify-center mt-8">
                    <span class="bg-olive text-ivory rounded-lg px-8 py-1.5 shadow-sm hover:bg-olive/60">
                        View
                    </span>
                </div>
            </a>
        </article>
    `;
}
