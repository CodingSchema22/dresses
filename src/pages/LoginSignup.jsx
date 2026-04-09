const LoginSignup = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-[380px] bg-white p-6 sm:p-8 rounded-2xl shadow-md">

        {/* Title */}
        <h1 className="text-2xl font-semibold text-center mb-6">
          Sign Up
        </h1>

        {/* Inputs */}
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* Button */}
        <button className="w-full mt-5 py-2.5 rounded-lg bg-black text-white text-sm font-medium hover:bg-gray-900 transition">
          Continue
        </button>

        {/* Login Link */}
        <p className="text-sm text-gray-600 text-center mt-4">
          Already have an account?{" "}
          <span className="text-black font-medium cursor-pointer hover:underline">
            Login here
          </span>
        </p>

        {/* Terms */}
        <div className="flex items-start gap-2 mt-5 text-xs text-gray-500">
          <input type="checkbox" className="mt-1" />
          <p>
            By continuing, I agree to the terms of use & privacy policy.
          </p>
        </div>

      </div>
    </div>
  );
};

export default LoginSignup;