import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import SectionTitle from "../../../Components/SectionTitle/SectionTitle";

interface ProfileData {
  name: string;
  bio: string;
  address: string;
  phoneNumber: string; // Changed to string for validation
  birthday: string;
  gender: string;
  image: FileList | string;
}

interface ProfileEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProfileData) => void;
  singleUser: {
    name: string;
    bio: string;
    address: string;
    phoneNumber: number;
    birthday: string;
    gender: string;
    image: string;
  };
}

const ProfileEditModal: React.FC<ProfileEditModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  singleUser,
}) => {
  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProfileData>({
    mode: "onChange", // Real-time validation enable
  });

  useEffect(() => {
    if (isOpen && singleUser) {
      const { name, bio, address, phoneNumber, birthday, gender, image } =
        singleUser;
      setValue("name", name);
      setValue("bio", bio || ""); // Optional field
      setValue("address", address);
      setValue("phoneNumber", phoneNumber.toString());
      setValue("birthday", birthday);
      setValue("gender", gender);
      setValue("image", image);
    }
  }, [isOpen, singleUser, setValue]);

  const onSubmitForm = (formData: ProfileData) => {
    onSubmit(formData);
    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <div className="fixed inset-0 bg-black opacity-70"></div>
        <div className="bg-white p-6 rounded-lg shadow-md relative max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <SectionTitle titleLetter="Edit Your " titleWord="Profile" />
          
          <form onSubmit={handleSubmit(onSubmitForm)}>
            <div className="space-y-4">
              {/* Full Name */}
              <label>
                <span className="block mb-1 mt-2 px-2 font-medium">
                  Full Name <span className="text-red-500">*</span>
                </span>
                <Controller
                  name="name"
                  control={control}
                  rules={{
                    required: "Name is required",
                    minLength: {
                      value: 2,
                      message: "Name must be at least 2 characters",
                    },
                  }}
                  render={({ field }) => (
                    <input
                      type="text"
                      {...field}
                      className={`w-full border rounded p-2 focus:outline-none focus:ring-2 ${
                        errors.name
                          ? "border-red-500 focus:ring-red-300"
                          : "focus:ring-orange-300"
                      }`}
                      placeholder="Enter your full name"
                    />
                  )}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1 px-2">
                    {errors.name.message}
                  </p>
                )}
              </label>

              {/* Bio - Optional */}
              <label>
                <span className="block mb-1 mt-3 px-2 font-medium">
                  Short Bio{" "}
                  <span className="text-gray-400 text-sm">(Optional)</span>
                </span>
                <Controller
                  name="bio"
                  control={control}
                  rules={{
                    maxLength: {
                      value: 200,
                      message: "Bio must not exceed 200 characters",
                    },
                  }}
                  render={({ field }) => (
                    <textarea
                      {...field}
                      className={`w-full border rounded p-2 focus:outline-none focus:ring-2 resize-none ${
                        errors.bio
                          ? "border-red-500 focus:ring-red-300"
                          : "focus:ring-orange-300"
                      }`}
                      placeholder="Tell us about yourself..."
                      rows={3}
                    />
                  )}
                />
                {errors.bio && (
                  <p className="text-red-500 text-sm mt-1 px-2">
                    {errors.bio.message}
                  </p>
                )}
              </label>

              {/* Photo */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">
                    Photo <span className="text-red-500">*</span>
                  </span>
                </label>
                <input
                  type="file"
                  className="input input-bordered pt-2"
                  accept="image/*"
                  {...register("image", {
                    required: "Photo is required",
                  })}
                />
                {errors.image && (
                  <p className="text-red-500 text-sm mt-1 px-2">
                    {errors.image.message}
                  </p>
                )}
              </div>

              <div className="md:flex items-center justify-center gap-2">
                {/* Birthday */}
                <label className="flex-1">
                  <span className="block mt-3 px-2 font-medium">
                    Birthday <span className="text-red-500">*</span>
                  </span>
                  <Controller
                    name="birthday"
                    control={control}
                    rules={{
                      required: "Birthday is required",
                    }}
                    render={({ field }) => (
                      <input
                        type="date"
                        {...field}
                        className={`w-full border rounded p-2 focus:outline-none focus:ring-2 ${
                          errors.birthday
                            ? "border-red-500 focus:ring-red-300"
                            : "focus:ring-orange-300"
                        }`}
                      />
                    )}
                  />
                  {errors.birthday && (
                    <p className="text-red-500 text-sm mt-1 px-2">
                      {errors.birthday.message}
                    </p>
                  )}
                </label>

                {/* Address */}
                <label className="flex-1">
                  <span className="block mt-3 px-2 font-medium">
                    Address <span className="text-red-500">*</span>
                  </span>
                  <Controller
                    name="address"
                    control={control}
                    rules={{
                      required: "Address is required",
                      minLength: {
                        value: 5,
                        message: "Address must be at least 5 characters",
                      },
                    }}
                    render={({ field }) => (
                      <input
                        type="text"
                        placeholder="Address"
                        {...field}
                        className={`w-full border rounded p-2 focus:outline-none focus:ring-2 ${
                          errors.address
                            ? "border-red-500 focus:ring-red-300"
                            : "focus:ring-orange-300"
                        }`}
                      />
                    )}
                  />
                  {errors.address && (
                    <p className="text-red-500 text-sm mt-1 px-2">
                      {errors.address.message}
                    </p>
                  )}
                </label>
              </div>

              {/* Phone Number - 11 Digit Validation */}
              <label>
                <span className="block mt-3 px-2 font-medium">
                  Phone Number <span className="text-red-500">*</span>
                </span>
                <Controller
                  name="phoneNumber"
                  control={control}
                  rules={{
                    required: "Phone number is required",
                    minLength: {
                      value: 11,
                      message: "Phone number must be 11 digits"
                    },
                    maxLength: {
                      value: 11,
                      message: "Phone number must be 11 digits"
                    },
                    pattern: {
                      value: /^01[3-9][0-9]{8}$/,
                      message: "Invalid BD phone format (start with 013-019)"
                    }
                  }}
                  render={({ field }) => (
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="01712345678"
                      {...field}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^0-9]/g, '');
                        if (value.length <= 11) {
                          field.onChange(value);
                        }
                      }}
                      className={`w-full border rounded p-2 focus:outline-none focus:ring-2 ${
                        errors.phoneNumber
                          ? "border-red-500 focus:ring-red-300"
                          : "focus:ring-orange-300"
                      }`}
                    />
                  )}
                />
                {errors.phoneNumber && (
                  <p className="text-red-500 text-sm mt-1 px-2">
                    {errors.phoneNumber.message}
                  </p>
                )}
                <p className="text-xs text-gray-500 mt-1 px-2">
                  💡 Must be exactly 11 digits (e.g., 01712345678)
                </p>
              </label>

              {/* Gender */}
              <div>
                <span className="block mb-2 px-2 font-medium">
                  Gender <span className="text-red-500">*</span>
                </span>
                <div className="flex items-center space-x-4 text-xl px-2">
                  <label className="cursor-pointer">
                    <Controller
                      name="gender"
                      control={control}
                      rules={{
                        required: "Gender is required",
                      }}
                      render={({ field }) => (
                        <>
                          <input
                            type="radio"
                            value="Male"
                            className="mr-2"
                            checked={field.value === "Male"}
                            onChange={(e) => field.onChange(e.target.value)}
                          />
                          Male
                        </>
                      )}
                    />
                  </label>
                  
                  <label className="cursor-pointer">
                    <Controller
                      name="gender"
                      control={control}
                      rules={{
                        required: "Gender is required",
                      }}
                      render={({ field }) => (
                        <>
                          <input
                            type="radio"
                            value="Female"
                            className="mr-2"
                            checked={field.value === "Female"}
                            onChange={(e) => field.onChange(e.target.value)}
                          />
                          Female
                        </>
                      )}
                    />
                  </label>

                  <label className="cursor-pointer">
                    <Controller
                      name="gender"
                      control={control}
                      rules={{
                        required: "Gender is required",
                      }}
                      render={({ field }) => (
                        <>
                          <input
                            type="radio"
                            value="Other"
                            className="mr-2"
                            checked={field.value === "Other"}
                            onChange={(e) => field.onChange(e.target.value)}
                          />
                          Other
                        </>
                      )}
                    />
                  </label>
                </div>
                {errors.gender && (
                  <p className="text-red-500 text-sm mt-1 px-2">
                    {errors.gender.message}
                  </p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end mt-6 pt-4 border-t">
              <button
                type="button"
                className="px-4 py-2 ml-4 border border-orange-500 rounded hover:bg-orange-50 transition-colors"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`px-4 py-2 ml-3 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors ${
                  Object.keys(errors).length > 0
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
                disabled={Object.keys(errors).length > 0}
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ProfileEditModal;