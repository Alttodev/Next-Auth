"use client";

import { Fragment } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { PopoverWidget } from "./widgets/PopoverWidget";

export default function SigninButton() {
  const { data: session } = useSession();

  return (
    <Fragment>
      <div className="flex align-center gap-2">
        {session?.user?.id !== "guest" ? (
          <>
            <Link
              href="/dashboard"
              className="mt-2 font-bold text-white text-base"
            >
              Dashboard
            </Link>
          </>
        ) : null}

        <PopoverWidget session={session} hideImage={true} />
      </div>
    </Fragment>
  );
}
