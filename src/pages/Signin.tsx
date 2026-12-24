
import { Button, Input, addToast } from "@heroui/react";
import { useContext, useState } from "react";
import { EyeFilledIcon } from "../components/icons/EyeFilledIcon";
import { EyeSlashFilledIcon } from "../components/icons/EyeSlashFilledIcon";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "../schemas/SignInSchema";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/authContext";

export default function Signin() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);

  const navigate = useNavigate();
  const { setIsAuthenticated } = useContext(AuthContext);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(schema),
  });

  function handleSignIn(data: any) {
    setIsLoading(true);

    axios
      .post("https://route-posts.routemisr.com/users/signin", data)
      .then((res) => {
        addToast({
          title: "success",
          description: res.data.message,
          color: "success",
        });

        localStorage.setItem("token", res.data.data.token);
        setIsAuthenticated(true);
        navigate("/");
      })
      .catch((error) => {
        addToast({
          title: "error",
          description:
            error.response?.data?.message || error.message,
          color: "danger",
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  return (
    <div className="grid gap-6">

      <h1 className="text-center text-3xl font-bold">
        Sign In
      </h1>

      <form
        onSubmit={handleSubmit(handleSignIn)}
        className="grid gap-6"
      >
        <Input
          label="Email"
          labelPlacement="outside-top"
          classNames={{
            label: "text-white",
          }}
          type="email"
          isRequired
          validationBehavior="aria"
          placeholder="your-name@example.com"
          {...register("email")}
          isInvalid={!!errors.email?.message}
          errorMessage={errors.email?.message}
        />

        <Input
          label="Password"
          labelPlacement="outside-top"
          classNames={{
            label: "text-white",
          }}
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

        <Button
          isLoading={isLoading}
          type="submit"
          color="primary"
        >
          Sign In
        </Button>
      </form>

      {/* Sign Up Link */}
      <div className="text-center text-sm">
        <span className="text-gray-400">
          Don't have an account?{" "}
        </span>

        <Link
          to="/auth/signup"
          className="text-violet-400 font-semibold hover:text-violet-300 transition-colors"
        >
          Sign Up
        </Link>
      </div>

    </div>
  );
}
