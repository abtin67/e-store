import { z } from 'zod'

export const zSchema = z.object({
    email:z.string()
    .email({message:"ایمیل صحیح نمیباشد"})
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "ایمیل معتبر وارد کنید"),
    password:z.string()
    .min(8,{message:"طول پسورد نباید کمتر از 8 رقم باشد"})
    .max(20,{message:"طول پسورد نباید بیشتر از 20 کاراکتر باشد"})
    .regex( /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/,{message:"پسورد حداقل باید شامل یک حرف و یک عدد و یک کاراکتر خاص باشد "})
})