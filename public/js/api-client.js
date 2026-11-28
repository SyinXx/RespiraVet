const RepraVetAPI = {
  async getAllOrgans() {
    const response = await fetch('/api/organs');
    if (!response.ok) {
      throw new Error('Unable to load organs list.');
    }
    return response.json();
  },

  async getOrganBySlug(slug) {
    const response = await fetch(`/api/organs/${encodeURIComponent(slug)}`);
    if (!response.ok) {
      throw new Error(`Unable to load organ: ${slug}`);
    }
    return response.json();
  }
};
