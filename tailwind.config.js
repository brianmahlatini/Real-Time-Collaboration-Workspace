/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"] ,
  theme: {
    extend: {
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Space Grotesk", "sans-serif"]
      },
      colors: {
        ink: "#1b1d26",
        mist: "#f4f3ef",
        coral: "#f87171",
        ocean: "#0ea5a4",
        sunrise: "#f59e0b"
      },
      boxShadow: {
        soft: "0 20px 50px -30px rgba(27, 29, 38, 0.45)"
      }
    }
  },
  plugins: []
};
