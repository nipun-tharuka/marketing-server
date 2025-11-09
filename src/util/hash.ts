import bcrypt from "bcrypt";

export const hashPassword = async (password: any) => {
    try {
        const salt = await bcrypt.genSalt(12);
        return await bcrypt.hash(password, salt);
    } catch (e) {
        throw { message: "Password hashing failed!" };
    }
};

// Password validation function as Has a minimum 8 Characters, Has at least one lowercase letter, Has at least one uppercase letter, Has at least one symbol, Has at least one digit
export const validatePassword = (password: any) => {
    // const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    return passwordRegex.test(password);
};

export const validatePasswordErrorMsg= {
    pwdValid: false,
    message:
        "Password must be at least 8 characters long, contain at least one lowercase letter, one uppercase letter, one symbol, and one digit.",
}
