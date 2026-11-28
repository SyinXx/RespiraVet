document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('organ') || 'nostrils';

  const switcherBar = document.getElementById('organSwitcherBar');
  const heroImg = document.getElementById('organHeroImg');
  const numberBadge = document.getElementById('organNumberBadge');
  const regionBadge = document.getElementById('organRegionBadge');
  const countBadge = document.getElementById('diseaseCountBadge');
  const titleEl = document.getElementById('organTitle');
  const summaryEl = document.getElementById('organSummary');
  const diseaseList = document.getElementById('diseaseList');

  try {
    const [allOrgans, currentOrgan] = await Promise.all([
      RepraVetAPI.getAllOrgans(),
      RepraVetAPI.getOrganBySlug(slug)
    ]);

    switcherBar.innerHTML = allOrgans
      .map(
        (org) => `
        <a href="/organ.html?organ=${encodeURIComponent(org.slug)}"
           class="switcher-chip ${org.slug === currentOrgan.slug ? 'active' : ''}">
          ${org.id}. ${org.name}
        </a>
      `
      )
      .join('');

    document.title = `${currentOrgan.name} | RepraVet`;
    heroImg.src = encodeURI(currentOrgan.image);
    heroImg.alt = currentOrgan.name;
    numberBadge.textContent = `Organ #${currentOrgan.id}`;
    regionBadge.textContent = currentOrgan.region;
    countBadge.textContent = `${currentOrgan.diseases.length} ${
      currentOrgan.diseases.length === 1 ? 'Disease' : 'Diseases'
    }`;
    titleEl.textContent = currentOrgan.name;
    summaryEl.textContent = currentOrgan.summary;

    diseaseList.innerHTML = currentOrgan.diseases
      .map((disease, idx) => {
        const pathogenesisItems = Array.isArray(disease.pathogenesis)
          ? `<ul class="pathogenesis-steps">${disease.pathogenesis
              .map((step) => `<li>${step}</li>`)
              .join('')}</ul>`
          : `<p class="pathology-text">${disease.pathogenesis}</p>`;

        const hasImages = Array.isArray(disease.images) && disease.images.length > 0;
        const sidePhotoMarkup = hasImages
          ? `<aside class="disease-side-photo-col">
              ${disease.images
                .map(
                  (imgUrl) => `
                  <img src="${encodeURI(imgUrl)}" alt="${disease.title}" />
                  <div class="disease-side-caption">${disease.title}</div>
                `
                )
                .join('')}
             </aside>`
          : '';

        return `
          <article class="disease-card ${hasImages ? 'has-side-image' : ''} reveal-up" style="animation-delay: ${idx * 0.08}s">
            <div class="disease-main-col">
              <div class="disease-card-header">
                <h3 class="disease-title">${disease.title}</h3>
                <span class="disease-index-tag">Condition ${idx + 1} of ${currentOrgan.diseases.length}</span>
              </div>

              <div class="disease-grid">
                <div class="pathology-block">
                  <span class="pathology-label">Species Affected</span>
                  <p class="pathology-text">${disease.species}</p>
                </div>

                <div class="pathology-block">
                  <span class="pathology-label">Pathogens / Etiology</span>
                  <p class="pathology-text">${disease.pathogens}</p>
                </div>

                <div class="pathology-block full-span">
                  <span class="pathology-label">Pathogenesis</span>
                  ${pathogenesisItems}
                </div>

                <div class="pathology-block lesion-macro">
                  <span class="pathology-label">Macroscopic / Gross Lesions</span>
                  <p class="pathology-text">${disease.macroscopic}</p>
                </div>

                <div class="pathology-block lesion-micro">
                  <span class="pathology-label">Microscopic Lesions</span>
                  <p class="pathology-text">${disease.microscopic}</p>
                </div>
              </div>
            </div>

            ${sidePhotoMarkup}
          </article>
        `;
      })
      .join('');
  } catch (err) {
    titleEl.textContent = 'Organ Not Found';
    summaryEl.textContent = err.message;
  }
});
