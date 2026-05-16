import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Form() {

  // ---------------- STATES ----------------

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    countryCode: "",
    flag: "",
    phone: "",
    dob: "",
    gender: "",
    pan: "",
    address: "",
    state: "",
    city: "",
    username: "",
    password: "",
    confirmPassword: ""
  });

  const [communication, setCommunication] = useState([]);

  const [acceptTerms, setAcceptTerms] = useState(false);

  const [errors, setErrors] = useState({});

  const [success, setSuccess] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ---------------- COUNTRY DATA ----------------

  const countries = [
    {
      name: "India",
      code: "+91",
      flag: "🇮🇳"
    },

    {
      name: "USA",
      code: "+1",
      flag: "🇺🇸"
    },

    {
      name: "Canada",
      code: "+1",
      flag: "🇨🇦"
    },

    {
      name: "Australia",
      code: "+61",
      flag: "🇦🇺"
    },

    {
      name: "UK",
      code: "+44",
      flag: "🇬🇧"
    }
  ];

  // ---------------- STATES ----------------

  const states = [
    "Kerala",
    "Chennai",
    "Karnataka",
    "Delhi",
    "Haryana"
  ];

  // ---------------- COMMUNICATION ----------------

  const communicationOptions = [
    "Email",
    "SMS",
    "WhatsApp"
  ];

  // ---------------- VALIDATION ----------------

  function validateField(name, value) {

    switch (name) {

      case "name":

        if (!value.trim()) {
          return "Name is required";
        }

        if (
          value.trim().length < 3 ||
          value.trim().length > 80
        ) {
          return "Name must be 3-80 characters";
        }

        if (!/^[A-Za-z\s]+$/.test(value)) {
          return "Only alphabets allowed";
        }

        return "";

      case "email":

        if (!value.trim()) {
          return "Email is required";
        }

        if (
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ) {
          return "Enter valid email";
        }

        return "";

      case "phone":

        if (!value) {
          return "Phone number is required";
        }

        if (value.length !== 10) {
          return "Phone number must be 10 digits";
        }

        return "";

      case "country":

        if (!value) {
          return "Country is required";
        }

        return "";

      case "dob":

        if (!value) {
          return "DOB is required";
        }

        const today = new Date();

        const birthDate = new Date(value);

        if (birthDate > today) {
          return "Future date not allowed";
        }

        let age =
          today.getFullYear() -
          birthDate.getFullYear();

        const monthDiff =
          today.getMonth() -
          birthDate.getMonth();

        if (
          monthDiff < 0 ||
          (
            monthDiff === 0 &&
            today.getDate() <
            birthDate.getDate()
          )
        ) {
          age--;
        }

        if (age < 18) {
          return "Age must be at least 18";
        }

        return "";

      case "gender":

        if (!value) {
          return "Gender is required";
        }

        return "";

      case "pan":

        if (
          formData.country === "India" &&
          !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value)
        ) {
          return "PAN format: ABCDE1234F";
        }

        return "";

      case "address":

        if (!value.trim()) {
          return "Address is required";
        }

        if (
          value.trim().length < 5 ||
          value.trim().length > 120
        ) {
          return "Address must be 5-120 characters";
        }

        return "";

      case "state":

        if (!value) {
          return "State is required";
        }

        return "";

      case "city":

        if (!value.trim()) {
          return "City is required";
        }

        if (!/^[A-Za-z\s]+$/.test(value)) {
          return "Only alphabets allowed";
        }

        return "";

      case "username":

        if (!value.trim()) {
          return "Username required";
        }

        if (
          !/^[a-z0-9_]{6,20}$/.test(value)
        ) {
          return "6-20 chars, lowercase, digits, underscore only";
        }

        return "";

      case "password":

        if (!value) {
          return "Password required";
        }

        if (value.length < 8) {
          return "Minimum 8 characters";
        }

        if (!/[A-Z]/.test(value)) {
          return "Add uppercase letter";
        }

        if (!/[a-z]/.test(value)) {
          return "Add lowercase letter";
        }

        if (!/[0-9]/.test(value)) {
          return "Add number";
        }

        if (!/[@#$%&*!]/.test(value)) {
          return "Add special character";
        }

        if (/\s/.test(value)) {
          return "No spaces allowed";
        }

        return "";

      case "confirmPassword":

        if (!value) {
          return "Confirm password required";
        }

        if (value !== formData.password) {
          return "Passwords do not match";
        }

        return "";

      default:
        return "";
    }
  }

  // ---------------- HANDLE CHANGE ----------------

  function handleChange(e) {

    const { name, value } = e.target;

    let updatedData = {
      ...formData,
      [name]: value
    };

    // COUNTRY LINKED

    if (name === "country") {

      const selectedCountry =
        countries.find(
          (country) =>
            country.name === value
        );

      updatedData.countryCode =
        selectedCountry.code;

      updatedData.flag =
        selectedCountry.flag;

      // PAN only India

      if (value !== "India") {
        updatedData.pan = "";
      }
    }

    // PAN uppercase

    if (name === "pan") {

      updatedData.pan =
        value.toUpperCase();
    }

    // PHONE numbers only

    if (name === "phone") {

      if (!/^\d*$/.test(value)) {
        return;
      }
    }

    setFormData(updatedData);

    // Dynamic error remove

    setErrors({
      ...errors,
      [name]: validateField(
        name,
        updatedData[name]
      )
    });
  }

  // ---------------- COMMUNICATION ----------------

  function handleCommunication(option) {

    let updated;

    if (
      communication.includes(option)
    ) {

      updated = communication.filter(
        (item) => item !== option
      );
    }

    else {

      updated = [
        ...communication,
        option
      ];
    }

    setCommunication(updated);

    setErrors({
      ...errors,
      communication:
        updated.length === 0
          ? "Select at least one option"
          : ""
    });
  }

  // ---------------- TERMS ----------------

  function handleTerms(e) {

    setAcceptTerms(e.target.checked);

    setErrors({
      ...errors,
      acceptTerms:
        e.target.checked
          ? ""
          : "Accept Terms & Conditions"
    });
  }

  // ---------------- SUBMIT ----------------

  function handleSubmit(e) {

    e.preventDefault();

    let newErrors = {};

    Object.keys(formData).forEach((key) => {

      const error = validateField(
        key,
        formData[key]
      );

      if (error) {
        newErrors[key] = error;
      }
    });

    if (communication.length === 0) {

      newErrors.communication =
        "Select at least one option";
    }

    if (!acceptTerms) {

      newErrors.acceptTerms =
        "Accept Terms & Conditions";
    }

    setErrors(newErrors);

    if (
      Object.keys(newErrors).length === 0
    ) {

      setSuccess(
        "Form submitted successfully!"
      );

      console.log({
        ...formData,
        communication,
        acceptTerms
      });

      // RESET

      setFormData({
        name: "",
        email: "",
        country: "",
        countryCode: "",
        flag: "",
        phone: "",
        dob: "",
        gender: "",
        pan: "",
        address: "",
        state: "",
        city: "",
        username: "",
        password: "",
        confirmPassword: ""
      });

      setCommunication([]);

      setAcceptTerms(false);

      setErrors({});
    }

    else {

      setSuccess("");
    }
  }

  // ---------------- UI ----------------

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#eef2ff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px"
      }}
    >

      <form
        onSubmit={handleSubmit}
        style={{
          width: "460px",
          background: "white",
          padding: "30px",
          borderRadius: "16px",
          boxShadow:
            "0 0 20px rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
          gap: "14px"
        }}
      >

        <h2
          style={{
            textAlign: "center",
            color: "#2563eb"
          }}
        >
          Customer Onboarding
        </h2>

        {/* NAME */}

        <Input
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />

        {/* EMAIL */}

        <Input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />

        {/* COUNTRY */}

        <select
          name="country"
          value={formData.country}
          onChange={handleChange}
          style={inputStyle(errors.country)}
        >

          <option
            value=""
            disabled
            hidden
          >
            Select Country
          </option>

          {
            countries.map((country) => (

              <option
                key={country.name}
                value={country.name}
              >
                {country.flag} {country.name}
              </option>

            ))
          }

        </select>

        {
          errors.country &&
          <Error text={errors.country} />
        }

        {/* PHONE */}

        <div
          style={{
            display: "flex",
            border:
              errors.phone
                ? "2px solid red"
                : "1px solid #ccc",
            borderRadius: "8px",
            overflow: "hidden"
          }}
        >

          <div
            style={{
              padding: "12px",
              background: "#f3f4f6",
              fontWeight: "bold",
              borderRight:
                "1px solid #ccc",
              minWidth: "90px",
              textAlign: "center"
            }}
          >
            {
              formData.flag
            }
            {" "}
            {
              formData.countryCode ||
              "+__"
            }
          </div>

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            maxLength={10}
            value={formData.phone}
            onChange={handleChange}
            style={{
              flex: 1,
              padding: "12px",
              border: "none",
              outline: "none"
            }}
          />

        </div>

        {
          errors.phone &&
          <Error text={errors.phone} />
        }

        {/* DOB */}

        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          max={
            new Date()
              .toISOString()
              .split("T")[0]
          }
          style={inputStyle(errors.dob)}
        />

        {
          errors.dob &&
          <Error text={errors.dob} />
        }

        {/* GENDER RADIO */}

        <div>

          <label
            style={{
              fontWeight: "bold"
            }}
          >
            Gender
          </label>

          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "10px"
            }}
          >

            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={
                  formData.gender === "Male"
                }
                onChange={handleChange}
              />
              {" "}
              Male
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={
                  formData.gender === "Female"
                }
                onChange={handleChange}
              />
              {" "}
              Female
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="Other"
                checked={
                  formData.gender === "Other"
                }
                onChange={handleChange}
              />
              {" "}
              Other
            </label>

          </div>

        </div>

        {
          errors.gender &&
          <Error text={errors.gender} />
        }

        {/* PAN */}

        {
          formData.country === "India" && (

            <Input
              name="pan"
              placeholder="PAN Number"
              value={formData.pan}
              onChange={handleChange}
              error={errors.pan}
              maxLength={10}
            />

          )
        }

        {/* ADDRESS */}

        <textarea
          name="address"
          placeholder="Residential Address"
          value={formData.address}
          onChange={handleChange}
          style={{
            ...inputStyle(errors.address),
            minHeight: "80px",
            resize: "none"
          }}
        />

        {
          errors.address &&
          <Error text={errors.address} />
        }

        {/* STATE */}

        <select
          name="state"
          value={formData.state}
          onChange={handleChange}
          style={inputStyle(errors.state)}
        >

          <option
            value=""
            disabled
            hidden
          >
            Select State
          </option>

          {
            states.map((state) => (

              <option
                key={state}
                value={state}
              >
                {state}
              </option>

            ))
          }

        </select>

        {
          errors.state &&
          <Error text={errors.state} />
        }

        {/* CITY */}

        <Input
          name="city"
          placeholder="Enter City"
          value={formData.city}
          onChange={handleChange}
          error={errors.city}
        />

        {/* COMMUNICATION */}

        <div>

          <label
            style={{
              fontWeight: "bold"
            }}
          >
            Communication Preference
          </label>

          {
            communicationOptions.map(
              (option) => (

                <div
                  key={option}
                  style={{
                    marginTop: "8px"
                  }}
                >

                  <input
                    type="checkbox"
                    checked={
                      communication.includes(
                        option
                      )
                    }
                    onChange={() =>
                      handleCommunication(
                        option
                      )
                    }
                  />

                  <label
                    style={{
                      marginLeft: "8px"
                    }}
                  >
                    {option}
                  </label>

                </div>
              )
            )
          }

          {
            errors.communication &&
            <Error
              text={
                errors.communication
              }
            />
          }

        </div>

        {/* USERNAME */}

        <Input
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          error={errors.username}
        />

        {/* PASSWORD */}

        <PasswordField
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          visible={showPassword}
          toggle={() =>
            setShowPassword(
              !showPassword
            )
          }
          name="password"
        />

        {/* CONFIRM PASSWORD */}

        <PasswordField
          placeholder="Confirm Password"
          value={
            formData.confirmPassword
          }
          onChange={handleChange}
          error={
            errors.confirmPassword
          }
          visible={
            showConfirmPassword
          }
          toggle={() =>
            setShowConfirmPassword(
              !showConfirmPassword
            )
          }
          name="confirmPassword"
        />

        {/* TERMS */}

        <div>

          <input
            type="checkbox"
            checked={acceptTerms}
            onChange={handleTerms}
          />

          <label
            style={{
              marginLeft: "8px"
            }}
          >
            I accept Terms &
            Conditions
          </label>

          {
            errors.acceptTerms &&
            <Error
              text={
                errors.acceptTerms
              }
            />
          }

        </div>

        {/* BUTTON */}

        <button
          type="submit"
          style={{
            padding: "14px",
            border: "none",
            borderRadius: "10px",
            background: "#2563eb",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "15px"
          }}
        >
          Submit
        </button>

        {/* SUCCESS */}

        {
          success &&
          <p
            style={{
              color: "green",
              textAlign: "center",
              fontWeight: "bold"
            }}
          >
            {success}
          </p>
        }

      </form>
    </div>
  );
}

// ---------------- INPUT COMPONENT ----------------

function Input({
  error,
  ...props
}) {

  return (
    <>
      <input
        {...props}
        style={inputStyle(error)}
      />

      {
        error &&
        <Error text={error} />
      }
    </>
  );
}

// ---------------- PASSWORD COMPONENT ----------------

function PasswordField({
  placeholder,
  value,
  onChange,
  error,
  visible,
  toggle,
  name
}) {

  return (

    <div>

      <div
        style={{
          position: "relative"
        }}
      >

        <input
          type={
            visible
              ? "text"
              : "password"
          }

          placeholder={placeholder}

          value={value}

          name={name}

          onChange={onChange}

          style={{
            ...inputStyle(error),
            width: "100%"
          }}
        />

        <span
          onClick={toggle}
          style={{
            position: "absolute",
            top: "50%",
            right: "15px",
            transform:
              "translateY(-50%)",
            cursor: "pointer",
            color: "#555"
          }}
        >

          {
            visible
              ? <FaEyeSlash />
              : <FaEye />
          }

        </span>

      </div>

      {
        error &&
        <Error text={error} />
      }

    </div>
  );
}

// ---------------- ERROR COMPONENT ----------------

function Error({ text }) {

  return (
    <p
      style={{
        color: "red",
        fontSize: "13px",
        marginTop: "-8px"
      }}
    >
      {text}
    </p>
  );
}

// ---------------- INPUT STYLE ----------------

function inputStyle(error) {

  return {
    padding: "12px",
    borderRadius: "8px",
    border:
      error
        ? "2px solid red"
        : "1px solid #ccc",
    outline: "none",
    fontSize: "14px",
    width: "100%",
    boxSizing: "border-box"
  };
}

export default Form;