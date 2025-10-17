import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useForm = create(persist(
    (set)=>({
        form:{
            Username:"",
            Password:"",
            rememberMe:false
        },
        setForm:(payload)=>set((state)=>({
            form:{...state.form,...payload}
        }))
    }),
    {name:"formData"}
))