import { create } from "zustand";

type Store = {
  step: "login" | "verify";
  setStep: (step: "login" | "verify") => void;
  email: string;
  setEmail: (email: string) => void;
};

const useAuth = create<Store>((set) => ({
  step: "login",
  email: "",
  setStep: (step) => set({ step }),
  setEmail: (email) => set({ email }),
}));

export default useAuth;
