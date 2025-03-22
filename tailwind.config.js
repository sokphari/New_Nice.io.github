/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["*.htm",
            "./public/js/*.js"
  ],
  theme: {
    extend: {
       backgroundColor:{
        midcrl:[
          "rgb(244,245,244)"
    ],
    aftercrl:[
      "rgb(254,255,254)"
    ]
  },
  fontFamily:{
    popin:["Poppins", "sans-serif;"]
  }
},
  },
 
  plugins: [],
  
}

