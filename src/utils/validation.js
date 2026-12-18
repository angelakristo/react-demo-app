export function validatePhone(phone) {
    if (phone.trim() === "") {
        return "Phone number is required.";
    }

    if (!/^\+254\d{9}$/.test(phone.trim())) {
        return "Enter a valid phone number starting with +254.";
    }

    return "";
}