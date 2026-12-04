/** @type {import('tailwindcss').Config} */
module.exports = {
  future: {
    // `hover:` só vale em dispositivos com mouse. Sem isso, no celular o
    // primeiro toque aplica o :hover e ele fica "grudado" até tocar em outro
    // lugar.
    hoverOnlyWhenSupported: true,
  },
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Colors used on thumbnails
        Vermelho: "#fb192a",
        Rosa: "#fd04e9",
        Azul: "#0800e9",
        Ciano: "#1df3f1",
        Verde: "#28e428",
        Amarelo: "#fef726",
      },
      transitionTimingFunction: {
        // Curvas fortes para interface: as do CSS (ease-out etc.) são fracas
        // demais e deixam a animação com cara de lenta
        "out-strong": "cubic-bezier(0.23, 1, 0.32, 1)",
        // Curva de gaveta no estilo iOS (do Ionic)
        drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};
