import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Providers/AuthProvider";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import registerImg from "../../../public/register.svg";
import GoogleFb from "../Shared/Google-Fb/GoogleFb";
import { Helmet } from "react-helmet-async";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import toast from "react-hot-toast";
import { FiCheck, FiX, FiEye, FiEyeOff } from "react-icons/fi";

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  image: FileList;
}

interface PasswordRequirement {
  label: string;
  test: (password: string) => boolean;
}

const Signup: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<FormData>();
  const { createUserEmail, updateUserProfile }: any = useContext(AuthContext);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [axiosSecure] = useAxiosSecure();
  const from = location.state?.from?.pathname || "/";

  const password = watch("password", "");

  const passwordRequirements: PasswordRequirement[] = [
    { label: "At least 6 characters", test: (pwd) => pwd.length >= 6 },
    { label: "One uppercase letter", test: (pwd) => /[A-Z]/.test(pwd) },
    { label: "One number", test: (pwd) => /[0-9]/.test(pwd) },
    {
      label: "One special character",
      test: (pwd) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
    },
  ];

  const isPasswordValid = passwordRequirements.every((req) =>
    req.test(password)
  );

  const onSubmit = async (data: FormData) => {
    const { name, email, password, confirmPassword, image, phoneNumber } = data;

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!isPasswordValid) {
      setError("Password does not meet requirements");
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData();
    formData.append("image", image[0]);

    const url = `https://api.imgbb.com/1/upload?key=${
      import.meta.env.VITE_IMGBB_API_KEY
    }`;

    try {
      const response = await fetch(url, {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      const imageUrl = result?.data?.display_url;

      await createUserEmail(email, password);

      const saveUser = {
        name,
        email,
        phoneNumber,
        image: imageUrl,
        score: 0,
        role: "user",
        unit: ["1"],
      };

      await axiosSecure.post("/users/user", saveUser);
      await updateUserProfile(name, imageUrl);

      toast.success("Account creation successful!");
      reset();
      navigate(from, { replace: true });
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || err.message || "An error occurred";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Sign Up | English Hive</title>
      </Helmet>
      <div className="my-10">
        <div className="hero-content mx-auto flex-col lg:flex-row gap-10">
          <div className="hidden md:block">
            <img
              className="md:pr-10 max-sm:w-[300px]"
              src={registerImg}
              alt="Register illustration"
            />
          </div>
          <div className="card flex-shrink-0 w-full max-w-xl shadow-2xl bg-base-100">
            <h1 className="text-4xl font-bold pb-0 mb-0 fontKalam">
              Create your account
            </h1>
            <p className="font-semibold text-xl fontKalam mb-4">
              Have an Account?
              <Link to="/login" className="text-[#407bff] ml-1 hover:underline">
                Login
              </Link>
            </p>
            <GoogleFb />
            <div className="divider">or</div>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="card-body p-0 w-full"
            >
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Full Name</span>
                </label>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="input input-bordered"
                  {...register("name", { required: "Name is required" })}
                />
                {errors.name && (
                  <span className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </span>
                )}
              </div>

              <div className="lg:flex gap-5">
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text">Email</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Email"
                    className="input input-bordered"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                  />
                  {errors.email && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.email.message}
                    </span>
                  )}
                </div>

                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text">Phone</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="input input-bordered"
                    {...register("phoneNumber", {
                      required: "Phone number is required",
                    })}
                  />
                  {errors.phoneNumber && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.phoneNumber.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Photo</span>
                </label>
                <input
                  type="file"
                  className="input input-bordered pt-2"
                  accept="image/*"
                  {...register("image")}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    className="input input-bordered w-full pr-10"
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                      },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <FiEyeOff size={20} />
                    ) : (
                      <FiEye size={20} />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <span className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </span>
                )}

                {password && (
                  <div className="mt-3 space-y-2">
                    {passwordRequirements.map((req, index) => {
                      const isValid = req.test(password);
                      return (
                        <div
                          key={index}
                          className={`flex items-center gap-2 text-sm transition-colors duration-200 ${
                            isValid ? "text-green-600" : "text-gray-500"
                          }`}
                        >
                          {isValid ? (
                            <FiCheck className="text-green-600 flex-shrink-0" />
                          ) : (
                            <FiX className="text-gray-400 flex-shrink-0" />
                          )}
                          <span>{req.label}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Confirm Password</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm Password"
                    className="input input-bordered w-full pr-10"
                    {...register("confirmPassword", {
                      required: "Please confirm your password",
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <FiEyeOff size={20} />
                    ) : (
                      <FiEye size={20} />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <span className="text-red-500 text-sm mt-1">
                    {errors.confirmPassword.message}
                  </span>
                )}
              </div>

              {error && (
                <span className="text-red-500 text-sm text-center mt-2">{error}</span>
              )}

              <div className="form-control">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="defaultBtn w-full mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Creating Account..." : "Sign up"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;
