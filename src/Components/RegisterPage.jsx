import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const countries = [
  "United States",
  "Switzerland",
  "United Kingdom",
  "Sweden",
  "Canada",
  "Iran",
  "Ghana",
  "Indonesia",
  "South Africa",
  "United Arab Emirates",
  "Germany",
  "Belgium",
  "India",
  "Pakistan",
  "Nigeria",
  "Oman",
  "Bahrain",
  "Cyprus",
];

const inputClasses =
  "mt-2 min-h-14 w-full rounded-lg border border-slate-700 bg-slate-800/80 px-4 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10";

function RegisterPage({ onRegister }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback("");

    const form = event.currentTarget;
    const formData = Object.fromEntries(new FormData(form).entries());

    if (formData.password !== formData.confirmPassword) {
      setFeedback("Your passwords do not match.");
      return;
    }

    if (!onRegister) {
      setFeedback(
        "The form is ready. Connect it to your account service to complete registration."
      );
      return;
    }

    delete formData.confirmPassword;

    try {
      setSubmitting(true);
      await onRegister(formData);
      setFeedback("Your account has been created.");
      form.reset();
    } catch {
      setFeedback("We couldn't create your account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-slate-950 text-slate-100 lg:grid-cols-[1.08fr_0.92fr]">
      {/* Image and brand panel */}
      <section className="relative isolate flex min-h-[380px] flex-col justify-between overflow-hidden bg-slate-800 p-7 sm:p-10 lg:min-h-screen lg:px-16 lg:py-12">
        <img
          src="https://plus.unsplash.com/premium_photo-1661351504318-02221954f4fd?w=600&auto=format&fit=crop&q=60"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 z-0 h-full w-full object-cover object-center opacity-80"
        />

        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-slate-950/35" />

        <a
          href="/"
          className="relative z-10 flex w-fit items-center gap-3"
          aria-label="Growth Assets Limited home"
        >
          {/* Growth Assets mark */}
          <span className="grid h-12 w-12 place-items-center rounded-xl border border-emerald-300/50 bg-slate-950/40 shadow-lg shadow-black/10">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
              className="h-8 w-8"
            >
              <path
                d="M7 39.5h34"
                stroke="#D7BD79"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M12 36V25m9 11V19m9 17V14"
                stroke="#55D6A5"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="m10 21 10-7 8 3 10-9"
                stroke="#E7CC82"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M31 8h7v7"
                stroke="#E7CC82"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <span className="flex flex-col">
            <span className="font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Growth <span className="italic text-emerald-300">Assets</span>
            </span>
            <span className="mt-0.5 text-[9px] font-medium tracking-[0.28em] text-white/65">
              LIMITED
            </span>
          </span>
        </a>

        <div className="relative z-10 max-w-xl py-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-emerald-300">
            INVEST WITH INTENTION
          </p>

          <h1 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight text-white sm:text-6xl xl:text-7xl">
            Your next chapter
            <br />
            in investing
            <br />
            <em className="font-normal text-emerald-300">starts here.</em>
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-white/80 sm:text-lg">
            Create your Growth Assets account and take the next step toward
            your financial goals.
          </p>
        </div>
      </section>

      {/* Registration form */}
      <section className="flex min-h-screen items-center justify-center bg-slate-900 px-6 py-12 sm:px-10 lg:px-14">
        <div className="w-full max-w-lg">
          <div className="mb-8 flex items-center gap-2 text-sm text-emerald-300">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-400/10">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path
                  d="m5 12 4 4L19 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Growth Assets Limited
          </div>

          <h2 className="font-serif text-4xl tracking-tight text-white sm:text-5xl">
            Create your account
          </h2>

          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Enter your details to get started.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <label className="block text-sm font-medium text-slate-200">
              Full name
              <input
                className={inputClasses}
                type="text"
                name="fullName"
                autoComplete="name"
                placeholder="Enter your full name"
                required
              />
            </label>

            <label className="block text-sm font-medium text-slate-200">
              Email address
              <input
                className={inputClasses}
                type="email"
                name="email"
                autoComplete="email"
                placeholder="name@example.com"
                required
              />
            </label>

            <label className="block text-sm font-medium text-slate-200">
              Password
              <span className="relative block">
                <input
                  className={`${inputClasses} pr-12`}
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="new-password"
                  placeholder="Create a password"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((shown) => !shown)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-emerald-300"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
              <span className="mt-2 block text-xs font-normal text-slate-500">
                Use at least 8 characters.
              </span>
            </label>

            <label className="block text-sm font-medium text-slate-200">
              Confirm password
              <span className="relative block">
                <input
                  className={`${inputClasses} pr-12`}
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((shown) => !shown)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-emerald-300"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </span>
            </label>

            <label className="block text-sm font-medium text-slate-200">
              Phone number
              <input
                className={inputClasses}
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="+1 (568) 000 000"
                required
              />
            </label>

            <label className="block text-sm font-medium text-slate-200">
              Country of residence
              <select
                className={`${inputClasses} appearance-none`}
                name="country"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Choose your country
                </option>
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-start gap-3 text-xs leading-5 text-slate-400">
              <input
                className="mt-1 h-4 w-4 shrink-0 accent-emerald-400"
                type="checkbox"
                name="agreeToTerms"
                required
              />
              <span>
                I agree to the{" "}
                <a
                  className="text-emerald-300 hover:underline"
                  href="/terms"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  className="text-emerald-300 hover:underline"
                  href="/privacy"
                >
                  Privacy Policy
                </a>
                .
              </span>
            </label>

            {feedback && (
              <p className="text-sm text-emerald-300" role="status">
                {feedback}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 min-h-14 rounded-lg bg-emerald-600 px-6 text-xs font-bold tracking-[0.14em] text-white transition hover:-translate-y-0.5 hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-950/20 disabled:cursor-wait disabled:opacity-70"
            >
              {submitting ? "CREATING ACCOUNT…" : "CREATE ACCOUNT"}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-400">
            Already have an account?{" "}
            <a
              href="/login"
              className="font-medium text-emerald-300 hover:underline"
            >
              Sign in
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}

export default RegisterPage;