export interface Country {
  code: string;
  flag: string;
  name: string;
  maxLength: number;
  placeholder: string;
}

export const COUNTRIES: Country[] = [
  // Balkan
  { code: "+381", flag: "🇷🇸", name: "Srbija", maxLength: 9, placeholder: "60 123 4567" },
  { code: "+387", flag: "🇧🇦", name: "Bosna i Hercegovina", maxLength: 9, placeholder: "61 123 456" },
  { code: "+382", flag: "🇲🇪", name: "Crna Gora", maxLength: 8, placeholder: "67 123 456" },
  { code: "+385", flag: "🇭🇷", name: "Hrvatska", maxLength: 9, placeholder: "91 123 4567" },
  { code: "+389", flag: "🇲🇰", name: "Severna Makedonija", maxLength: 8, placeholder: "70 123 456" },
  { code: "+386", flag: "🇸🇮", name: "Slovenija", maxLength: 8, placeholder: "31 123 456" },

  // Ostatak sveta
  { code: "+49", flag: "🇩🇪", name: "Nemačka", maxLength: 11, placeholder: "151 12345678" },
  { code: "+43", flag: "🇦🇹", name: "Austrija", maxLength: 10, placeholder: "664 1234567" },
  { code: "+41", flag: "🇨🇭", name: "Švajcarska", maxLength: 9, placeholder: "79 123 45 67" },
  { code: "+1", flag: "🇺🇸", name: "SAD", maxLength: 10, placeholder: "202 555 0123" },
  { code: "+44", flag: "🇬🇧", name: "Ujedinjeno Kraljevstvo", maxLength: 10, placeholder: "7911 123456" },
  { code: "+33", flag: "🇫🇷", name: "Francuska", maxLength: 9, placeholder: "6 12 34 56 78" },
  { code: "+39", flag: "🇮🇹", name: "Italija", maxLength: 10, placeholder: "312 345 6789" },
];