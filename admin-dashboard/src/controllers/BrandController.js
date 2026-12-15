import { fetchBrands } from "../services/brandService.js";

export const getBrands = async (req, res) => {
  try {
    const brands = await fetchBrands();

    res.render("brands/all-brands", {
      brands,
    });
  } catch (error) {
    console.error("Error fetching brands:", error);

    res.status(500).render("brands/all-brands", {
      brands: [],
    });
  }
};
