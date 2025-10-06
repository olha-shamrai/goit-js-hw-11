import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";

const gallery = document.querySelector(".gallery");
const loader = document.querySelector(".loader");

// 🔹 створюємо lightbox лише один раз
const lightbox = new SimpleLightbox(".gallery a", {
  captionsData: "alt",
  captionDelay: 250,
  captionPosition: "bottom",
});

export function createGallery(images) {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => `
      <li class="list-item">
        <a href="${largeImageURL}" class="item-img-link">
          <img class="gallery-img" src="${webformatURL}" alt="${tags}" />
        </a>
        <div class="img-info-wrap">
          <div class="img-info">
            <p class="img-info-title">Likes</p>
            <p class="img-info-content">${likes}</p>
          </div>
          <div class="img-info">
            <p class="img-info-title">Views</p>
            <p class="img-info-content">${views}</p>
          </div>
          <div class="img-info">
            <p class="img-info-title">Comments</p>
            <p class="img-info-content">${comments}</p>
          </div>
          <div class="img-info">
            <p class="img-info-title">Downloads</p>
            <p class="img-info-content">${downloads}</p>
          </div>
        </div>
      </li>`
    )
    .join("");

  gallery.insertAdjacentHTML("beforeend", markup);

  // 🔹 оновлюємо вже існуючий lightbox
  lightbox.refresh();
}

export function clearGallery() {
  gallery.innerHTML = "";
}

export function showLoader() {
  loader.classList.add("visible"); // краще через клас, ніж inline-style
}

export function hideLoader() {
  loader.classList.remove("visible");
}
