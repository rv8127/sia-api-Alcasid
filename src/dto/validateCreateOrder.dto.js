function validateCreateOrder(payload) {
    const errors = []


if (!payload.customerId){
    errors.push('CustomerId is required');
    }

    if (!Array.isArray(payload.items) || payload.items.length === 0) {
    errors.push("At least one item is required");
    }

    if(Array.isArray(payload.items)) {
        payload.items.forEach((item, index) => {
            if (!item.itemId) {
                errors.push(`Item at index ${index} is missing itemId`);
            }

            if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
                errors.push(`Item ${index + 1}: quantity must be positive`);

                }
            });
        }
        
    return {
        isValid: errors.length === 0,
        errors,
    
    }; 

}

module.exports = { validateCreateOrder };

