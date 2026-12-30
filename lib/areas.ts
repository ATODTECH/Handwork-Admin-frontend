/** Main towns and areas by state, with more detail for Lagos and Abuja. Suggestions only: others can be typed in */
const AREAS_BY_STATE: Record<string, readonly string[]> = {
  Abia: ["Aba", "Arochukwu", "Bende", "Ohafia", "Osisioma", "Umuahia"],
  Abuja: [
    "Abaji", "Apo", "Asokoro", "Bwari", "Central Area", "Dawaki", "Dei-Dei", "Durumi", "Dutse", "Gaduwa", "Galadimawa", "Garki",
    "Gudu", "Guzape", "Gwagwalada", "Gwarinpa", "Jabi", "Jahi", "Kado", "Karmo", "Karshi", "Karu", "Katampe", "Kaura", "Kubwa",
    "Kuje", "Kwali", "Life Camp", "Lokogoma", "Lugbe", "Mabushi", "Maitama", "Mpape", "Nyanya", "Utako", "Wuse", "Wuye", "Zuba",
  ],
  Adamawa: ["Ganye", "Jimeta", "Mubi", "Numan", "Yola"],
  "Akwa Ibom": ["Abak", "Eket", "Ikot Abasi", "Ikot Ekpene", "Oron", "Uyo"],
  Anambra: ["Awka", "Ekwulobia", "Ihiala", "Nnewi", "Ogidi", "Onitsha"],
  Bauchi: ["Azare", "Bauchi", "Jama'are", "Misau", "Ningi"],
  Bayelsa: ["Brass", "Nembe", "Ogbia", "Sagbama", "Yenagoa"],
  Benue: ["Gboko", "Katsina-Ala", "Makurdi", "Otukpo", "Vandeikya"],
  Borno: ["Bama", "Biu", "Dikwa", "Maiduguri", "Monguno"],
  "Cross River": ["Akamkpa", "Calabar", "Ikom", "Obudu", "Ogoja", "Ugep"],
  Delta: ["Abraka", "Agbor", "Asaba", "Effurun", "Ozoro", "Sapele", "Ughelli", "Warri"],
  Ebonyi: ["Abakaliki", "Afikpo", "Ezza", "Onueke"],
  Edo: ["Auchi", "Benin City", "Ekpoma", "Igarra", "Irrua", "Uromi"],
  Ekiti: ["Ado-Ekiti", "Ijero-Ekiti", "Ikere-Ekiti", "Ikole-Ekiti", "Oye-Ekiti"],
  Enugu: ["Abakpa", "Agbani", "Awgu", "Enugu", "Nsukka", "Oji River", "Udi"],
  Gombe: ["Billiri", "Dukku", "Gombe", "Kaltungo", "Kumo"],
  Imo: ["Mbaise", "Oguta", "Okigwe", "Orlu", "Owerri"],
  Jigawa: ["Birnin Kudu", "Dutse", "Gumel", "Hadejia", "Kazaure"],
  Kaduna: ["Barnawa", "Kachia", "Kaduna", "Kafanchan", "Kawo", "Sabon Tasha", "Zaria"],
  Kano: ["Bichi", "Fagge", "Gwarzo", "Kano", "Nassarawa", "Sabon Gari", "Wudil"],
  Katsina: ["Daura", "Dutsin-Ma", "Funtua", "Katsina", "Malumfashi"],
  Kebbi: ["Argungu", "Birnin Kebbi", "Jega", "Yauri", "Zuru"],
  Kogi: ["Ajaokuta", "Anyigba", "Idah", "Kabba", "Lokoja", "Okene"],
  Kwara: ["Ilorin", "Jebba", "Lafiagi", "Offa", "Omu-Aran"],
  Lagos: [
    "Abule Egba", "Agege", "Ajah", "Ajegunle", "Akoka", "Alaba", "Alagbado", "Alimosho", "Amuwo Odofin", "Anthony", "Apapa",
    "Badagry", "Bariga", "Berger", "Ebute Metta", "Egbeda", "Ejigbo", "Epe", "Festac", "Gbagada", "Ibeju-Lekki", "Idimu",
    "Igando", "Iju", "Ikeja", "Ikorodu", "Ikotun", "Ikoyi", "Ilupeju", "Ipaja", "Isolo", "Iyana Ipaja", "Ketu", "Kosofe",
    "Lagos Island", "Lekki", "Magodo", "Maryland", "Mile 2", "Mile 12", "Mushin", "Ogba", "Ogudu", "Ojo", "Ojodu", "Ojota",
    "Okota", "Oregun", "Oshodi", "Oworonshoki", "Palmgrove", "Satellite Town", "Shomolu", "Surulere", "Victoria Island", "Yaba",
  ],
  Nasarawa: ["Akwanga", "Karu", "Keffi", "Lafia", "Mararaba", "Masaka", "Nasarawa"],
  Niger: ["Bida", "Kontagora", "Minna", "New Bussa", "Suleja"],
  Ogun: ["Abeokuta", "Ado-Odo", "Agbara", "Ibafo", "Ifo", "Ijebu Ode", "Ilaro", "Mowe", "Sagamu", "Sango Ota"],
  Ondo: ["Akure", "Ikare", "Okitipupa", "Ondo", "Ore", "Owo"],
  Osun: ["Ede", "Ejigbo", "Ikirun", "Ile-Ife", "Ilesa", "Iwo", "Osogbo"],
  Oyo: ["Bodija", "Challenge", "Ibadan", "Iseyin", "Ogbomoso", "Oyo", "Saki", "Surulere"],
  Plateau: ["Barkin Ladi", "Bukuru", "Jos", "Pankshin", "Shendam"],
  Rivers: ["Ahoada", "Bonny", "Bori", "Eleme", "Obio-Akpor", "Omoku", "Oyigbo", "Port Harcourt"],
  Sokoto: ["Gwadabawa", "Illela", "Sokoto", "Tambuwal", "Wurno"],
  Taraba: ["Bali", "Gembu", "Jalingo", "Takum", "Wukari"],
  Yobe: ["Damaturu", "Gashua", "Geidam", "Nguru", "Potiskum"],
  Zamfara: ["Anka", "Gusau", "Kaura Namoda", "Talata Mafara"],
}

export const AREA_STATES = Object.keys(AREAS_BY_STATE)

/** A state's areas: the list above plus ones typed in for other marketers there */
export const areaOptions = (state: string, typedIn: readonly string[]) =>
  [...new Set([...(AREAS_BY_STATE[state] ?? []), ...typedIn])]
    .sort((a, b) => a.localeCompare(b))
    .map((area) => ({ value: area, label: area }))
