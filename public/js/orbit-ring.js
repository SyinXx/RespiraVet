document.addEventListener('DOMContentLoaded', async () => {
  const scene = document.getElementById('cylinderScene');
  const spinner = document.getElementById('cylinderSpinner');
  const prevBtn = document.getElementById('prevOrganBtn');
  const nextBtn = document.getElementById('nextOrganBtn');
  const counterText = document.getElementById('ringCounterText');

  const topActiveLink = document.getElementById('topActiveOrganLink');
  const kickerEl = document.getElementById('summaryOrganIndex');
  const titleEl = document.getElementById('summaryOrganTitle');
  const descEl = document.getElementById('summaryOrganDesc');
  const inspectBtn = document.getElementById('summaryInspectBtn');

  let organs = [];
  let rotationStep = 0; // integer step index (can go positive or negative for smooth continuous 360 rotation)
  let cardElements = [];

  try {
    organs = await RepraVetAPI.getAllOrgans();
  } catch (err) {
    titleEl.textContent = 'Unable to Load Organs';
    descEl.textContent = 'Please start the RepraVet server (npm start) and reload.';
    return;
  }

  if (!Array.isArray(organs) || organs.length === 0) return;

  const total = organs.length;
  const angleStep = 360 / total;
  // Radius of the 11-card 3D cylinder so all 11 cards sit in a true circular ring like ringDesign_2.jpg
  const radius = Math.round((175 / 2) / Math.tan(Math.PI / total)) + 26;

  function getNormalizedIndex(step) {
    return ((step % total) + total) % total;
  }

  function updateUI() {
    const activeIdx = getNormalizedIndex(rotationStep);
    const activeOrgan = organs[activeIdx];
    const organUrl = `/organ.html?organ=${encodeURIComponent(activeOrgan.slug)}`;
    const padded = String(activeOrgan.id).padStart(2, '0');

    // Rotate the 3D cylinder smoothly
    spinner.style.transform = `translateZ(-${radius}px) rotateY(${-rotationStep * angleStep}deg)`;

    cardElements.forEach((card, idx) => {
      card.classList.toggle('is-front', idx === activeIdx);
    });

    counterText.textContent = `${padded} / ${total}`;
    kickerEl.textContent = `ORGAN ${activeOrgan.id} OF ${total}`;
    titleEl.textContent = activeOrgan.name;
    descEl.textContent = activeOrgan.summary;
    inspectBtn.href = organUrl;
    inspectBtn.textContent = `Inspect ${activeOrgan.name} Pathologies`;

    topActiveLink.href = organUrl;
    topActiveLink.textContent = `${activeOrgan.name} Pathology`;
  }

  // Build all 11 cards around the 3D cylinder
  organs.forEach((organ, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'cylinder-card';
    const theta = idx * angleStep;
    card.style.transform = `rotateY(${theta}deg) translateZ(${radius}px)`;

    const padded = String(organ.id).padStart(2, '0');
    card.innerHTML = `
      <div>
        <div class="cyl-card-num">${padded} / ${total}</div>
        <div class="cyl-card-title">${organ.name}</div>
        <div class="cyl-card-sub">${organ.region}</div>
      </div>
      <div class="cyl-card-img-wrap">
        <img src="${encodeURI(organ.image)}" alt="${organ.name}" />
      </div>
    `;

    card.addEventListener('click', () => {
      const currentActive = getNormalizedIndex(rotationStep);
      if (idx === currentActive) {
        window.location.href = `/organ.html?organ=${encodeURIComponent(organ.slug)}`;
      } else {
        // Shortest angular path around the ring
        let diff = idx - currentActive;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        rotationStep += diff;
        updateUI();
      }
    });

    spinner.appendChild(card);
    cardElements.push(card);
  });

  prevBtn.addEventListener('click', () => {
    rotationStep -= 1;
    updateUI();
  });

  nextBtn.addEventListener('click', () => {
    rotationStep += 1;
    updateUI();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      rotationStep -= 1;
      updateUI();
    } else if (e.key === 'ArrowRight') {
      rotationStep += 1;
      updateUI();
    }
  });

  // Drag / swipe support on the 3D ring (mouse + touch)
  let dragStartX = null;
  let justDragged = false;
  scene.addEventListener('pointerdown', (e) => {
    dragStartX = e.clientX;
    justDragged = false;
  });
  window.addEventListener('pointerup', (e) => {
    if (dragStartX === null) return;
    const dx = e.clientX - dragStartX;
    dragStartX = null;
    if (Math.abs(dx) > 35) {
      justDragged = true;
      rotationStep += dx < 0 ? 1 : -1;
      updateUI();
      setTimeout(() => { justDragged = false; }, 50);
    }
  });
  // Browsers fire pointercancel when they take over a gesture - never leave a stale drag
  window.addEventListener('pointercancel', () => { dragStartX = null; });
  // A swipe must not also count as a tap on a card
  scene.addEventListener('click', (e) => {
    if (justDragged) { e.stopPropagation(); e.preventDefault(); }
  }, true);

  updateUI();
});
