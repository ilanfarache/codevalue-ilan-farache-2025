export const validateProduct = (product) => {
    const errors = {};

    if (!product.name || product.name.trim() === "") {
        errors.name = "Name is required.";
    } else if (product.name.length > 30) {
        errors.name = "Name cannot exceed 30 characters.";
    }

    if (product.description && product.description.length > 200) {
        errors.description = "Description cannot exceed 200 characters.";
    }


    if (product.price == null || product.price === "") {
        errors.price = "Price is required.";
    } else if (isNaN(product.price)) {
        errors.price = "Price must be a number.";
    } else if (Number(product.price) <= 0) {
        errors.price = "Price must be greater than 0.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};
