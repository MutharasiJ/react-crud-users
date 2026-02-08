import React, { useState, useRef, useEffect } from "react";
import type { User } from "../models/User";

type FormState = {
  id?: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
};

interface Props {
  onSubmit: (user: User) => Promise<any> | void;
  defaultValues?: User | null;
  cancelEdit?: () => void;
  loading?: boolean;
}

const UserForm: React.FC<Props> = ({
  onSubmit,
  defaultValues = null,
  cancelEdit,
  loading = false,
}) => {
  const empty: FormState = { firstName: "", lastName: "", phone: "", email: "" };
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  // refs for each input field
 const refs = {
  firstName: useRef<HTMLInputElement>(null),
  lastName: useRef<HTMLInputElement>(null),
  phone: useRef<HTMLInputElement>(null),
  email: useRef<HTMLInputElement>(null),
} as Record<keyof Omit<FormState, "id">, React.RefObject<HTMLInputElement>>;


  useEffect(() => {
    if (defaultValues) setForm(defaultValues);
    else setForm(empty);
  }, [defaultValues]);

  const capitalizeFirst = (value: string) =>
    value ? value.charAt(0).toUpperCase() + value.slice(1) : value;

  const validators = {
    firstName: (v: string) => /^[A-Z][a-zA-Z]*$/.test(v),
    lastName: (v: string) => /^[A-Z][a-zA-Z]*$/.test(v),
    phone: (v: string) => /^\d{10}$/.test(v),
    email: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value: rawValue } = e.target;
    const key = name as keyof Omit<FormState, "id">;
    let value = rawValue;

    if (key === "phone") value = value.replace(/\D/g, "").slice(0, 10);
    if (key === "firstName" || key === "lastName")
      value = capitalizeFirst(value.replace(/[^a-zA-Z]/g, ""));

    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    if (!validators.firstName(form.firstName)) newErrors.firstName = "Enter a valid first name";
    if (!validators.lastName(form.lastName)) newErrors.lastName = "Enter a valid last name";
    if (!validators.phone(form.phone)) newErrors.phone = "Phone must be exactly 10 digits";
    if (!validators.email(form.email)) newErrors.email = "Enter a valid email address";
    setErrors(newErrors);

    const keys = Object.keys(newErrors) as Array<keyof Omit<FormState, "id">>;
    if (keys.length > 0) refs[keys[0]]?.current?.focus();

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit(form as User);
    if (!defaultValues) setForm(empty);
  };

  // fields order
  const fields: (keyof Omit<FormState, "id">)[] = ["firstName", "lastName", "phone", "email"];

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <h3 className="text-center mb-4 text-primary fw-bold">
                {defaultValues ? "Edit User" : "Add User"}
              </h3>

              <form onSubmit={handleSubmit} noValidate>
                {fields.map((field) => (
                  <div className="mb-3" key={field}>
                    <label className="form-label fw-semibold">
                      {field === "firstName"
                        ? "First Name"
                        : field === "lastName"
                        ? "Last Name"
                        : field === "phone"
                        ? "Phone"
                        : "Email"}
                    </label>
                    <input
                      ref={refs[field]}
                      type={field === "email" ? "email" : "text"}
                      name={field}
                      value={form[field]}
                      onChange={handleChange}
                      className={`form-control form-control-lg ${
                        form[field]
                          ? validators[field](form[field])
                            ? "is-valid"
                            : "is-invalid"
                          : ""
                      }`}
                      disabled={loading}
                    />
                    <div className="invalid-feedback">{errors[field]}</div>
                  </div>
                ))}

                <div className="d-grid gap-3 mt-3">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg rounded-3"
                    disabled={loading}
                  >
                    {loading ? "Saving..." : defaultValues ? "Update User" : "Save User"}
                  </button>

                  {defaultValues && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-lg rounded-3"
                      onClick={() => cancelEdit?.()}
                      disabled={loading}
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
