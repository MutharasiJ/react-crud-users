import React, { useState, useRef, useEffect } from "react";
import type { User } from "../models/User";

type FormState = {
  id?: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
};

interface Props {
  onSubmit: (user: User) => Promise<any> | void;
  defaultValues?: User | null;
  cancelEdit?: () => void;
}

const UserForm: React.FC<Props> = ({ onSubmit, defaultValues = null, cancelEdit }) => {
  const empty: FormState = {
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
  };

  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const refs: Record<Exclude<keyof FormState, "id">, React.RefObject<HTMLInputElement | null>> = {
    firstName: useRef<HTMLInputElement | null>(null),
    lastName: useRef<HTMLInputElement | null>(null),
    phone: useRef<HTMLInputElement | null>(null),
    email: useRef<HTMLInputElement | null>(null),
  };

  useEffect(() => {
    if (defaultValues) {
      setForm({
        id: defaultValues.id,
        firstName: defaultValues.firstName,
        lastName: defaultValues.lastName,
        phone: defaultValues.phone,
        email: defaultValues.email,
      });
    } else {
      setForm(empty);
    }
  }, [defaultValues]);

  const capitalizeFirst = (value: string): string => {
    if (!value) return value;
    return value.charAt(0).toUpperCase() + value.slice(1);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value: rawValue } = e.target;
    const nameKey = name as keyof FormState;
    let value = rawValue;

    // Phone – numbers only, max 10
    if (nameKey === "phone") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }

    // First & Last Name – letters only
    if (nameKey === "firstName" || nameKey === "lastName") {
      value = value.replace(/[^a-zA-Z]/g, "");
      value = capitalizeFirst(value);
    }

    // Email – restrict to gmail
    if (nameKey === "email") {
      if (value.includes("@gmail.com")) {
        value = value.split("@gmail.com")[0] + "@gmail.com";
      }
    }

    setForm((prev) => ({ ...prev, [nameKey]: value } as FormState));
    setErrors((prev) => ({ ...prev, [nameKey]: "" }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormState, string>> = {};

    if (!/^[A-Z][a-zA-Z]*$/.test(form.firstName)) {
      newErrors.firstName = "First name must contain only letters and start with capital";
    }

    if (!/^[A-Z][a-zA-Z]*$/.test(form.lastName)) {
      newErrors.lastName = "Last name must contain only letters and start with capital";
    }

    if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Phone number must be exactly 10 digits";
    }

    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(form.email)) {
      newErrors.email = "Only valid @gmail.com allowed";
    }

    setErrors(newErrors);

    const keys = Object.keys(newErrors) as Array<Exclude<keyof FormState, "id">>;
    if (keys.length > 0) {
      const firstKey = keys[0];
      refs[firstKey]?.current?.focus();
      return false;
    }

    return true;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!validate()) return;

    console.log("Saving user 👉", form);
    onSubmit(form as User);

    if (!defaultValues) {
      setForm(empty);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <h3 className="text-center mb-4 text-primary fw-bold">
                {defaultValues ? "Edit User" : "Add User"}
              </h3>

              <form onSubmit={handleSubmit} noValidate>
                {/* First Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">First Name</label>
                  <input
                    ref={refs.firstName}
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    className={`form-control form-control-lg ${
                      errors.firstName
                        ? "is-invalid"
                        : form.firstName
                        ? "is-valid"
                        : ""
                    }`}
                  />
                  <div className="invalid-feedback">{errors.firstName}</div>
                </div>

                {/* Last Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Last Name</label>
                  <input
                    ref={refs.lastName}
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    className={`form-control form-control-lg ${
                      errors.lastName
                        ? "is-invalid"
                        : form.lastName
                        ? "is-valid"
                        : ""
                    }`}
                  />
                  <div className="invalid-feedback">{errors.lastName}</div>
                </div>

                {/* Phone */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Phone Number</label>
                  <input
                    ref={refs.phone}
                    type="text"
                    name="phone"
                    inputMode="numeric"
                    value={form.phone}
                    onChange={handleChange}
                    className={`form-control form-control-lg ${
                      errors.phone
                        ? "is-invalid"
                        : form.phone.length === 10
                        ? "is-valid"
                        : ""
                    }`}
                  />
                  <div className="invalid-feedback">{errors.phone}</div>
                </div>

                {/* Email */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    ref={refs.email}
                    type="text"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className={`form-control form-control-lg ${
                      errors.email
                        ? "is-invalid"
                        : form.email
                        ? "is-valid"
                        : ""
                    }`}
                  />
                  <div className="invalid-feedback">{errors.email}</div>
                </div>

                <div className="d-grid gap-2">
                  <button className="btn btn-primary btn-lg rounded-3">
                    {defaultValues ? "Update User" : "Save User"}
                  </button>

                  {defaultValues && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-lg rounded-3"
                      onClick={() => cancelEdit?.()}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserForm;
