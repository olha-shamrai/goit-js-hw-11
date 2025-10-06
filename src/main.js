import { getImagesByQuery } from "./js/pixabay-api.js";
import {
    createGallery,
    clearGallery,
    showLoader,
    hideLoader,
} from "./js/render-functions.js";

import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

const form = document.querySelector(".form");
const searchBtn = document.querySelector('button[type="submit"]');
const searchInput = document.querySelector('input[name="search-text"]');

async function onSubmit(event) {
    event.preventDefault();

    const userQuery = searchInput.value.trim();

    // 1️⃣ Перевірка на порожній запит
    if (!userQuery) {
        iziToast.error({
            message: "❌ Search field cannot be empty!",
            color: "red",
            position: "topRight",
            messageSize: "18",
            icon: false,
            progressBar: false,
        });
        return;
    }

    // 2️⃣ Очистити попередню галерею + показати loader
    clearGallery();
    showLoader();
    searchBtn.disabled = true;

    try {
        const queryData = await getImagesByQuery(userQuery);

        // 3️⃣ Якщо API не повернуло результатів
        if (!queryData.hits || queryData.hits.length === 0) {
            iziToast.error({
                message:
                    "❌ Sorry, there are no images matching your search query. Please try again!",
                color: "red",
                position: "topRight",
                messageSize: "18",
                icon: false,
                progressBar: false,
            });
            return;
        }

        // 4️⃣ Рендер галереї
        createGallery(queryData.hits);
    } catch (error) {
        console.error("Network or API error:", error);
        iziToast.error({
            message: "❌ Sorry, Network Error",
            color: "red",
            position: "topRight",
            messageSize: "18",
            icon: false,
            progressBar: false,
        });
    } finally {
        // 5️⃣ Очистити форму, сховати loader, увімкнути кнопку
        form.reset();
        hideLoader();
        searchBtn.disabled = false;
    }
}

form.addEventListener("submit", onSubmit);
