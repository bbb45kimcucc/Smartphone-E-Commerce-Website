import api from '../api/axiosConfig';

const PRODUCT_BASE_API_URL = '/products'; 
const VARIANT_API_URL = '/products/product-variants'; 

export const productVariantService = {

    /**
     * GET /api/products/{productId}/variants
     */
    getVariantsByProductId: async (productId) => {
        try {
            const response = await api.get(`${PRODUCT_BASE_API_URL}/${productId}/variants`);
            return response.data;
        } catch (error) {
            console.error(`Error fetching variants for product ${productId}:`, error);
            throw error;
        }
    },

    /**
     * POST /api/products/{productId}/variants
     */
    create: async (productId, variantData) => {
        try {
            const response = await api.post(`${PRODUCT_BASE_API_URL}/${productId}/variants`, variantData);
            return response.data;
        } catch (error) {
            console.error("Error creating variant:", error);
            throw error;
        }
    },

    /**
     * PUT /api/products/product-variants/{variantId}
     */
    update: async (variantId, variantData) => {
        try {
            const response = await api.put(`${VARIANT_API_URL}/${variantId}`, variantData);
            return response.data;
        } catch (error) {
            console.error("Error updating variant:", error);
            throw error;
        }
    },

    /**
     * DELETE /api/products/product-variants/{variantId}
     */
    remove: async (variantId) => {
        try {
            const response = await api.delete(`${VARIANT_API_URL}/${variantId}`);
            return response.data;
        } catch (error) {
            console.error(`Error deleting variant ${variantId}:`, error);
            throw error;
        }
    },

    /**
     * GET /api/products/product-variants/{variantId}
     */
    getById: async (variantId) => {
        try {
            const response = await api.get(`${VARIANT_API_URL}/${variantId}`);
            return response.data;
        } catch (error) {
            console.error(`Error fetching variant ${variantId}:`, error);
            throw error;
        }
    },

    /**
     * POST /api/products/{productId}/variants/{variantId}/upload-image
     */
    uploadImage: async (productId, variantId, file) => {
        try {
            const formData = new FormData();
            formData.append("file", file);

            const response = await api.post(
                `${PRODUCT_BASE_API_URL}/${productId}/variants/${variantId}/upload-image`,
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data" }
                }
            );

            return response.data.imageUrl;
        } catch (error) {
            console.error(
                `Error uploading image for variant ${variantId} of product ${productId}:`,
                error.response?.data || error
            );
            throw error;
        }
    },

};
