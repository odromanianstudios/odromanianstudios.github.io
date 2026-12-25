/* AICI schimbi jocurile și datele de contact.
   link   = pagina jocului; gol = butonul nu apare
   videos = trailere verticale; images = poze late 16:9; gallery = o fâșie cu capturi */
const SITE = {
  email: "odromanianstudios@gmail.com",
  social: { Instagram: "https://www.instagram.com/od.romanian.studios/" },
  projects: [
    {
      id: "deep-pockets", title: "Deep Pockets", color: "#1d130c", ink: "#fff3df",
      text: {
        ro: "Pornești fără niciun ban și ajungi milionar. Un joc pixel art despre minerit, negociere și afaceri.",
        en: "Start with nothing and become a millionaire. A pixel art game about mining, haggling and business."
      },
      points: {
        ro: ["Sapi după minereuri: cu cât cobori mai adânc, cu atât sunt mai rare.", "Negociezi la casa de amanet și te ferești de obiecte false sau furate.", "Creezi bijuterii în atelier și le livrezi clienților."],
        en: ["Dig for ores: the deeper you go, the rarer they get.", "Haggle at the pawn shop and watch out for fake or stolen goods.", "Craft jewellery in your workshop and deliver it to customers."]
      },
      status: { ro: "Disponibil în curând pe Google Play", en: "Coming soon to Google Play" },
      link: "", logo: "img/deep-banner.png",
      videos: [["video/deep-web.mp4", "img/deep-poster.jpg"]], gallery: "img/deep-gallery.jpg"
    },
    {
      id: "from-village-to-city", title: "From Village to City", color: "#1f4526", ink: "#f6f8e8",
      text: {
        ro: "Un simulator de viață în România, de la sat până la oraș, în care tu alegi cum trăiești.",
        en: "A life simulator set in Romania, from the village to the city, where you choose how to live."
      },
      points: {
        ro: ["Ai grijă de animale și de culturi, apoi îți pornești propria firmă.", "Dai proba de permis și conduci mașina, motocicleta sau ATV-ul.", "Mergi la nuntă cu lăutari și îți întemeiezi o familie.", "Treci prin toate cele patru anotimpuri."],
        en: ["Look after animals and crops, then start your own company.", "Pass your driving test and drive a car, a motorcycle or an ATV.", "Go to a wedding with a folk band and start a family.", "Live through all four seasons."]
      },
      status: { ro: "Disponibil în curând pe Google Play", en: "Coming soon to Google Play" },
      link: "", logo: "img/fvtc-logo.jpg",
      videos: [["video/fvtc1-web.mp4", "img/fvtc-poster.jpg"], ["video/fvtc2-web.mp4", "img/fvtc-poster-2.jpg"]], gallery: "img/fvtc-gallery.jpg"
    },
    {
      id: "candy-pets", title: "Candy Pets", color: "#ffb3da", ink: "#3d0f3f",
      text: {
        ro: "Deschizi ouă, strângi animăluțe și le trimiți să se lupte cu boșii, prin trei lumi de dulciuri.",
        en: "Hatch eggs, collect adorable pets and send them to fight bosses across three sweet lands."
      },
      status: { ro: "Pe Roblox", en: "On Roblox" },
      link: "https://www.roblox.com/games/131895447397949/Candy-Pets",
      images: ["img/candy-pets-3.png", "img/candy-pets-2.png", "img/candy-pets-1.png"]
    },
    {
      id: "transport-tycoon", title: "Transport Tycoon", color: "#1b2f86", ink: "#f2f5ff",
      text: {
        ro: "Îți construiești firma de transport cu camioane, trenuri și avioane. Angajezi șoferi și o iei de la capăt mai puternic.",
        en: "Build your delivery empire with trucks, trains and planes. Hire drivers, then rebirth and grow stronger."
      },
      status: { ro: "Pe Roblox", en: "On Roblox" },
      link: "https://www.roblox.com/games/111644729576447/Transport-Tycoon",
      images: ["img/transport-tycoon-3.png", "img/transport-tycoon-2.png", "img/transport-tycoon-1.png"]
    },
    {
      id: "gym-evolution", title: "Gym Evolution", color: "#5a1f70", ink: "#fff4ea",
      text: {
        ro: "Prinzi ritmul la fiecare repetare, crești în masă și concurezi la pozare, powerlifting și skandenberg.",
        en: "Time your reps, build mass and compete in posing, powerlifting and arm wrestling."
      },
      status: { ro: "Pe Roblox", en: "On Roblox" },
      link: "https://www.roblox.com/games/83613955216029/Gym-Evolution",
      images: ["img/gym-evolution-1.png", "img/gym-evolution-2.png", "img/gym-evolution-3.png"]
    }
  ]
};
