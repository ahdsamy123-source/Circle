
import * as z from "zod";
import { calculateAge } from "../helpers/date";

export const schema = z.object({
  name: z.string().nonempty("Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(20, "Name must be at most 20 characters"),

  email: z.string()
    .nonempty("Email is required")
    .regex(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      "Enter valid email"),

  dateOfBirth: z.string().nonempty("Date of birth is required")
    .refine((date) => {
      const age = calculateAge(date);
      return age >= 18;
    }, "Age must be at least 18 years"),

  gender: z.string().nonempty("Gender is required")
    .regex(/^(male|female)$/, "Gender must be 'male' or 'female'"),

  password: z.string().nonempty("Password is required")
    .regex(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      "Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character"
    ),

  rePassword: z.string().nonempty("Please confirm your password"),

}).refine((data) => data.password === data.rePassword, {
  path: ["rePassword"],
  message: "Password and confirm password do not match",
});
