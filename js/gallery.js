window.UniverseGallery = (() => {
  const gallery = document.querySelector("#gallery");
  const videoStrip = document.querySelector("#video-strip");
  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");
  const lightboxDate = lightbox.querySelector(".lightbox-date");
  const videoModal = document.querySelector(".video-modal");
  const video = videoModal.querySelector("video");

  // Add only image filenames here. Files must be inside assets/images/.
  const extraPhotoFiles = [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
  ];
  const extraPhotoLabels = [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
  ];

  const photos = [
    { file: "1798649687561.jpg", caption: "Foto awal mula", date: "Our beginning" },
    { file: "1798649687167.jpg", caption: "Kenangan bersama", date: "Moments together" },
    { file: "1798649686726.JPG", caption: "Sesuatu yang tak terduga", date: "An unexpected memory" },
    { file: "1798649686781.JPG", caption: "Tawa manisnya", date: "Sweet laughter" },
    { file: "1798649686669.JPG", caption: "Momen hangat", date: "A warm moment" },
    ...extraPhotoFiles
      .map((file, index) => ({
        file: file.trim(),
        caption: extraPhotoLabels[index].trim(),
        date: ""
      }))
      .filter(photo => photo.file)
      .map(photo => ({
        ...photo,
        caption: photo.caption || ""
      }))
  ];

  const videos = [
    "VID_20250507_212117.mp4",
    "VID_20260216_172439.mp4",
    "VID_20260216_180501.mp4",
    "VID_20261130_210254.mp4",
    "VID_20261130_210726.mp4",
    "VID_20261228_212040.mp4"
  ];

  let cards = [];
  let activeLightboxFiles = photos;

  photos.forEach(({ file, caption, date }, index) => {
    const card = document.createElement("figure");
    card.className = "gallery-card";
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `Open photo: ${caption}`);
    const media = document.createElement("span");
    media.className = "gallery-media";
    const badge = document.createElement("span");
    badge.className = "gallery-used-badge";
    badge.textContent = "Used";
    const image = document.createElement("img");
    image.src = `assets/images/${file}`;
    image.alt = caption;
    image.loading = "lazy";
    media.append(badge, image);
    button.append(media);
    card.append(button);
    if (caption || date) {
      const figcaption = document.createElement("figcaption");
      const title = document.createElement("strong");
      title.textContent = caption;
      const detail = document.createElement("span");
      detail.textContent = date;
      figcaption.append(title, detail);
      card.append(figcaption);
    }
    gallery.appendChild(card);
    card.querySelector("button").addEventListener("click", () => openLightbox(index, photos));
    cards.push(card);
  });

  videos.forEach((file, index) => {
    const card = document.createElement("figure");
    card.className = "video-card";
    card.innerHTML = `
      <button type="button" aria-label="Play video ${index + 1}">
        <video src="assets/videos/${file}" muted playsinline preload="metadata"></video>
        <span class="video-play" aria-hidden="true">▶</span>
      </button>`;
    videoStrip.appendChild(card);
    card.querySelector("button").addEventListener("click", () => openVideo(file));
  });

  const photoGallery = document.querySelector("#photo-gallery");
  const photoCount = document.querySelector("#photo-count");

  fetch("assets/images/photos.json")
    .then(response => {
      if (!response.ok) throw new Error("Photo list could not be loaded");
      return response.json();
    })
    .then(files => {
      if (!Array.isArray(files)) return;
      photoCount.textContent = `${files.length} photos`;

      const photoObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            photoObserver.unobserve(entry.target);
          }
        });
      }, { threshold: .08 });

      files.forEach((file, index) => {
        const card = document.createElement("figure");
        card.className = "photo-card";
        card.innerHTML = `
          <button type="button" aria-label="Open photo ${index + 1}">
            <img src="assets/images/${file}" alt="Memory photo ${index + 1}" loading="lazy">
          </button>`;
        photoGallery.appendChild(card);
        card.querySelector("button").addEventListener("click", () => openLightbox(index, files));
        photoObserver.observe(card);
      });
    })
    .catch(() => {
      photoCount.textContent = "Photo collection unavailable";
    });

  function openLightbox(index, collection = activeLightboxFiles) {
    activeLightboxFiles = collection;
    const item = collection[index];
    const file = typeof item === "string" ? item : item.file;
    const caption = typeof item === "string" ? "" : item.caption;
    const date = typeof item === "string" ? "" : item.date;
    lightboxImage.src = `assets/images/${file}`;
    lightboxImage.alt = caption || "Photo from our memories";
    lightboxCaption.textContent = caption || "";
    lightboxDate.textContent = date || "";
    lightbox.hidden = false;
    lightbox.dataset.index = String(index);
    lightbox.querySelector(".lightbox-close").focus();
  }

  function moveLightbox(direction) {
    const current = Number(lightbox.dataset.index || 0);
    openLightbox((current + direction + activeLightboxFiles.length) % activeLightboxFiles.length);
  }

  function closeLightbox() {
    lightbox.hidden = true;
  }

  function openVideo(file) {
    video.src = `assets/videos/${file}`;
    videoModal.hidden = false;
    video.play().catch(() => {});
  }

  function closeVideo() {
    video.pause();
    video.removeAttribute("src");
    video.load();
    videoModal.hidden = true;
  }

  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => moveLightbox(-1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => moveLightbox(1));
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  videoModal.querySelector(".video-close").addEventListener("click", closeVideo);
  videoModal.addEventListener("click", event => { if (event.target === videoModal) closeVideo(); });

  document.addEventListener("keydown", event => {
    if (!lightbox.hidden) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") moveLightbox(-1);
      if (event.key === "ArrowRight") moveLightbox(1);
    }
    if (!videoModal.hidden && event.key === "Escape") closeVideo();
  });

  const cardObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .1 });
  cards.forEach(card => cardObserver.observe(card));
})();
