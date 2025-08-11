document.addEventListener("DOMContentLoaded", () => {
  function renderBusinesses(searchTerm = "", city = "", category = "") {
    const businessList = document.getElementById("businessList");
    businessList.innerHTML = "";

    const filteredBusinesses = businesses.filter(
      (business) =>
        business.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (city === "" || business.city === city) &&
        (category === "" || business.category === category)
    );

    if (filteredBusinesses.length === 0) {
      businessList.innerHTML =
        '<p class="text-center text-gray-500 no-results">Tidak ada bisnis ditemukan.</p>';
      return;
    }

    filteredBusinesses.forEach((business) => {
      const card = document.createElement("div");
      card.className = "business-card";
      // Buat div buat peta OSM
      const mapDiv = document.createElement("div");
      mapDiv.className = "business-map";
      mapDiv.style.width = "100%";
      mapDiv.style.height = "150px";
      // Cek apakah Leaflet tersedia
      if (typeof L !== "undefined") {
        const map = L.map(mapDiv).setView([business.lat, business.lng], 13);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map);
        L.marker([business.lat, business.lng]).addTo(map);
      } else {
        mapDiv.innerHTML = `<p class="text-center text-red-500">Peta gagal dimuat</p>`;
      }

      card.innerHTML = `
                <h2 class="business-name">${business.name}</h2>
                <p class="business-info">${business.category} - ${business.city}</p>
                <p class="business-desc">${business.description}</p>
            `;
      card.appendChild(mapDiv);
      // Event click buat buka OSM
      card.addEventListener("click", () => {
        const osmUrl = `https://www.openstreetmap.org/?mlat=${business.lat}&mlon=${business.lng}#map=15/${business.lat}/${business.lng}`;
        window.open(osmUrl, "_blank");
      });
      businessList.appendChild(card);
    });
  }

  // Render awal
  renderBusinesses();

  // Event untuk input pencarian
  document.getElementById("searchInput").addEventListener("input", (e) => {
    const city = document.getElementById("cityFilter").value;
    const category = document.getElementById("categoryFilter").value;
    renderBusinesses(e.target.value, city, category);
  });

  // Event untuk filter kota
  document.getElementById("cityFilter").addEventListener("change", (e) => {
    const searchTerm = document.getElementById("searchInput").value;
    const category = document.getElementById("categoryFilter").value;
    renderBusinesses(searchTerm, e.target.value, category);
  });

  // Event untuk filter kategori
  document.getElementById("categoryFilter").addEventListener("change", (e) => {
    const searchTerm = document.getElementById("searchInput").value;
    const city = document.getElementById("cityFilter").value;
    renderBusinesses(searchTerm, city, e.target.value);
  });
});
