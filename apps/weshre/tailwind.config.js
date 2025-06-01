/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        // Breakpoints standards (min-width)
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
        "3xl": "2050px",
        // Breakpoints max-width
        "max-3xl": { max: "2050px" },
        "max-2xl": { max: "1535px" },
        "max-xl": { max: "1279px" },
        "max-lg": { max: "1023px" },
        "max-md": { max: "767px" },
        "max-sm": { max: "639px" },
      },
      spacing: {
        0: "0",
        1: "1px",
        2: "2px",
        3: "3px",
        4: "4px",
        5: "5px",
        6: "6px",
        7: "7px",
        8: "8px",
        9: "9px",
        10: "10px",
        12: "12px",
        15: "15px",
        18: "18px",
        20: "20px",
        25: "25px",
        30: "30px",
        35: "35px",
        40: "40px",
        45: "45px",
        50: "50px",
        60: "60px",
        70: "70px",
        75: "75px",
        80: "80px",
        90: "90px",
        100: "100px",
        120: "120px",
        150: "150px",
        180: "180px",
        200: "200px",
        250: "250px",
        300: "300px",
        350: "350px",
        400: "400px",
        450: "450px",
        500: "500px",
      },
      letterSpacingPercentages: {
        "neg-8": -0.08, // -8%
        "neg-4": -0.04, // -4%
        "pos-8": 0.08, // +8%
      },
    },
    fontFamily: {
      montserrat: ["Montserrat", "sans serif"],
      fira: ["Fira Code", "monospace"],
    },
    fontSize: {
      100: "100px",
      95: "95px",
      90: "90px",
      85: "85px",
      80: "80px",
      75: "75px",
      70: "70px",
      65: "65px",
      60: "60px",
      55: "55px",
      50: "50px",
      45: "45px",
      40: "40px",
      36: "36px",
      35: "35px",
      34: "34px",
      32: "32px",
      30: "30px",
      28: "28px",
      26: "26px",
      25: "25px",
      24: "24px",
      22: "22px",
      20: "20px",
      19: "19px",
      18: "18px",
      17: "17px",
      16: "16px",
      15: "16px",
      14: "14px",
      13: "13px",
      12: "12px",
      11: "11px",
      10: "10px",
    },
    transitionTimingFunction: {
      "smooth-out": "cubic-bezier(.39, .575, .28, .995)",
      smooth: "cubic-bezier(.65, 0, .35, 1)",
      "smooth-slow": "cubic-bezier(.33,.14,.69,.84)",
      bounce: "cubic-bezier(0.17,0.67,0.3,1.33)",
    },
  },
  plugins: [
    function ({ addUtilities, theme, e }) {
      const fontSize = theme("fontSize");
      const percentages = theme("letterSpacingPercentages");

      const utilities = {};

      Object.entries(fontSize).forEach(([sizeKey, sizeValue]) => {
        const size = parseInt(sizeValue);

        Object.entries(percentages).forEach(([percentKey, percentValue]) => {
          const letterSpacingValue = `${Math.round(percentValue * size * 100) / 100}px`;

          utilities[`.tracking-${percentKey}-${sizeKey}`] = {
            "letter-spacing": letterSpacingValue,
          };
          utilities[`.text-${sizeKey}-${percentKey}`] = {
            "font-size": sizeValue,
            "letter-spacing": letterSpacingValue,
          };
        });
      });

      addUtilities(utilities);
    },

    function ({ matchUtilities, theme }) {
      const percentages = theme("letterSpacingPercentages");

      Object.entries(percentages).forEach(([percentKey, percentValue]) => {
        matchUtilities(
          {
            [`text-${percentKey}`]: (value) => {
              const sizeMatch = value.match(/(\d+)px/);
              if (!sizeMatch) return {};

              const size = parseInt(sizeMatch[1]);
              const letterSpacingValue = `${Math.round(percentValue * size * 100) / 100}px`;

              return {
                "font-size": value,
                "letter-spacing": letterSpacingValue,
              };
            },
          },
          { values: theme("fontSize") }
        );
      });
    },
  ],
};
