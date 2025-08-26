"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormWrapper from "../forminputs/FormWrapper";
import TextInput from "../forminputs/FormInput";
import ButtonWidget from "../widgets/ButtonWidget";
import { signIn } from "next-auth/react";
import { schema } from "@/lib/validation";
import { useZustandPasswordEye, useZustandPopup } from "@/lib/Zustand";
import PasswordInput from "../forminputs/PasswordInput";

const LoginForm = () => {
  const { closeModal } = useZustandPopup();
  const { isOpen, toggleEye } = useZustandPasswordEye();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      await signIn("credentials", {
        ...data,
        redirect: false,
      });

      closeModal();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <FormWrapper onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-3">
        <TextInput
          name="username"
          control={control}
          placeholder="Username"
          disabled={isSubmitting}
        />
        {errors.username?.message && (
          <p className="text-red-500">{errors.username?.message}</p>
        )}

        <PasswordInput
          name="password"
          control={control}
          placeholder="Password"
          disabled={isSubmitting}
          isOpen={isOpen}
          onClick={toggleEye}
        />
        {errors.password?.message && (
          <p className="text-red-500">{errors.password?.message}</p>
        )}
      </div>
      <div className="flex justify-end mt-1.5">
        <ButtonWidget type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign in"}
        </ButtonWidget>
      </div>

      <div className="mt-4">
        <ButtonWidget
          type="button"
          onClick={() => signIn("google")}
          disabled={isSubmitting}
        >
          Sign in with Google
        </ButtonWidget>
      </div>
    </FormWrapper>
  );
};

export default LoginForm;
