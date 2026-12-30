"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Eye, EyeOff, X } from "lucide-react";

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [authModal, setAuthModal] = useState<{
    title: string;
    message: string;
  } | null>(null);

  const isSignUp = mode === "signup";

  useEffect(() => {
    if (!authModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAuthModal(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [authModal]);

  const switchMode = (nextMode: "signin" | "signup") => {
    setMode(nextMode);
    setFeedback(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSignUp && password !== confirmPassword) {
      setFeedback("Passwords do not match. Please try again.");
      return;
    }
    setFeedback(null);
    const trimmedEmail = email.trim();
    setAuthModal(
      isSignUp
        ? {
            title: "Account created",
            message: `You are signed up as ${trimmedEmail}.`,
          }
        : {
            title: "Signed in",
            message: `You are signed in as ${trimmedEmail}.`,
          }
    );
  };

  return (
    <section className="py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-xl overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left side - Light brand illustration */}
          <div className="w-full md:w-1/2 bg-[#f5f9ff] flex items-center justify-center p-6 md:p-8">
            <div className="relative w-full max-w-md aspect-square">
              <Image
                src="/images/homepage/login-light.jpg"
                alt="Professionals completing verified skill assessments online"
                fill
                sizes="(max-width: 768px) 90vw, 440px"
                className="object-contain"
              />
            </div>
          </div>

          {/* Right side - Sign In / Sign Up Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">
              {/* Mode Toggle */}
              <div className="flex rounded-lg bg-[#002f68] p-1 mb-6">
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                    !isSignUp
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                    isSignUp
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-xl font-bold text-white mb-6">
                {isSignUp ? "Create your SkillKwiz account" : "Sign in to SkillKwiz"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {isSignUp && (
                  <div>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      required
                      className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                    />
                  </div>
                )}

                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                    className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                  />
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    className="w-full bg-gray-100 text-gray-800 p-3 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-800"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {isSignUp && (
                  <div>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm Password"
                      required
                      className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                    />
                  </div>
                )}

                {!isSignUp && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center text-white cursor-pointer">
                      <input type="checkbox" className="h-4 w-4 mr-2" />
                      Remember me
                    </label>
                    <a href="#" className="text-white hover:underline">
                      Forgot Password?
                    </a>
                  </div>
                )}

                {feedback && (
                  <p className="text-sm rounded-md bg-white/15 text-white px-3 py-2">
                    {feedback}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
                >
                  {isSignUp ? "Sign Up" : "Sign In"}
                </button>

                <p className="text-center text-sm text-white/90">
                  {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                  <button
                    type="button"
                    onClick={() => switchMode(isSignUp ? "signin" : "signup")}
                    className="font-semibold text-[#f6c648] hover:underline"
                  >
                    {isSignUp ? "Sign In" : "Sign Up"}
                  </button>
                </p>

                <div className="text-center text-white pt-1">
                  <p className="mb-3 text-sm text-white/80">
                    — Or {isSignUp ? "Sign up" : "Login"} with —
                  </p>
                  <div className="flex justify-center space-x-4">
                    <button
                      type="button"
                      aria-label={isSignUp ? "Sign up with Google" : "Sign in with Google"}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M21.805 10.023H12.2v3.955h5.524c-.238 1.275-.96 2.356-2.046 3.082v2.56h3.309c1.936-1.782 3.052-4.407 3.052-7.523 0-.705-.063-1.384-.234-2.074Z"
                          fill="#4285F4"
                        />
                        <path
                          d="M12.2 22c2.758 0 5.072-.914 6.762-2.48l-3.309-2.56c-.914.614-2.082.976-3.453.976-2.656 0-4.906-1.793-5.71-4.203H3.072v2.64C4.754 19.713 8.21 22 12.2 22Z"
                          fill="#34A853"
                        />
                        <path
                          d="M6.49 13.733a5.96 5.96 0 0 1 0-3.466v-2.64H3.072a9.997 9.997 0 0 0 0 8.746l3.418-2.64Z"
                          fill="#FBBC05"
                        />
                        <path
                          d="M12.2 6.064c1.5 0 2.848.516 3.906 1.528l2.93-2.93C17.266 3.012 14.953 2 12.2 2 8.21 2 4.754 4.287 3.072 7.627l3.418 2.64c.804-2.41 3.054-4.203 5.71-4.203Z"
                          fill="#EA4335"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label={isSignUp ? "Sign up with Apple" : "Sign in with Apple"}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M17.0532 12.5282C17.0699 14.0268 17.6762 15.4512 18.7212 16.4962C18.7678 16.5428 18.7911 16.6077 18.7857 16.6733C18.5987 17.6267 18.2697 18.5467 17.8122 19.3992C17.4222 20.1372 16.5372 21.0792 15.6392 21.0852C14.8042 21.0912 14.5022 20.6142 13.5372 20.6142C12.5722 20.6142 12.2342 21.0672 11.4522 21.0912C10.6042 21.1152 9.63221 20.0702 9.23421 19.3362C8.0022 17.3882 7.0252 13.7852 8.3042 11.3582C8.9342 10.1522 10.1042 9.3882 11.3642 9.3642C12.1762 9.3402 12.9342 9.8702 13.4582 9.8702C13.9822 9.8702 14.9232 9.2342 15.9192 9.3402C16.7372 9.3882 17.4702 9.7782 17.9822 10.4022C17.9941 10.4156 18.0026 10.4319 18.0069 10.4496C18.0112 10.4673 18.0111 10.4857 18.0067 10.5033C17.7647 11.1953 17.0622 12.0073 17.0532 12.5282Z"
                          fill="black"
                        />
                        <path
                          d="M15.0002 8.0002C15.0002 7.0722 14.6372 6.1802 14.0002 5.5372C13.3692 4.9002 12.4862 4.5312 11.5702 4.5002C11.5522 4.5002 11.5342 4.5092 11.5222 4.5212C11.5102 4.5332 11.5042 4.5512 11.5042 4.5692V4.5692C11.5042 5.4872 11.8672 6.3792 12.5042 7.0222C13.1352 7.6592 14.0182 8.0282 14.9342 8.0592C14.9522 8.0592 14.9702 8.0502 14.9822 8.0382C14.9942 8.0262 15.0002 8.0082 15.0002 7.9902V8.0002Z"
                          fill="black"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Sign In / Sign Up Success Popup Modal */}
      {authModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
          onClick={() => setAuthModal(null)}
        >
          <div
            className="relative bg-white text-gray-900 rounded-2xl shadow-2xl px-8 py-10 max-w-md w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setAuthModal(null)}
              aria-label="Close popup"
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex justify-center mb-4">
              <CheckCircle2 className="w-16 h-16 text-green-600 stroke-[2.2]" />
            </div>

            <h3
              id="auth-modal-title"
              className="text-2xl font-bold text-gray-900 mb-3"
            >
              {authModal.title}
            </h3>

            <p className="text-gray-600 text-base mb-7 break-words">
              {authModal.message}
            </p>

            <button
              type="button"
              onClick={() => setAuthModal(null)}
              className="bg-[#335f92] hover:bg-[#00418d] text-white font-medium px-8 py-2.5 rounded-md transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
