// ISO code and dial code for each country and territory. Names and flags are derived from the ISO code.
const DATA = "AF93 AL355 DZ213 AS1684 AD376 AO244 AI1264 AG1268 AR54 AM374 AW297 AU61 AT43 AZ994 BS1242 BH973 BD880 BB1246 BY375 BE32 BZ501 BJ229 BM1441 BT975 BO591 BA387 BW267 BR55 IO246 VG1284 BN673 BG359 BF226 BI257 KH855 CM237 CA1 CV238 KY1345 CF236 TD235 CL56 CN86 CO57 KM269 CG242 CD243 CK682 CR506 CI225 HR385 CU53 CW599 CY357 CZ420 DK45 DJ253 DM1767 DO1809 EC593 EG20 SV503 GQ240 ER291 EE372 SZ268 ET251 FK500 FO298 FJ679 FI358 FR33 GF594 PF689 GA241 GM220 GE995 DE49 GH233 GI350 GR30 GL299 GD1473 GP590 GU1671 GT502 GG44 GN224 GW245 GY592 HT509 HN504 HK852 HU36 IS354 IN91 ID62 IR98 IQ964 IE353 IM44 IL972 IT39 JM1876 JP81 JE44 JO962 KZ7 KE254 KI686 XK383 KW965 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 LU352 MO853 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MQ596 MR222 MU230 YT262 MX52 FM691 MD373 MC377 MN976 ME382 MS1664 MA212 MZ258 MM95 NA264 NR674 NP977 NL31 NC687 NZ64 NI505 NE227 NG234 NU683 NF672 KP850 MK389 MP1670 NO47 OM968 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PH63 PL48 PT351 PR1787 QA974 RE262 RO40 RU7 RW250 BL590 SH290 KN1869 LC1758 MF590 PM508 VC1784 WS685 SM378 ST239 SA966 SN221 RS381 SC248 SL232 SG65 SX1721 SK421 SI386 SB677 SO252 ZA27 KR82 SS211 ES34 LK94 SD249 SR597 SE46 CH41 SY963 TW886 TJ992 TZ255 TH66 TL670 TG228 TK690 TO676 TT1868 TN216 TR90 TM993 TC1649 TV688 VI1340 UG256 UA380 AE971 GB44 US1 UY598 UZ998 VU678 VA39 VE58 VN84 WF681 YE967 ZM260 ZW263";

// National number lengths for common countries. Everything else accepts 6 to 15 digits.
const LENGTHS: Record<string, [number, number]> = {
  IN: [10, 10], US: [10, 10], CA: [10, 10], GB: [10, 10], AE: [9, 9], AU: [9, 9], SA: [9, 9], FR: [9, 9], ES: [9, 9], NL: [9, 9],
  SG: [8, 8], HK: [8, 8], QA: [8, 8], KW: [8, 8], CN: [11, 11], BR: [10, 11], JP: [10, 11], DE: [7, 11], IT: [8, 11], PK: [10, 10],
  BD: [10, 10], LK: [9, 9], NP: [10, 10], ZA: [9, 9], NZ: [8, 10], MY: [9, 10], ID: [9, 12], PH: [10, 10], MX: [10, 10], RU: [10, 10], TR: [10, 10], NG: [10, 10], KE: [9, 9], EG: [10, 10],
};

const names = new Intl.DisplayNames(["en"], { type: "region" });

export const COUNTRIES = DATA.split(" ").map((entry) => {
  const iso = entry.slice(0, 2);
  const [min, max] = LENGTHS[iso] ?? [6, 15];
  return { iso, dial: `+${entry.slice(2)}`, name: names.of(iso) ?? iso, flag: String.fromCodePoint(...[...iso].map((c) => 127397 + c.charCodeAt(0))), min, max };
}).sort((a, b) => a.name.localeCompare(b.name));

export const DEFAULT_COUNTRY = "IN";
export const findCountry = (iso: string) => COUNTRIES.find((c) => c.iso === iso);

export function searchCountries(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return COUNTRIES;
  const digits = q.startsWith("+") ? q.slice(1) : q;
  const isCode = digits !== "" && !Number.isNaN(Number(digits));
  return COUNTRIES.filter((c) => (isCode ? c.dial.slice(1).startsWith(digits) : c.name.toLowerCase().includes(q)));
}
