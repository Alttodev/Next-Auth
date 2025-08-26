'use client'
import { useZustandPopup } from "@/lib/Zustand";
import { CrossCircledIcon } from "@radix-ui/react-icons";

import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert_dialog";
import LoginForm from "../form/LoginForm";

function LoginModal() {
  const { isOpen, closeModal } = useZustandPopup();

  return (
    <AlertDialog open={isOpen} onOpenChange={(open) => !open && closeModal()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            <div className="flex justify-between items-center">
              Signin
              <span onClick={closeModal} className="cursor-pointer">
                <CrossCircledIcon className="size-5" />
              </span>
            </div>
          </AlertDialogTitle>
          <AlertDialogDescription>
            {/* Login Form */}
            <LoginForm />
          </AlertDialogDescription>
        </AlertDialogHeader>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default LoginModal;
