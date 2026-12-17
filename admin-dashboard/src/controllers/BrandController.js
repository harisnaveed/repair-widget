import {
  fetchBrands,
  createBrand,
  updateBrand,
  deleteBrand,
} from "../services/brandService.js";

export const getBrands = async (req, res) => {
  try {
    const brands = await fetchBrands();

    res.render("brands/all-brands", {
      brands,
      successMsg: req.query.success || "",
      errorMsg: req.query.error || "",
    });
  } catch (error) {
    console.error("Error fetching brands:", error);

    res.status(500).render("brands/all-brands", {
      brands: [],
      successMsg: "",
      errorMsg: "Failed to load brands.",
    });
  }
};

export const addBrand = async (req, res) => {
  try {
    await createBrand(req.body);
    res.redirect("/brands?success=" + encodeURIComponent("Brand created successfully."));
  } catch (error) {
    console.error("Error creating brand:", error);
    res.redirect("/brands?error=" + encodeURIComponent(error.message || "Failed to create brand."));
  }
};

export const editBrand = async (req, res) => {
  try {
    await updateBrand(req.params.id, req.body);
    res.redirect("/brands?success=" + encodeURIComponent("Brand updated successfully."));
  } catch (error) {
    console.error("Error updating brand:", error);
    res.redirect("/brands?error=" + encodeURIComponent(error.message || "Failed to update brand."));
  }
};

export const removeBrand = async (req, res) => {
  try {
    await deleteBrand(req.params.id);
    res.redirect("/brands?success=" + encodeURIComponent("Brand deleted successfully."));
  } catch (error) {
    console.error("Error deleting brand:", error);
    res.redirect("/brands?error=" + encodeURIComponent(error.message || "Failed to delete brand."));
  }
};
