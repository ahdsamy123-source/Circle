
import { Button, Input, SelectItem, Select, addToast } from "@heroui/react";
import { useState } from "react";
import { EyeFilledIcon } from "../components/icons/EyeFilledIcon";
import { EyeSlashFilledIcon } from "../components/icons/EyeSlashFilledIcon";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "../schemas/SignUpSchema";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(schema),
  });

  function handleSignUp(data: any) {
    setIsLoading(true);

    axios
      .post("https://route-posts.routemisr.com/users/signup", data)
      .then((res) => {
        addToast({
          title: "success",
          description: <p className="capitalize">{res.data.message}</p>,
          color: "success",
        });

        navigate("/auth/signin");
      })
      .catch((error) => {
        addToast({
          title: "error",
          description: (
            <p className="capitalize">
              {error.response?.data?.message || error.message}
            </p>
          ),
          color: "danger",
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  return (
    <div className="grid gap-6">
      <h1 className="text-center text-3xl font-bold">Signup</h1>

      <form onSubmit={handleSubmit(handleSignUp)} className="grid gap-6">
        <Input
          label="Name"
          labelPlacement="outside-top"
          classNames={{ label: "text-white" }}
          type="text"
          isRequired
          validationBehavior="aria"
          placeholder="Ex.Ahmed"
          {...register("name")}
          isInvalid={!!errors.name?.message}
          errorMessage={errors.name?.message}
        />

        <Input
          label="Email"
          labelPlacement="outside-top"
          classNames={{ label: "text-white" }}
          type="email"
          isRequired
          validationBehavior="aria"
          placeholder="your-name@example.com"
          {...register("email")}
          isInvalid={!!errors.email?.message}
          errorMessage={errors.email?.message}
        />

        <Input
          label="Date of birth"
          labelPlacement="outside-top"
          classNames={{ label: "text-white" }}
          type="date"
          isRequired
          validationBehavior="aria"
          {...register("dateOfBirth")}
          isInvalid={!!errors.dateOfBirth?.message}
          errorMessage={errors.dateOfBirth?.message}
        />

        <Select
          label="Gender"
          labelPlacement="outside-top"
          placeholder="select your gender"
          classNames={{ label: "text-white" }}
          isInvalid={!!errors.gender?.message}
          errorMessage={errors.gender?.message}
          {...register("gender")}
        >
          <SelectItem key="male">Male</SelectItem>
          <SelectItem key="female">Female</SelectItem>
        </Select>

        <Input
          label="Password"
          labelPlacement="outside-top"
          classNames={{ label: "text-white" }}
          type={isVisible ? "text" : "password"}
          isRequired
          validationBehavior="aria"
          placeholder="*************"
          endContent={
            <button
              aria-label="toggle password visibility"
              className="focus:outline-solid outline-transparent"
              type="button"
              onClick={toggleVisibility}
            >
              {isVisible ? (
                <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              ) : (
                <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              )}
            </button>
          }
          {...register("password")}
          isInvalid={!!errors.password?.message}
          errorMessage={errors.password?.message}
        />

        <Input
          label="Confirm password"
          labelPlacement="outside-top"
          classNames={{ label: "text-white" }}
          type={isVisible ? "text" : "password"}
          isRequired
          validationBehavior="aria"
          placeholder="************"
          endContent={
            <button
              aria-label="toggle password visibility"
              className="focus:outline-solid outline-transparent"
              type="button"
              onClick={toggleVisibility}
            >
              {isVisible ? (
                <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              ) : (
                <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              )}
            </button>
          }
          {...register("rePassword")}
          isInvalid={!!errors.rePassword?.message}
          errorMessage={errors.rePassword?.message}
        />

        <Button isLoading={isLoading} type="submit" color="primary">
          Sign Up
        </Button>

        <p className="text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link
            to="/auth/signin"
            className="text-violet-400 font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </form>
    </div>
  );
}
