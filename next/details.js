/* ============================================================
   ALL WEDDING DETAILS LIVE HERE. This is the only file to edit.
   - gu = Gujarati text, en = English text.
   - Anything in [square brackets] is a placeholder to replace.
   - Keep the quote marks and commas as they are.
   ============================================================ */
window.WEDDING = {

  startLanguage: "gu",                    // "gu" or "en"

  groom:  { gu: "પાર્થ લાઠીયા", en: "Parth Lathiya" },
  bride:  { gu: "નિશા ગેડિયા",  en: "Nisha Gediya" },

  // Whose name comes first: "groom" or "bride"
  firstName: "groom",

  // Leave "" to hide the parents' line
  groomParents: { gu: "જયાબેન તથા લવજીભાઈ લાઠીયા", en: "Jayaben and Lavjibhai Lathiya" },
  brideParents: { gu: "મિનાલીબેન તથા ધીરુભાઈ ગેડિયા", en: "Minaliben and Dhirubhai Gediya" },

  // The two families page, one line per entry. Delete both to drop the page
  groomFamily: { title: { gu: "લાઠીયા પરિવાર", en: "Lathiya family" },
    names: { gu: ["જયાબેન તથા લવજીભાઈ", "ચિરાગ તથા ગોપી", "ટ્વિંકલ", "અર્નવી"], en: ["Jayaben and Lavjibhai", "Chirag and Gopi", "Twinkle", "Arnavi"] } },
  brideFamily: { title: { gu: "ગેડિયા પરિવાર", en: "Gediya family" },
    names: { gu: ["મિનાલીબેન તથા ધીરુભાઈ", "શુભમ"], en: ["Minaliben and Dhirubhai", "Shubham"] } },

  // The date as guests read it
  dateText: { gu: "રવિવાર, ૨૧ ફેબ્રુઆરી ૨૦૨૭", en: "Sunday, 21 February 2027" },

  // The same moment for the countdown clock, India time (Hasta Melap, 7:30 PM)
  countdownTo: "2027-02-21T19:30:00+05:30",

  // Functions, in the order guests see them. Delete a whole { ... } block to drop one.
  // scene picks the artwork: "randal", "haldi", "mehndi", "mandap", "garba", "jaan", "varmala", "wedding" or "ganesh".
  // Extra lines you can add to any function: dinner: { gu: "", en: "" }, dress: { gu: "", en: "" }
  events: [
    {
      scene: "randal",
      title: { gu: "રાંદલ તેડવા", en: "Randal Tedva" },
      date:  { gu: "સોમવાર, ૧૫ ફેબ્રુઆરી ૨૦૨૭", en: "Monday, 15 February 2027" },
      time:  { gu: "સવારે ૮:૦૦ વાગ્યે", en: "8:00 AM" },
      place: { gu: "પાર્થના ઘરે", en: "Parth’s home" },
      day:   { gu: "સોમવાર, ૧૫ ફેબ્રુઆરી", en: "Monday, 15 February" }
    },
    {
      scene: "haldi",
      title: { gu: "હળદી રસમ", en: "Haldi Rasam" },
      date:  { gu: "સોમવાર, ૧૫ ફેબ્રુઆરી ૨૦૨૭", en: "Monday, 15 February 2027" },
      time:  { gu: "બપોરે ૪:૦૦ વાગ્યે", en: "4:00 PM" },
      place: { gu: "પાર્થના ઘરે", en: "Parth’s home" },
      day:   { gu: "સોમવાર, ૧૫ ફેબ્રુઆરી", en: "Monday, 15 February" }
    },
    {
      scene: "mehndi",
      title: { gu: "મહેંદી રસમ", en: "Mehndi Rasam" },
      date:  { gu: "ગુરુવાર, ૧૮ ફેબ્રુઆરી ૨૦૨૭", en: "Thursday, 18 February 2027" },
      time:  { gu: "બપોરે ૪:૦૦ વાગ્યે", en: "4:00 PM" },
      place: { gu: "નિશાના ઘરે", en: "Nisha’s home" },
      day:   { gu: "ગુરુવાર, ૧૮ ફેબ્રુઆરી", en: "Thursday, 18 February" }
    },
    {
      scene: "mandap",
      title: { gu: "માંડવો", en: "Mandvo" },
      date:  { gu: "શનિવાર, ૨૦ ફેબ્રુઆરી ૨૦૨૭", en: "Saturday, 20 February 2027" },
      time:  { gu: "બપોરે ૨:૦૦ વાગ્યે", en: "2:00 PM" },
      place: { gu: "સિલ્વર ફાર્મ, સુરત", en: "Silver Farm, Surat" }
    },
    {
      scene: "garba",
      title: { gu: "રાસ ગરબા", en: "Raas Garba" },
      date:  { gu: "શનિવાર, ૨૦ ફેબ્રુઆરી ૨૦૨૭", en: "Saturday, 20 February 2027" },
      time:  { gu: "રાત્રે ૮:૦૦ વાગ્યે", en: "8:00 PM" },
      place: { gu: "સિલ્વર ફાર્મ, સુરત", en: "Silver Farm, Surat" },
      dinner: { gu: "સાંજે ૬:૦૦ વાગ્યે", en: "6:00 PM" }
    },
    {
      scene: "jaan",
      title: { gu: "જાન પ્રસ્થાન", en: "Jaan Prasthan" },
      date:  { gu: "રવિવાર, ૨૧ ફેબ્રુઆરી ૨૦૨૭", en: "Sunday, 21 February 2027" },
      time:  { gu: "બપોરે ૪:૦૦ વાગ્યે", en: "4:00 PM" },
      place: { gu: "કતારગામ, સુરત", en: "Katargam, Surat" }
    },
    {
      scene: "varmala",
      title: { gu: "વરમાળા", en: "Varmala" },
      date:  { gu: "રવિવાર, ૨૧ ફેબ્રુઆરી ૨૦૨૭", en: "Sunday, 21 February 2027" },
      time:  { gu: "સાંજે ૬:૩૦ વાગ્યે", en: "6:30 PM" },
      place: { gu: "સિલ્વર ફાર્મ, સુરત", en: "Silver Farm, Surat" },
      dinner: { gu: "સાંજે ૬:૩૦ થી ૯:૩૦", en: "6:30 to 9:30 PM" }
    },
    {
      scene: "wedding",
      title: { gu: "હસ્તમેળાપ", en: "Hasta Melap" },
      date:  { gu: "રવિવાર, ૨૧ ફેબ્રુઆરી ૨૦૨૭", en: "Sunday, 21 February 2027" },
      time:  { gu: "સાંજે ૭:૩૦ વાગ્યે", en: "7:30 PM" },
      place: { gu: "સિલ્વર ફાર્મ, સુરત", en: "Silver Farm, Surat" }
    }
  ],

  // The functions grouped into pages, like a kankotri. events lists the scene names from above.
  // show: the function whose picture opens the page. map: adds the map button.
  days: [
    { title: { gu: "માંગલિક પ્રસંગો", en: "The celebrations" }, events: ["randal", "haldi", "mehndi"], show: "haldi" },
    { title: { gu: "શનિવાર, ૨૦ ફેબ્રુઆરી", en: "Saturday, 20 February" }, place: { gu: "સિલ્વર ફાર્મ, કતારગામ, સુરત", en: "Silver Farm, Katargam, Surat" }, events: ["mandap", "garba"], show: "garba", map: true },
    { top: { gu: "શુભ લગ્ન", en: "The wedding day" }, title: { gu: "રવિવાર, ૨૧ ફેબ્રુઆરી", en: "Sunday, 21 February" }, place: { gu: "સિલ્વર ફાર્મ, કતારગામ, સુરત", en: "Silver Farm, Katargam, Surat" }, events: ["jaan", "varmala", "wedding"], show: "varmala", map: true }
  ],

  venue: {
    name:    { gu: "સિલ્વર ફાર્મ", en: "Silver Farm" },
    address: { gu: "કતારગામ, સુરત", en: "Katargam, Surat" },
    mapLink: "https://maps.app.goo.gl/NrsZv4ZwYZJVttnUA"                           // paste the Google Maps share link, the button appears by itself
  },

  // "Invited by" line at the end. Leave "" to hide it
  family: { gu: "લાઠીયા પરિવાર", en: "Lathiya family" },

  // Replies come here. Country code first, digits only, like 91 then the number. The button appears by itself
  whatsappNumber: "918401801471",           // Parth

  // One call button each
  contacts: [
    { name: { gu: "લવજીભાઈ", en: "Lavjibhai" }, number: "919879443685" },
    { name: { gu: "પાર્થ", en: "Parth" }, number: "918401801471" }
  ],

  // Cartoons of friends and family. scene: "couple", "family", "haldi", "mehndi", "garba" or "jaan".
  // Example line:  { picture: "art/ravi.webp", scene: "garba" },
  // Optional: name (shown when a guest taps the person), blink (same picture, eyes closed), tall (height in the garba circle),
  // at: [left-right on a phone, left-right on a computer, depth, height] to choose the exact spot.
  people: [
    { name: { gu: "લવજીભાઈ, પાર્થના પપ્પા", en: "Lavjibhai, Parth’s father" }, picture: "art/lavjibhai.webp", blink: "art/lavjibhai_blink.webp", scene: "family", at: [-1.9, -3.15, 0, 2.5] },
    { name: { gu: "જયાબેન, પાર્થના મમ્મી", en: "Jayaben, Parth’s mother" }, picture: "art/jayaben.webp", blink: "art/jayaben_blink.webp", scene: "family", at: [-1.4, -2.36, 0, 2.45] },
    { name: { gu: "ટ્વિંકલ, પાર્થની બહેન", en: "Twinkle, Parth’s sister" }, picture: "art/twinkle.webp", scene: "family", at: [-0.9, -1.56, 0, 2.56] },
    { name: { gu: "ચિરાગ, પાર્થના ભાઈ", en: "Chirag, Parth’s brother" }, picture: "art/chirag.webp", scene: "family", at: [-0.42, -0.76, 0, 2.62] },
    { name: { gu: "ગોપી, પાર્થના ભાભી", en: "Gopi, Parth’s sister-in-law" }, picture: "art/gopi.webp", blink: "art/gopi_blink.webp", scene: "family", at: [0.08, 0.02, 0, 2.5] },
    { name: { gu: "શુભમ, નિશાના ભાઈ", en: "Shubham, Nisha’s brother" }, picture: "art/shubham.webp", blink: "art/shubham_blink.webp", scene: "family", at: [0.86, 1.48, 0, 2.66] },
    { name: { gu: "મિનાલીબેન, નિશાના મમ્મી", en: "Minaliben, Nisha’s mother" }, picture: "art/minaliben.webp", blink: "art/minaliben_blink.webp", scene: "family", at: [1.4, 2.32, 0, 2.5] },
    { name: { gu: "ધીરુભાઈ, નિશાના પપ્પા", en: "Dhirubhai, Nisha’s father" }, picture: "art/dhirubhai.webp", blink: "art/dhirubhai_blink.webp", scene: "family", at: [1.9, 3.12, 0, 2.52] },
    { name: { gu: "અર્નવી, પાર્થની ભત્રીજી", en: "Arnavi, Parth’s niece" }, picture: "art/arnavi.webp", blink: "art/arnavi_blink.webp", scene: "family", at: [0.5, 0.8, -0.45, 1.55] },
    { name: { gu: "જયાબેન, પાર્થના મમ્મી", en: "Jayaben, Parth’s mother" }, picture: "art/jayaben.webp", blink: "art/jayaben_blink.webp", scene: "haldi", at: [-1.35, -2.2, 0, 2.7] },
    { name: { gu: "ગોપી, પાર્થના ભાભી", en: "Gopi, Parth’s sister-in-law" }, picture: "art/gopi.webp", blink: "art/gopi_blink.webp", scene: "haldi", at: [1.35, 2.2, 0, 2.75] },
    { name: { gu: "અર્નવી, પાર્થની ભત્રીજી", en: "Arnavi, Parth’s niece" }, picture: "art/arnavi.webp", blink: "art/arnavi_blink.webp", scene: "garba", at: [-1.4, -3.1, -0.5, 2] },
    { name: { gu: "લવજીભાઈ, પાર્થના પપ્પા", en: "Lavjibhai, Parth’s father" }, picture: "art/lavjibhai.webp", blink: "art/lavjibhai_blink.webp", scene: "jaan", at: [-1.6, -4.5, -0.5, 2.6] },
    { name: { gu: "ચિરાગ, પાર્થના ભાઈ", en: "Chirag, Parth’s brother" }, picture: "art/chirag.webp", scene: "jaan", at: [1.7, 4.9, -0.5, 2.65] }
  ],

  // Shows a small "try a guest name" box. Must be false on the real site.
  previewNameBox: false
};
