export interface Country {
  code: string;
  flag: string;
  name: string;
}

export const COUNTRIES: Country[] = [
  // Balkan / Prioritetne države
  { code: "+381", flag: "🇷🇸", name: "Srbija" },
  { code: "+387", flag: "🇧🇦", name: "Bosna i Hercegovina" },
  { code: "+382", flag: "🇲🇪", name: "Crna Gora" },
  { code: "+385", flag: "🇭🇷", name: "Hrvatska" },
  { code: "+389", flag: "🇲🇰", name: "Severna Makedonija" },
  { code: "+386", flag: "🇸🇮", name: "Slovenija" },

  // Ostatak sveta (možeš dodati koliko god želiš)
  { code: "+49", flag: "🇩🇪", name: "Nemačka" },
  { code: "+43", flag: "🇦🇹", name: "Austrija" },
  { code: "+41", flag: "🇨🇭", name: "Švajcarska" },
  { code: "+1", flag: "🇺🇸", name: "SAD" },
  { code: "+44", flag: "🇬🇧", name: "Ujedinjeno Kraljevstvo" },
  { code: "+33", flag: "🇫🇷", name: "Francuska" },
  { code: "+39", flag: "🇮🇹", name: "Italija" },
];