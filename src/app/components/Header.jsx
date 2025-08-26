"use client";

import { useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { useSessionStore } from "../store/useSessionStore";
import SigninButton from "./SigninButton";
import CartCountWidget from "./widgets/CartCountWidget";
import { useZustandCart, useZustandPopup } from "@/lib/Zustand";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ButtonWidget from "./widgets/ButtonWidget";
import { toast } from "sonner";

export default function Navbar() {
  const { data: session, status } = useSession();
  const setToken = useSessionStore((s) => s.setToken);
  const clearToken = useSessionStore((s) => s.clearToken);
  const { openModal } = useZustandPopup();
  const { cartCount } = useZustandCart();

  const router = useRouter();

  const handleClick = () => {
    if (!session) {
      openModal();
    } else {
      router.push("/cart");
    }
  };

  const guestLogin = async () => {
    try {
      await signIn("credentials", {
        username: "guest",
        password: "guest",
        redirect: false,
      });
      toast.success("Guest Login successfully");
    } catch (error) {
      console.log(error, "error");
    }
  };

  useEffect(() => {
    if (status === "loading") return;
    if (status === "authenticated" && session?.accessToken) {
      setToken(session.accessToken);
    } else {
      clearToken();
    }
  }, [status, session, setToken, clearToken]);

  return (
    <nav className="nav-background-color shadow-md w-screen nav">
      <div className="m-auto w-[85vw] max-w-[1440px]">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex-shrink-0 text-xl font-bold text-white">
            Tours and Adventures
          </Link>
          <div className="flex space-x-2">
            <Link href="/" className="mt-2 font-bold text-white text-base">
              Home
            </Link>
            {status === "authenticated" ? (
              <>
                <Link
                  href="/about"
                  className="mt-2 font-bold text-white text-base"
                >
                  About
                </Link>
              </>
            ) : null}
            {status === "authenticated" && session?.user?.id !== "guest" ? (
              <>
                <Link
                  href="/booking"
                  className="mt-2 font-bold text-white text-base"
                >
                  Booking
                </Link>
              </>
            ) : null}

            {status === "authenticated" ? (
              <SigninButton />
            ) : (
              <Button onClick={openModal}>Signin</Button>
            )}

            {status === "authenticated" ? null : (
              <ButtonWidget type="button" onClick={guestLogin}>
                Guest Login
              </ButtonWidget>
            )}
            <span
              onClick={handleClick}
              className="mt-2 font-bold text-white cursor-pointer"
            >
              <CartCountWidget cartCount={cartCount} />
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
