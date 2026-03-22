import * as yup from 'yup';

export const userSchema = yup.object({
    username: yup
        .string()
        .trim()
        .min(3, 'Username must be at least 3 characters')
        .required('Username is required'),

    email: yup
        .string()
        .email('Email is not valid')
        .required('Email is required'),

    password: yup
        .string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required'),
});

export const validateUser = (schema) => async (req, res, next) => {
    try {
        await schema.validate(req.body, { abortEarly: false });
        next();
    } catch (error) {
        return res.status(400).json({
            success: false,
            errors: error.errors,
        });
    }
};