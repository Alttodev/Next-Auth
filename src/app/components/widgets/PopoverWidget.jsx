import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { signOut } from "next-auth/react";
import Image from "next/image";
import { toast } from "sonner";

export function PopoverWidget({ session, hideImage }) {
  console.log(session, "session");
  const handleSignout = () => {
    toast.success("Signed out successfully");
    signOut();
  };
  return (
    <Popover>
      <PopoverTrigger>
        {session?.user?.id !== "guest" && hideImage && session.user?.image ? (
          <Image
            src={session.user.image}
            alt="Profile"
            width={40}
            height={40}
            className="rounded-full cursor-pointer"
          />
        ) : null}

        {session?.user?.id === "guest" ? (
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-400 text-white font-semibold cursor-pointer">
            {session.user?.name?.charAt(0).toUpperCase()}
          </span>
        ) : null}
      </PopoverTrigger>
      <PopoverContent className="mt-3">
        <div className="grid gap-4">
          <div className="space-y-2">
            <p className="text-muted-foreground text-sm">{session.user.name}</p>
            <p className="text-muted-foreground text-sm">
              {session.user.email}
            </p>
            {hideImage ? (
              <Button onClick={() => handleSignout()}>Sign out</Button>
            ) : null}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
