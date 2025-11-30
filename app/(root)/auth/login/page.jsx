"use client"

import { Card, CardContent } from "@/components/ui/cart";
import logo from "@/public/assets/images/logo-black.jpg";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form";
import { zSchema } from "@/lib/zodSchema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { FaRegEye ,FaRegEyeSlash} from "react-icons/fa";
import { Input } from "@/components/ui/input";
import ButtonLoading from "@/components/Applicaiton/ButtonLoading";
import z from "zod";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {

  const [loading , setLoading]=useState(false);
  const [isTypePassword,setIsTypePassword]=useState(true)


    const formSchema = zSchema.pick({
        email:true 
    }).extend({
      password:z.string().min('3',"فیلد پسورد اجباری هست")
    })

  const form =
    useForm (
      {
        resolver: zodResolver(formSchema),
        defaultValues: {
         email:"",
         password:""
        },
      }
    )

    const handleLoginSubmit = async (values)=>{
      console.log(values);
      
    }


  return (
    <div>
      <Card className="w-[300px]  sm:w-[400px] transition-all duration-500">
        <CardContent>
          <div className="flex pb-1 sm:pb-3 justify-center items-center">
            <Image
              src={logo.src}
              width={logo.width}
              height={logo.height}
              alt="logo"
              className="max-w-[60px]"
            />
            <span className="text-lg sm:text-3xl font-bold"> ای سرا</span>
          </div>
          <div className="text-center">
            <h1 className="text-lg sm:text-3xl font-bold Lalezar">ورود به حساب کاربری</h1>
            <p className="pt-2 pb-1 sm:pb-5 text-sm sm:text-lg">
              لطفاً فرم زیر را برای ورود به حساب کاربری پر کنید.
            </p>
          </div>
          <div >
             <Form {...form}>
      <form onSubmit={form.handleSubmit(handleLoginSubmit)} className="space-y-8">
        <div className="mt-1">
          <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ایمیل</FormLabel>
              <FormControl>
                <Input type="email" placeholder="ایمیل" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        </div>
        <div className="mt-1">
          <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="relative">
              <FormLabel>رمز عبور</FormLabel>
              <FormControl>
             
                  <Input type={isTypePassword ? "password":"text"} placeholder="رمز عبور" {...field} />
                </FormControl>
                <button className="absolute top-8 left-3 cursor-pointer"
                 type="button"
                 onClick={()=>setIsTypePassword(prev=>!prev)}
                 >
                  {isTypePassword ? 
                  <FaRegEyeSlash/>
                :<FaRegEye/>}
                </button>
             
              
              <FormMessage />
            </FormItem>
          )}
        />
        </div>
       <div className="mb-3">
        <ButtonLoading loading={loading} type="submit" text="ورود" className="w-full cursor-pointer"  />
       </div>
       <div className="text-center">
        <div className="flex justify-center gap-2 items-center">
          <p>حساب کاربری ندارم!</p>
          <Link className="text-primary underline" href={`#`}>ایجاد حساب کاربری</Link>
        </div>
        <div className="text-center mt-3">
          <Link className="text-primary underline" href={`#`}>پسورد را فراموش کرده اید؟</Link>
        </div>
       </div>
      </form>
    </Form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
