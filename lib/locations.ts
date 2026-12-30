/** HandWorkExpert only operates in Nigeria for now */
export const COUNTRY = "Nigeria"

/** The 36 states plus the FCT, as stored in `User.state` */
export const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta",
  "Ebonyi", "Edo", "Ekiti", "Enugu", "Federal Capital Territory", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano",
  "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau",
  "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
] as const

/** Offered when choosing the areas a marketer covers; others can be typed in */
export const LAGOS_AREAS = [
  "Abule Egba", "Agege", "Ajah", "Ajegunle", "Akoka", "Alaba", "Alagbado", "Alimosho", "Amuwo Odofin", "Anthony", "Apapa",
  "Badagry", "Bariga", "Berger", "Ebute Metta", "Egbeda", "Ejigbo", "Epe", "Festac", "Gbagada", "Ibeju-Lekki", "Idimu",
  "Igando", "Iju", "Ikeja", "Ikorodu", "Ikotun", "Ikoyi", "Ilupeju", "Ipaja", "Isolo", "Iyana Ipaja", "Ketu", "Kosofe",
  "Lagos Island", "Lekki", "Magodo", "Maryland", "Mile 2", "Mile 12", "Mushin", "Ogba", "Ogudu", "Ojo", "Ojodu", "Ojota",
  "Okota", "Oregun", "Oshodi", "Oworonshoki", "Palmgrove", "Satellite Town", "Shomolu", "Surulere", "Victoria Island", "Yaba",
]

/** "Ikeja, Lagos", or null when neither is set */
export const formatLocation = ({ city, state }: { city?: string | null, state?: string | null }) =>
  [city, state].filter(Boolean).join(", ") || null
