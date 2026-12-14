import type { CropCategory, LanguageCode } from '@/types'

export interface MandiRecord {
  state: string
  district: string
  market: string
  variety: string
  grade: string
  arrivalDate: string
  minPrice: number // Rs per Quintal (1 Quintal = 100 kg)
  maxPrice: number
  modalPrice: number
}

export interface CommodityData {
  id: string
  name: string
  nameLocal: Partial<Record<LanguageCode, string>>
  aliases: string[]
  category: CropCategory
  unit: 'kg'
  image: string
  msp?: number | null // Rs per Quintal
  agmarknet3DayPrices?: {
    aug30?: number
    aug29?: number
    aug28?: number
  }
  arrivals?: {
    aug30?: number
    aug29?: number
    aug28?: number
  }
  avgModalPerKg: number
  minPerKg: number
  maxPerKg: number
  primaryMandi?: string
  records: MandiRecord[]
}

export const AGMARKNET_COMMODITIES: CommodityData[] = [
  // ===================== FRUITS =====================
  {
    id: 'apple',
    name: 'Apple',
    nameLocal: { hi: 'सेब', mr: 'सफरचंद', ta: 'ஆப்பிள்', te: 'యాపిల్', gu: 'સફરજન', kn: 'ಸೇಬು' },
    aliases: ['apple', 'apples', 'seb', 'safarchand', 'seb ka bhav', 'safarchanda', 'safarchandacha', 'seb price'],
    category: 'fruits',
    unit: 'kg',
    image: '🍎',
    msp: null,
    avgModalPerKg: 165.0,
    minPerKg: 32.0,
    maxPerKg: 280.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 15000.0, maxPrice: 18000.0, modalPrice: 16500.0 },
      { state: 'Himachal Pradesh', district: 'Shimla', market: 'SMY Kharapather', variety: 'Royal Delicious', grade: 'Grade B', arrivalDate: '01/09/2026', minPrice: 15000.0, maxPrice: 22500.0, modalPrice: 19000.0 },
      { state: 'Jammu and Kashmir', district: 'Baramulla', market: 'Sopore (Nowpora) (F&V)', variety: 'Delicious', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 3200.0, maxPrice: 3200.0, modalPrice: 3200.0 },
      { state: 'Punjab', district: 'Hoshiarpur', market: 'Mukerian(Talwara) APMC', variety: 'Apple', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 4000.0, maxPrice: 8000.0, modalPrice: 6000.0 },
      { state: 'Punjab', district: 'Bhatinda', market: 'Bathinda APMC', variety: 'Kasmir/Shimla - II', grade: 'Grade B', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 26000.0, modalPrice: 15000.0 },
      { state: 'Uttar Pradesh', district: 'Mau', market: 'Kopaganj APMC', variety: 'Apple', grade: 'Grade B', arrivalDate: '01/09/2026', minPrice: 8999.0, maxPrice: 9100.0, modalPrice: 9000.0 },
      { state: 'Haryana', district: 'Mahendragarh-Narnaul', market: 'Narnaul APMC', variety: 'Apple', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 16000.0, modalPrice: 12000.0 },
      { state: 'Tamil Nadu', district: 'Krishnagiri', market: 'Hosur(Uzhavar Sandhai)', variety: 'American', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 26000.0, maxPrice: 28000.0, modalPrice: 27000.0 },
      { state: 'Tamil Nadu', district: 'Madurai', market: 'Palanganatham(Uzhavar Sandhai)', variety: 'American', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 20000.0, maxPrice: 27000.0, modalPrice: 23500.0 },
      { state: 'Tamil Nadu', district: 'Vellore', market: 'Katpadi (Uzhavar Sandhai)', variety: 'American', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 25000.0, maxPrice: 25000.0, modalPrice: 25000.0 },
      { state: 'Tamil Nadu', district: 'Coimbatore', market: 'Singanallur(Uzhavar Sandhai)', variety: 'American', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 27000.0, maxPrice: 28000.0, modalPrice: 27500.0 }
    ],
  },
  {
    id: 'banana',
    name: 'Banana',
    nameLocal: { hi: 'केला', mr: 'केळी', ta: 'வாழைப்பழம்', te: 'అరటిపండు', gu: 'કેળા', kn: 'ಬಾಳೆಹಣ್ಣು' },
    aliases: ['banana', 'bananas', 'kela', 'keli', 'kelicha', 'kele', 'raw banana', 'green banana', 'red banana'],
    category: 'fruits',
    unit: 'kg',
    image: '🍌',
    msp: null,
    avgModalPerKg: 50.0,
    minPerKg: 10.0,
    maxPerKg: 100.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 3000.0, maxPrice: 7000.0, modalPrice: 5000.0 },
      { state: 'Punjab', district: 'Hoshiarpur', market: 'Mukerian(Talwara) APMC', variety: 'Banana - Ripe', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 2800.0, maxPrice: 3600.0, modalPrice: 3200.0 },
      { state: 'Tamil Nadu', district: 'Krishnagiri', market: 'Hosur(Uzhavar Sandhai)', variety: 'Red Banana', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 9000.0, modalPrice: 8500.0 },
      { state: 'Kerala', district: 'Kollam', market: 'Anchal Market', variety: 'Red Banana', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 7300.0, maxPrice: 7300.0, modalPrice: 7300.0 },
      { state: 'Kerala', district: 'Kollam', market: 'Anchal Market', variety: 'Poovan', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 7600.0, maxPrice: 7600.0, modalPrice: 7600.0 },
      { state: 'Tamil Nadu', district: 'Thirunelveli', market: 'Palayamkottai(Uzhavar Sandhai)', variety: 'Red Banana', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 9000.0, maxPrice: 10000.0, modalPrice: 9500.0 },
      { state: 'Andhra Pradesh', district: 'Anakapally', market: 'Payakaraopeta APMC', variety: 'Karpura', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 1550.0, maxPrice: 1650.0, modalPrice: 1600.0 },
      { state: 'Tamil Nadu', district: 'Cuddalore', market: 'Viruthachalam(Uzhavar Sandhai)', variety: 'Besrai', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 4000.0, maxPrice: 7000.0, modalPrice: 5500.0 },
      { state: 'Gujarat', district: 'Anand', market: 'Khambhat APMC', variety: 'Amruthapani', grade: 'Large', arrivalDate: '01/09/2026', minPrice: 1800.0, maxPrice: 1900.0, modalPrice: 1800.0 }
    ],
  },
  {
    id: 'orange',
    name: 'Orange',
    nameLocal: { hi: 'संतरा', mr: 'संत्री', ta: 'ஆரஞ்சு', te: 'నారింజ', gu: 'નારંગી', kn: 'ಕಿತ್ತಳೆ' },
    aliases: ['orange', 'oranges', 'santra', 'santri', 'nagpur orange', 'darjeeling orange'],
    category: 'fruits',
    unit: 'kg',
    image: '🍊',
    msp: null,
    avgModalPerKg: 70.0,
    minPerKg: 50.0,
    maxPerKg: 180.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 7000.0, maxPrice: 7000.0, modalPrice: 7000.0 },
      { state: 'Tamil Nadu', district: 'Krishnagiri', market: 'Hosur(Uzhavar Sandhai)', variety: 'Darjeeling', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 16000.0, maxPrice: 18000.0, modalPrice: 17000.0 },
      { state: 'Tamil Nadu', district: 'Coimbatore', market: 'Vadavalli(Uzhavar Sandhai)', variety: 'Darjeeling', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 14000.0, modalPrice: 11000.0 },
      { state: 'Tamil Nadu', district: 'Madurai', market: 'Palanganatham(Uzhavar Sandhai)', variety: 'Darjeeling', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 14000.0, maxPrice: 16000.0, modalPrice: 15000.0 },
      { state: 'Haryana', district: 'Hissar', market: 'Hansi APMC', variety: 'Other', grade: 'Grade B', arrivalDate: '01/09/2026', minPrice: 10000.0, maxPrice: 12000.0, modalPrice: 11000.0 }
    ],
  },
  {
    "id": 'mango',
    name: 'Mango',
    nameLocal: { hi: 'आम', mr: 'आंबा', ta: 'மாம்பழம்', te: 'మామిడిపండు', gu: 'કેરી', kn: 'ಮಾವಿನಹಣ್ಣು' },
    aliases: ['mango', 'mangoes', 'aam', 'amba', 'ambyacha', 'safeda', 'neelam', 'alphonso', 'raw mango'],
    category: 'fruits',
    unit: 'kg',
    image: '🥭',
    msp: null,
    avgModalPerKg: 75.0,
    minPerKg: 24.0,
    maxPerKg: 180.0,
    primaryMandi: 'Thiruvarur / Madurai APMC',
    records: [
      { state: 'Tamil Nadu', district: 'Thirupur', market: 'Dharapuram(Uzhavar Sandhai)', variety: 'Neelam', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6000.0, maxPrice: 6000.0, modalPrice: 6000.0 },
      { state: 'Tamil Nadu', district: 'Nagercoil', market: 'Vadaseri APMC', variety: 'Safeda', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6500.0, maxPrice: 7000.0, modalPrice: 6750.0 },
      { state: 'Tamil Nadu', district: 'Thanjavur', market: 'Kumbakonam(Uzhavar Sandhai)', variety: 'Safeda', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 3000.0, maxPrice: 8000.0, modalPrice: 5500.0 },
      { state: 'Tamil Nadu', district: 'Thiruvarur', market: 'Mannargudi I(Uzhavar Sandhai)', variety: 'Safeda', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 16000.0, maxPrice: 18000.0, modalPrice: 17000.0 },
      { state: 'Kerala', district: 'Idukki', market: 'Munnar Market', variety: 'Mango - Raw-Ripe', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 7500.0, maxPrice: 7500.0, modalPrice: 7500.0 },
      { state: 'Tamil Nadu', district: 'Pudukkottai', market: 'Pudukottai(Uzhavar Sandhai)', variety: 'Mango - Raw-Ripe', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 14000.0, maxPrice: 15000.0, modalPrice: 14500.0 },
      { state: 'Andhra Pradesh', district: 'Anakapally', market: 'Payakaraopeta APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2400.0, maxPrice: 2500.0, modalPrice: 2450.0 }
    ],
  },
  {
    id: 'grape',
    name: 'Grapes',
    nameLocal: { hi: 'अंगूर', mr: 'द्राक्षे', ta: 'திராட்சை', te: 'ద్రాక్ష', gu: 'દ્રાક્ષ', kn: 'ದ್ರಾಕ್ಷಿ' },
    aliases: ['grape', 'grapes', 'angoor', 'draksh', 'draksha', 'annabesahai'],
    category: 'fruits',
    unit: 'kg',
    image: '🍇',
    msp: null,
    avgModalPerKg: 115.0,
    minPerKg: 80.0,
    maxPerKg: 160.0,
    primaryMandi: 'Nashik / Madurai APMC',
    records: [
      { state: 'Tamil Nadu', district: 'Madurai', market: 'Chokkikulam(Uzhavar Sandhai)', variety: 'Annabesahai', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 11000.0, maxPrice: 12000.0, modalPrice: 11500.0 },
      { state: 'Tamil Nadu', district: 'Thiruvannamalai', market: 'Tiruvannamalai(Uzhavar Sandhai)', variety: 'Annabesahai', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 10000.0, modalPrice: 9000.0 },
      { state: 'Tamil Nadu', district: 'Coimbatore', market: 'Vadavalli(Uzhavar Sandhai)', variety: 'Annabesahai', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 9000.0, maxPrice: 10000.0, modalPrice: 9500.0 },
      { state: 'Tamil Nadu', district: 'Krishnagiri', market: 'Hosur(Uzhavar Sandhai)', variety: 'Annabesahai', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 14000.0, maxPrice: 16000.0, modalPrice: 15000.0 },
      { state: 'Tamil Nadu', district: 'Madurai', market: 'Anna nagar(Uzhavar Sandhai)', variety: 'Annabesahai', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 10000.0, maxPrice: 10000.0, modalPrice: 10000.0 }
    ],
  },
  {
    id: 'pineapple',
    name: 'Pineapple',
    nameLocal: { hi: 'अनानास', mr: 'अननस', ta: 'அன்னாசி', te: 'అనాసపండు', gu: 'અનાનસ', kn: 'ಅನಾನಸ್' },
    aliases: ['pineapple', 'ananas', 'ananas price', 'pine apple'],
    category: 'fruits',
    unit: 'kg',
    image: '🍍',
    msp: null,
    avgModalPerKg: 65.0,
    minPerKg: 35.0,
    maxPerKg: 100.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 5000.0, maxPrice: 5000.0, modalPrice: 5000.0 },
      { state: 'Tamil Nadu', district: 'Madurai', market: 'Anna nagar(Uzhavar Sandhai)', variety: 'Pine Apple', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 8000.0, modalPrice: 8000.0 },
      { state: 'Tamil Nadu', district: 'Theni', market: 'Theni(Uzhavar Sandhai)', variety: 'Pine Apple', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 8000.0, modalPrice: 8000.0 },
      { state: 'Kerala', district: 'Kollam', market: 'Anchal Market', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6800.0, maxPrice: 6800.0, modalPrice: 6800.0 },
      { state: 'Haryana', district: 'Hissar', market: 'Hansi APMC', variety: 'Other', grade: 'Grade B', arrivalDate: '01/09/2026', minPrice: 5000.0, maxPrice: 7000.0, modalPrice: 6000.0 }
    ],
  },
  {
    id: 'pomegranate',
    name: 'Pomegranate',
    nameLocal: { hi: 'अनार', mr: 'डाळिंब', ta: 'மாதுளை', te: 'దానిమ్మ', gu: 'દાડમ', kn: 'ದಾಳಿಂಬೆ' },
    aliases: ['pomegranate', 'anar', 'dalimb', 'dalimbacha', 'pomogranate', 'anar price'],
    category: 'fruits',
    unit: 'kg',
    image: '🫐',
    msp: null,
    avgModalPerKg: 150.0,
    minPerKg: 50.0,
    maxPerKg: 250.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 10000.0, maxPrice: 12000.0, modalPrice: 11000.0 },
      { state: 'Tamil Nadu', district: 'Madurai', market: 'Anaiyur(Uzhavar Sandhai)', variety: 'Pomogranate', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 20000.0, maxPrice: 22000.0, modalPrice: 21000.0 },
      { state: 'Tamil Nadu', district: 'Theni', market: 'Theni(Uzhavar Sandhai)', variety: 'Pomogranate', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 16000.0, maxPrice: 22000.0, modalPrice: 19000.0 },
      { state: 'Tamil Nadu', district: 'Pudukkottai', market: 'Pudukottai(Uzhavar Sandhai)', variety: 'Pomogranate', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 24000.0, maxPrice: 25000.0, modalPrice: 24500.0 },
      { state: 'Punjab', district: 'Fazilka', market: 'Jalalabad APMC', variety: 'Other', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 16500.0, maxPrice: 16500.0, modalPrice: 16500.0 },
      { state: 'Haryana', district: 'Hissar', market: 'Hansi APMC', variety: 'Other', grade: 'Grade B', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 15000.0, modalPrice: 12000.0 }
    ],
  },
  {
    id: 'papaya',
    name: 'Papaya',
    nameLocal: { hi: 'पपीता', mr: 'पपई', ta: 'பப்பாளி', te: 'బొప్పాయి', gu: 'પપૈયું', kn: 'ಪಪ್ಪಾಯಿ' },
    aliases: ['papaya', 'papita', 'papai', 'papaia', 'raw papaya'],
    category: 'fruits',
    unit: 'kg',
    image: '🍈',
    msp: null,
    avgModalPerKg: 35.0,
    minPerKg: 10.0,
    maxPerKg: 60.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 2500.0, modalPrice: 2250.0 },
      { state: 'Andhra Pradesh', district: 'YSR Kadapa', market: 'Siddavatam APMC', variety: 'Papaya', grade: 'Grade B', arrivalDate: '01/09/2026', minPrice: 1300.0, maxPrice: 1500.0, modalPrice: 1400.0 },
      { state: 'Tamil Nadu', district: 'Villupuram', market: 'Gingee(Uzhavar Sandhai)', variety: 'Papaya', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 5000.0, maxPrice: 5000.0, modalPrice: 5000.0 },
      { state: 'Himachal Pradesh', district: 'Shimla', market: 'SMY Rohroo', variety: 'Other', grade: 'Grade B', arrivalDate: '01/09/2026', minPrice: 5800.0, maxPrice: 6000.0, modalPrice: 5900.0 },
      { state: 'Punjab', district: 'Gurdaspur', market: 'Dinanagar APMC', variety: 'Papaya', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 4000.0, maxPrice: 5000.0, modalPrice: 4500.0 }
    ],
  },
  {
    id: 'guava',
    name: 'Guava',
    nameLocal: { hi: 'अमरूद', mr: 'पेरू', ta: 'கொய்யா', te: 'జామపండు', gu: 'જામફળ', kn: 'ಸೀಬೆಹಣ್ಣು' },
    aliases: ['guava', 'amrood', 'amrud', 'peru', 'perucha'],
    category: 'fruits',
    unit: 'kg',
    image: '🍈',
    msp: null,
    avgModalPerKg: 55.0,
    minPerKg: 15.0,
    maxPerKg: 110.0,
    primaryMandi: 'Gingee / Udhagamandalam',
    records: [
      { state: 'Tamil Nadu', district: 'Villupuram', market: 'Gingee(Uzhavar Sandhai)', variety: 'Guava Allahabad', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6000.0, maxPrice: 6000.0, modalPrice: 6000.0 },
      { state: 'Tamil Nadu', district: 'The Nilgiris', market: 'Udhagamandalam', variety: 'Guava Allahabad', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 7000.0, maxPrice: 8000.0, modalPrice: 7500.0 },
      { state: 'Haryana', district: 'Mahendragarh-Narnaul', market: 'Narnaul APMC', variety: 'Guava', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 3000.0, modalPrice: 2500.0 },
      { state: 'Punjab', district: 'Fazilka', market: 'Jalalabad APMC', variety: 'Guava', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 2800.0, maxPrice: 3000.0, modalPrice: 2900.0 },
      { state: 'Himachal Pradesh', district: 'Shimla', market: 'SMY Rohroo', variety: 'Guava', grade: 'Grade B', arrivalDate: '01/09/2026', minPrice: 10000.0, maxPrice: 11000.0, modalPrice: 10500.0 }
    ],
  },
  {
    id: 'custard_apple',
    name: 'Custard Apple (Sitaphal / Sharifa)',
    nameLocal: { hi: 'सीताफल / शरीफा', mr: 'सीताफळ', ta: 'சீத்தாப்பழம்', te: 'సీతాఫలం', gu: 'સીતાફળ', kn: 'ಸೀತಾಫಲ' },
    aliases: ['custard apple', 'sitaphal', 'seetapal', 'sharifa', 'sitaphalacha'],
    category: 'fruits',
    unit: 'kg',
    image: '🍈',
    msp: null,
    avgModalPerKg: 60.0,
    minPerKg: 35.0,
    maxPerKg: 80.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6000.0, maxPrice: 6000.0, modalPrice: 6000.0 },
      { state: 'Tamil Nadu', district: 'Theni', market: 'Theni(Uzhavar Sandhai)', variety: 'Custard Apple(Sharifa)', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 8000.0, modalPrice: 8000.0 },
      { state: 'Tamil Nadu', district: 'Vellore', market: 'Gudiyatham(Uzhavar Sandhai)', variety: 'Custard Apple(Sharifa)', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 4500.0, maxPrice: 4500.0, modalPrice: 4500.0 },
      { state: 'Tamil Nadu', district: 'Madurai', market: 'Chokkikulam(Uzhavar Sandhai)', variety: 'Custard Apple(Sharifa)', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 5500.0, maxPrice: 6000.0, modalPrice: 5750.0 }
    ],
  },
  {
    id: 'sweet_lime',
    name: 'Mousambi (Sweet Lime)',
    nameLocal: { hi: 'मौसंबी', mr: 'मोसंबी', ta: 'சாத்துக்குடி', te: 'బత్తాయి', gu: 'મોસંબી', kn: 'ಮೋಸಂಬಿ' },
    aliases: ['mousambi', 'sweet lime', 'mosambi', 'musambi', 'mosambicha'],
    category: 'fruits',
    unit: 'kg',
    image: '🍊',
    msp: null,
    avgModalPerKg: 37.5,
    minPerKg: 7.0,
    maxPerKg: 100.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 3000.0, maxPrice: 3500.0, modalPrice: 3250.0 },
      { state: 'Tamil Nadu', district: 'Vellore', market: 'Katpadi (Uzhavar Sandhai)', variety: 'Mousambi', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 10000.0, maxPrice: 10000.0, modalPrice: 10000.0 },
      { state: 'Tamil Nadu', district: 'Madurai', market: 'Palanganatham', variety: 'Mousambi', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6500.0, maxPrice: 7000.0, modalPrice: 6750.0 },
      { state: 'Punjab', district: 'Bhatinda', market: 'Bathinda APMC', variety: 'Mousambi', grade: 'Grade B', arrivalDate: '01/09/2026', minPrice: 6000.0, maxPrice: 8000.0, modalPrice: 7000.0 },
      { state: 'Himachal Pradesh', district: 'Kangra', market: 'SMY Baijnath', variety: 'Mousambi', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 6000.0, maxPrice: 6200.0, modalPrice: 6000.0 }
    ],
  },
  {
    id: 'lemon',
    name: 'Lemon / Lime (Nimbu)',
    nameLocal: { hi: 'नींबू', mr: 'लिंबू', ta: 'எலுமிச்சை', te: 'నిమ్మకాయ', gu: 'લીંબુ', kn: 'ನಿಂಬೆಹಣ್ಣು' },
    aliases: ['lemon', 'lime', 'nimbu', 'limbu', 'limbucha'],
    category: 'fruits',
    unit: 'kg',
    image: '🍋',
    msp: null,
    avgModalPerKg: 120.0,
    minPerKg: 20.0,
    maxPerKg: 255.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6000.0, maxPrice: 7000.0, modalPrice: 6500.0 },
      { state: 'Tamil Nadu', district: 'Tuticorin', market: 'Kovilpatti(Uzhavar Sandhai)', variety: 'Lime', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 13000.0, maxPrice: 14000.0, modalPrice: 13500.0 },
      { state: 'Tamil Nadu', district: 'Thirupur', market: 'Dharapuram', variety: 'Lemon', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 25500.0, maxPrice: 25500.0, modalPrice: 25500.0 },
      { state: 'Tamil Nadu', district: 'Dharmapuri', market: 'Dharmapuri', variety: 'Lemon', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 22500.0, maxPrice: 23500.0, modalPrice: 23000.0 },
      { state: 'Punjab', district: 'Gurdaspur', market: 'Dinanagar APMC', variety: 'Lemon', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 6000.0, maxPrice: 7000.0, modalPrice: 6500.0 }
    ],
  },
  {
    id: 'watermelon',
    name: 'Watermelon (Tarbooj)',
    nameLocal: { hi: 'तरबूज', mr: 'कलिंगड', ta: 'தர்பூசணி', te: 'పుచ్చకాయ', gu: 'તરબૂચ', kn: 'ಕಲ್ಲಂಗಡಿ' },
    aliases: ['watermelon', 'tarbooj', 'kalingad', 'tarbuj', 'water melon'],
    category: 'fruits',
    unit: 'kg',
    image: '🍉',
    msp: null,
    avgModalPerKg: 22.5,
    minPerKg: 8.0,
    maxPerKg: 30.0,
    primaryMandi: 'Jalalabad / Salem APMC',
    records: [
      { state: 'Punjab', district: 'Fazilka', market: 'Jalalabad APMC', variety: 'Water Melon', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 3000.0, maxPrice: 3000.0, modalPrice: 3000.0 },
      { state: 'Tamil Nadu', district: 'Salem', market: 'Vazhapadi', variety: 'Water Melon', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 2000.0, modalPrice: 2000.0 },
      { state: 'Tamil Nadu', district: 'Krishnagiri', market: 'Hosur', variety: 'Water Melon', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 2500.0, modalPrice: 2250.0 }
    ],
  },

  // ===================== VEGETABLES =====================
  {
    id: 'tomato',
    name: 'Tomato',
    nameLocal: { hi: 'टमाटर', mr: 'टोमॅटो', ta: 'தக்காளி', te: 'టమోటా', gu: 'ટામેટાં', kn: 'ಟೊಮೆಟೊ' },
    aliases: ['tomato', 'tomatoes', 'tamatar', 'tomato bhav', 'tomato price', 'tamatarcha', 'tamatarke'],
    category: 'vegetables',
    unit: 'kg',
    image: '🍅',
    msp: null,
    agmarknet3DayPrices: { aug30: 1704.61, aug29: 1578.32, aug28: 1820.90 },
    arrivals: { aug30: 12289.30, aug29: 10256.85, aug28: 4677.55 },
    avgModalPerKg: 28.0,
    minPerKg: 5.0,
    maxPerKg: 40.0,
    primaryMandi: 'Lasalgaon / Nashik APMC',
    records: [
      { state: 'Maharashtra', district: 'Nashik', market: 'Lasalgaon APMC', variety: 'Local', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 2600.0, maxPrice: 3400.0, modalPrice: 2900.0 },
      { state: 'Maharashtra', district: 'Nashik', market: 'Nashik APMC', variety: 'Local', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2400.0, maxPrice: 3200.0, modalPrice: 2800.0 },
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Local', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 1000.0, maxPrice: 1200.0, modalPrice: 1100.0 },
      { state: 'Maharashtra', district: 'Ratnagiri', market: 'Ratnagiri (Nachane) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 500.0, maxPrice: 1400.0, modalPrice: 1000.0 },
      { state: 'Punjab', district: 'Amritsar', market: 'Rayya APMC', variety: 'Other', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 712.0, maxPrice: 712.0, modalPrice: 712.0 },
      { state: 'Kerala', district: 'Idukki', market: 'Munnar Market', variety: 'Other', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 4000.0, maxPrice: 4000.0, modalPrice: 4000.0 },
      { state: 'West Bengal', district: 'Darjeeling', market: 'Darjeeling APMC', variety: 'Other', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 3600.0, maxPrice: 3800.0, modalPrice: 3700.0 },
      { state: 'Bihar', district: 'Madhubani', market: 'Madhubani APMC', variety: 'Tomato', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 3800.0, maxPrice: 4000.0, modalPrice: 3900.0 },
      { state: 'Andhra Pradesh', district: 'Chittor', market: 'Kuppam APMC', variety: 'Tomato', grade: 'Grade C', arrivalDate: '01/09/2026', minPrice: 900.0, maxPrice: 1212.0, modalPrice: 1212.0 },
      { state: 'Haryana', district: 'Mahendragarh-Narnaul', market: 'Narnaul APMC', variety: 'Tomato', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 3000.0, modalPrice: 2500.0 }
    ],
  },
  {
    id: 'onion',
    name: 'Onion',
    nameLocal: { hi: 'प्याज', mr: 'कांदा', ta: 'வெங்காயம்', te: 'ఉల్లిపాయ', gu: 'ડુંગળી', kn: 'ಈರುಳ್ಳಿ' },
    aliases: ['onion', 'onions', 'pyaz', 'kanda', 'kandya', 'kandyacha', 'pyaz price'],
    category: 'vegetables',
    unit: 'kg',
    image: '🧅',
    msp: null,
    agmarknet3DayPrices: { aug30: 2761.12, aug29: 3262.14, aug28: 3346.69 },
    arrivals: { aug30: 6553.75, aug29: 10746.78, aug28: 4308.36 },
    avgModalPerKg: 35.0,
    minPerKg: 12.0,
    maxPerKg: 77.0,
    primaryMandi: 'Lasalgaon / Nashik APMC',
    records: [
      { state: 'Maharashtra', district: 'Nashik', market: 'Lasalgaon APMC', variety: 'Local', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 1700.0, maxPrice: 2400.0, modalPrice: 2100.0 },
      { state: 'Maharashtra', district: 'Nashik', market: 'Nashik APMC', variety: 'Local', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 1600.0, maxPrice: 2200.0, modalPrice: 1900.0 },
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Local', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 1200.0, maxPrice: 2500.0, modalPrice: 1850.0 },
      { state: 'Bihar', district: 'East Champaran', market: 'Raxaul APMC', variety: '1st Sort', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 4200.0, maxPrice: 4400.0, modalPrice: 4300.0 },
      { state: 'Tamil Nadu', district: 'Krishnagiri', market: 'Hosur(Uzhavar Sandhai)', variety: 'Bellary', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 5000.0, maxPrice: 6000.0, modalPrice: 5500.0 },
      { state: 'Kerala', district: 'Idukki', market: 'Munnar Market', variety: 'Small', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 7700.0, maxPrice: 7700.0, modalPrice: 7700.0 },
      { state: 'Madhya Pradesh', district: 'Khandwa', market: 'Khandwa APMC', variety: 'Local', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 1400.0, maxPrice: 3800.0, modalPrice: 3000.0 },
      { state: 'Uttarakhand', district: 'Haridwar', market: 'Manglaur APMC', variety: 'Other', grade: 'Large', arrivalDate: '01/09/2026', minPrice: 1500.0, maxPrice: 2200.0, modalPrice: 2000.0 },
      { state: 'Rajasthan', district: 'Hanumangarh', market: 'Sangriya APMC', variety: 'Onion', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2400.0, maxPrice: 3800.0, modalPrice: 3100.0 }
    ],
  },
  {
    id: 'potato',
    name: 'Potato',
    nameLocal: { hi: 'आलू', mr: 'बटाटा', ta: 'உருளைக்கிழங்கு', te: 'బంగాళాదుంప', gu: 'બટાકા', kn: 'ಆಲೂಗಡ್ಡೆ' },
    aliases: ['potato', 'potatoes', 'aloo', 'batata', 'batatyacha', 'aloo price', 'batata bhav'],
    category: 'vegetables',
    unit: 'kg',
    image: '🥔',
    msp: null,
    agmarknet3DayPrices: { aug30: 640.19, aug29: 695.69, aug28: 645.32 },
    arrivals: { aug30: 21604.86, aug29: 24786.72, aug28: 19015.68 },
    avgModalPerKg: 12.0,
    minPerKg: 2.5,
    maxPerKg: 70.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Local', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 1000.0, maxPrice: 1200.0, modalPrice: 1100.0 },
      { state: 'Tamil Nadu', district: 'Ariyalur', market: 'Ariyalur(Uzhavar Sandhai)', variety: 'Red Nanital', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 3500.0, maxPrice: 4000.0, modalPrice: 3750.0 },
      { state: 'Punjab', district: 'Mohali', market: 'Lalru APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 800.0, maxPrice: 800.0, modalPrice: 800.0 },
      { state: 'Punjab', district: 'Ludhiana', market: 'Doraha APMC', variety: 'Desi', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 250.0, maxPrice: 700.0, modalPrice: 500.0 },
      { state: 'West Bengal', district: 'Darjeeling', market: 'Siliguri APMC', variety: 'Jyoti', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 620.0, maxPrice: 650.0, modalPrice: 640.0 },
      { state: 'Tripura', district: 'North Tripura', market: 'Dasda APMC', variety: 'Other', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 1400.0, maxPrice: 1500.0, modalPrice: 1450.0 },
      { state: 'Rajasthan', district: 'Rajsamand', market: 'Rajsamand APMC', variety: 'Potato', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 1000.0, maxPrice: 1200.0, modalPrice: 1100.0 },
      { state: 'Telangana', district: 'Warangal', market: 'Warangal APMC', variety: 'Potato', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 1500.0, maxPrice: 2000.0, modalPrice: 1750.0 }
    ],
  },
  {
    id: 'garlic',
    name: 'Garlic',
    nameLocal: { hi: 'लहसुन', mr: 'लसूण', ta: 'பூண்டு', te: 'వెల్లుల్లి', gu: 'લસણ', kn: 'ಬೆಳ್ಳುಳ್ಳಿ' },
    aliases: ['garlic', 'lahsun', 'lasun', 'lasunacha', 'lahsan', 'garlic price'],
    category: 'vegetables',
    unit: 'kg',
    image: '🧄',
    msp: null,
    avgModalPerKg: 210.0,
    minPerKg: 84.0,
    maxPerKg: 310.0,
    primaryMandi: 'Pune(Moshi) APMC / Salem',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 9000.0, maxPrice: 9000.0, modalPrice: 9000.0 },
      { state: 'Punjab', district: 'Ludhiana', market: 'Doraha APMC', variety: 'Average', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 10000.0, maxPrice: 13000.0, modalPrice: 12500.0 },
      { state: 'Madhya Pradesh', district: 'Neemuch', market: 'Manasa APMC', variety: 'Garlic', grade: 'Non-FAQ', arrivalDate: '01/09/2026', minPrice: 8400.0, maxPrice: 8400.0, modalPrice: 8400.0 },
      { state: 'Punjab', district: 'Bhatinda', market: 'Bathinda APMC', variety: 'Other', grade: 'Grade Range-1', arrivalDate: '01/09/2026', minPrice: 10000.0, maxPrice: 11000.0, modalPrice: 10000.0 },
      { state: 'Tamil Nadu', district: 'Salem', market: 'Thathakapatti(Uzhavar Sandhai)', variety: 'Garlic', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 25000.0, maxPrice: 28000.0, modalPrice: 26500.0 },
      { state: 'Tamil Nadu', district: 'Krishnagiri', market: 'Denkanikottai(Uzhavar Sandhai)', variety: 'Garlic', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 22000.0, maxPrice: 24000.0, modalPrice: 23000.0 },
      { state: 'Haryana', district: 'Hissar', market: 'Hansi APMC', variety: 'Other', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 10000.0, maxPrice: 20000.0, modalPrice: 15000.0 }
    ],
  },
  {
    id: 'ginger',
    name: 'Ginger (Adrak)',
    nameLocal: { hi: 'अदरक', mr: 'आले', ta: 'இஞ்சி', te: 'అల్లం', gu: 'આદું', kn: 'ಶುಂಠಿ' },
    aliases: ['ginger', 'adrak', 'aale', 'ale', 'alyacha', 'green ginger', 'dry ginger', 'adrak price'],
    category: 'vegetables',
    unit: 'kg',
    image: '🫚',
    msp: null,
    avgModalPerKg: 155.0,
    minPerKg: 60.0,
    maxPerKg: 280.0,
    primaryMandi: 'Pune(Moshi) APMC / Ratnagiri',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6000.0, maxPrice: 7000.0, modalPrice: 6500.0 },
      { state: 'Maharashtra', district: 'Ratnagiri', market: 'Ratnagiri (Nachane) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 10000.0, maxPrice: 15000.0, modalPrice: 13000.0 },
      { state: 'Himachal Pradesh', district: 'Kangra', market: 'SMY Baijnath', variety: 'Green Ginger', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 10000.0, modalPrice: 8500.0 },
      { state: 'Gujarat', district: 'Amreli', market: 'Damnagar APMC', variety: 'Green Ginger', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 7000.0, maxPrice: 7000.0, modalPrice: 7000.0 },
      { state: 'Tamil Nadu', district: 'Dharmapuri', market: 'Palacode', variety: 'Green Ginger', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 21500.0, maxPrice: 22000.0, modalPrice: 21750.0 },
      { state: 'Tamil Nadu', district: 'Pudukkottai', market: 'Pudukottai', variety: 'Green Ginger', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 24000.0, maxPrice: 28000.0, modalPrice: 26000.0 }
    ],
  },
  {
    id: 'green_chilli',
    name: 'Green Chilli',
    nameLocal: { hi: 'हरी मिर्च', mr: 'हिरवी मिरची', ta: 'பச்சை மிளகாய்', te: 'పచ్చి మిరపకాయలు', gu: 'લીલા મરચાં', kn: 'ಹಸಿ ಮೆಣಸಿನಕಾಯಿ' },
    aliases: ['green chilli', 'green chili', 'chilli', 'chili', 'mirchi', 'hirvi mirchi', 'hari mirch', 'mirch'],
    category: 'vegetables',
    unit: 'kg',
    image: '🌶️',
    msp: null,
    avgModalPerKg: 45.0,
    minPerKg: 9.0,
    maxPerKg: 60.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 3000.0, maxPrice: 3000.0, modalPrice: 3000.0 },
      { state: 'Maharashtra', district: 'Ratnagiri', market: 'Ratnagiri (Nachane) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 4000.0, modalPrice: 3000.0 },
      { state: 'Kerala', district: 'Ernakulam', market: 'Piravam Market', variety: 'Green Chilly', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6500.0, maxPrice: 8000.0, modalPrice: 7500.0 },
      { state: 'Odisha', district: 'Mayurbhanja', market: 'Narasinghpur APMC', variety: 'Green Chilly', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6000.0, maxPrice: 8000.0, modalPrice: 7000.0 },
      { state: 'Uttarakhand', district: 'Haridwar', market: 'Manglaur APMC', variety: 'Green Chilly', grade: 'Large', arrivalDate: '01/09/2026', minPrice: 1600.0, maxPrice: 2400.0, modalPrice: 2000.0 },
      { state: 'Nagaland', district: 'Wokha', market: 'Baghty APMC', variety: 'Green Chilly', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 7500.0, maxPrice: 8300.0, modalPrice: 8000.0 }
    ],
  },
  {
    id: 'brinjal',
    name: 'Brinjal (Baingan)',
    nameLocal: { hi: 'बैंगन', mr: 'वांगी', ta: 'கத்தரிக்காய்', te: 'వంకాయ', gu: 'રીંગણ', kn: 'ಬದನೆಕಾಯಿ' },
    aliases: ['brinjal', 'baingan', 'vangi', 'eggplant', 'vangi bhav', 'baingan price'],
    category: 'vegetables',
    unit: 'kg',
    image: '🍆',
    msp: null,
    avgModalPerKg: 35.0,
    minPerKg: 3.0,
    maxPerKg: 120.0,
    primaryMandi: 'Pune(Moshi) APMC / Ratnagiri',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 3000.0, modalPrice: 2500.0 },
      { state: 'Maharashtra', district: 'Ratnagiri', market: 'Ratnagiri (Nachane) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 1000.0, maxPrice: 2500.0, modalPrice: 1500.0 },
      { state: 'Uttar Pradesh', district: 'Mau', market: 'Kopaganj APMC', variety: 'Brinjal', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 1450.0, maxPrice: 1500.0, modalPrice: 1480.0 },
      { state: 'Himachal Pradesh', district: 'Kangra', market: 'SMY Baijnath', variety: 'Brinjal', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 2400.0, maxPrice: 2900.0, modalPrice: 2800.0 },
      { state: 'Odisha', district: 'Sambalpur', market: 'Rairakhol APMC', variety: 'Brinjal', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 4500.0, maxPrice: 5000.0, modalPrice: 4800.0 },
      { state: 'Telangana', district: 'Warangal', market: 'Warangal APMC', variety: 'Brinjal', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 1500.0, maxPrice: 2000.0, modalPrice: 1750.0 }
    ],
  },
  {
    id: 'cauliflower',
    name: 'Cauliflower',
    nameLocal: { hi: 'फूलगोभी', mr: 'फ्लॉवर', ta: 'காலிஃபிளவர்', te: 'క్యాలీఫ్లవర్', gu: 'ફ્લાવર', kn: 'ಹೂಕೋಸು' },
    aliases: ['cauliflower', 'phool gobhi', 'flower', 'gobhi', 'gobi'],
    category: 'vegetables',
    unit: 'kg',
    image: '🥦',
    msp: null,
    avgModalPerKg: 35.0,
    minPerKg: 5.0,
    maxPerKg: 95.0,
    primaryMandi: 'Pune(Moshi) APMC / Ratnagiri',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 1000.0, maxPrice: 1500.0, modalPrice: 1250.0 },
      { state: 'Maharashtra', district: 'Ratnagiri', market: 'Ratnagiri (Nachane) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 3000.0, maxPrice: 4000.0, modalPrice: 3500.0 },
      { state: 'Bihar', district: 'Muzaffarpur', market: 'Bhagwanpur Mandi APMC', variety: 'African Sarson', grade: 'Grade B', arrivalDate: '01/09/2026', minPrice: 6500.0, maxPrice: 6500.0, modalPrice: 6500.0 },
      { state: 'Punjab', district: 'Hoshiarpur', market: 'Mukerian(Talwara) APMC', variety: 'Cauliflower', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 4000.0, maxPrice: 4800.0, modalPrice: 4400.0 },
      { state: 'Himachal Pradesh', district: 'Shimla', market: 'SMY Rohroo', variety: 'Cauliflower', grade: 'Grade B', arrivalDate: '01/09/2026', minPrice: 5000.0, maxPrice: 6000.0, modalPrice: 5500.0 },
      { state: 'Uttar Pradesh', district: 'Khiri', market: 'Maigalganj APMC', variety: 'Cauliflower', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 1440.0, maxPrice: 1480.0, modalPrice: 1460.0 }
    ],
  },
  {
    id: 'cabbage',
    name: 'Cabbage',
    nameLocal: { hi: 'पत्तागोभी', mr: 'कोबी', ta: 'முட்டைக்கோஸ்', te: 'క్యాబేజీ', gu: 'કોબીજ', kn: 'ಎಲೆಕೋಸು' },
    aliases: ['cabbage', 'patta gobhi', 'kobi', 'bandh gobhi'],
    category: 'vegetables',
    unit: 'kg',
    image: '🥬',
    msp: null,
    avgModalPerKg: 30.0,
    minPerKg: 8.0,
    maxPerKg: 62.0,
    primaryMandi: 'Pune(Moshi) APMC / Ratnagiri',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 800.0, maxPrice: 1000.0, modalPrice: 900.0 },
      { state: 'Maharashtra', district: 'Ratnagiri', market: 'Ratnagiri (Nachane) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 1000.0, maxPrice: 1300.0, modalPrice: 1100.0 },
      { state: 'Kerala', district: 'Alappuzha', market: 'Harippad Market', variety: 'Cabbage', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 5000.0, maxPrice: 5500.0, modalPrice: 5000.0 },
      { state: 'Himachal Pradesh', district: 'Kangra', market: 'SMY Baijnath', variety: 'Cabbage', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 2500.0, maxPrice: 3000.0, modalPrice: 2800.0 },
      { state: 'Uttar Pradesh', district: 'Khiri', market: 'Maigalganj APMC', variety: 'Cabbage', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 900.0, maxPrice: 930.0, modalPrice: 915.0 },
      { state: 'Kerala', district: 'Kollam', market: 'Anchal Market', variety: 'Cabbage', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 6200.0, maxPrice: 6200.0, modalPrice: 6200.0 }
    ],
  },
  {
    id: 'carrot',
    name: 'Carrot',
    nameLocal: { hi: 'गाजर', mr: 'गाजर', ta: 'கேரட்', te: 'క్యారెట్', gu: 'ગાજર', kn: 'ಕ್ಯಾರೆಟ್' },
    aliases: ['carrot', 'gajar', 'gajracha', 'gajar price'],
    category: 'vegetables',
    unit: 'kg',
    image: '🥕',
    msp: null,
    avgModalPerKg: 65.0,
    minPerKg: 12.8,
    maxPerKg: 95.0,
    primaryMandi: 'Pune(Moshi) APMC / Ratnagiri',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 2500.0, modalPrice: 2250.0 },
      { state: 'Maharashtra', district: 'Ratnagiri', market: 'Ratnagiri (Nachane) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 3000.0, maxPrice: 4500.0, modalPrice: 3500.0 },
      { state: 'Kerala', district: 'Alappuzha', market: 'Harippad Market', variety: 'Other', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 8500.0, modalPrice: 8000.0 },
      { state: 'Tamil Nadu', district: 'Dharmapuri', market: 'Pennagaram(Uzhavar Sandhai)', variety: 'Pusakesar', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 7500.0, maxPrice: 8000.0, modalPrice: 7750.0 },
      { state: 'Tamil Nadu', district: 'Nagapattinam', market: 'Mayiladuthurai(Uzhavar Sandhai)', variety: 'Pusakesar', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 9000.0, modalPrice: 8500.0 }
    ],
  },
  {
    id: 'beetroot',
    name: 'Beetroot',
    nameLocal: { hi: 'चुकंदर', mr: 'बीट', ta: 'பீட்ரூட்', te: 'బీట్‌రూట్', gu: 'બીટ', kn: 'ಬೀಟ್ರೂಟ್' },
    aliases: ['beetroot', 'beet', 'chukandar', 'chukander'],
    category: 'vegetables',
    unit: 'kg',
    image: '🟣',
    msp: null,
    avgModalPerKg: 55.0,
    minPerKg: 12.0,
    maxPerKg: 100.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 3000.0, modalPrice: 2500.0 },
      { state: 'Kerala', district: 'Kozhikode', market: 'Kallachi Market', variety: 'Beetroot', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 4800.0, maxPrice: 5200.0, modalPrice: 5000.0 },
      { state: 'Kerala', district: 'Ernakulam', market: 'Piravam Market', variety: 'Beetroot', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 7500.0, maxPrice: 9000.0, modalPrice: 8500.0 },
      { state: 'Tamil Nadu', district: 'Salem', market: 'Hasthampatti(Uzhavar Sandhai)', variety: 'Beetroot', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6000.0, maxPrice: 7000.0, modalPrice: 6500.0 }
    ],
  },
  {
    id: 'bhindi',
    name: 'Bhindi (Ladies Finger)',
    nameLocal: { hi: 'भिंडी', mr: 'भेंडी', ta: 'வெண்டைக்காய்', te: 'బెండకాయ', gu: 'ભીંડા', kn: 'ಬೆಂಡೆಕಾಯಿ' },
    aliases: ['bhindi', 'ladies finger', 'okra', 'bhendi', 'lady finger', 'bhindi price'],
    category: 'vegetables',
    unit: 'kg',
    image: '🌱',
    msp: null,
    avgModalPerKg: 32.5,
    minPerKg: 3.8,
    maxPerKg: 75.0,
    primaryMandi: 'Pune(Moshi) APMC / Ratnagiri',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 1000.0, maxPrice: 1500.0, modalPrice: 1250.0 },
      { state: 'Maharashtra', district: 'Ratnagiri', market: 'Ratnagiri (Nachane) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 3500.0, modalPrice: 3000.0 },
      { state: 'Punjab', district: 'Amritsar', market: 'Rayya APMC', variety: 'Bhindi', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 692.0, maxPrice: 692.0, modalPrice: 692.0 },
      { state: 'Kerala', district: 'Kottayam', market: 'Pala Market', variety: 'Bhindi', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 4900.0, maxPrice: 5600.0, modalPrice: 5200.0 },
      { state: 'Bihar', district: 'Madhubani', market: 'Madhubani APMC', variety: 'Bhindi', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 900.0, maxPrice: 1100.0, modalPrice: 1000.0 },
      { state: 'Kerala', district: 'Ernakulam', market: 'Piravam Market', variety: 'Bhindi', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6500.0, maxPrice: 7500.0, modalPrice: 7000.0 }
    ],
  },
  {
    id: 'bottle_gourd',
    name: 'Bottle Gourd (Lauki / Dudhi)',
    nameLocal: { hi: 'लौकी / घिया', mr: 'दुधी भोपळा', ta: 'சுரைக்காய்', te: 'సొరకాయ', gu: 'દૂધી', kn: 'ಸೋರೆಕಾಯಿ' },
    aliases: ['bottle gourd', 'lauki', 'dudhi', 'ghia', 'dudhi bhopla', 'doodhi'],
    category: 'vegetables',
    unit: 'kg',
    image: '🥒',
    msp: null,
    avgModalPerKg: 22.5,
    minPerKg: 4.0,
    maxPerKg: 40.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 3000.0, modalPrice: 2500.0 },
      { state: 'Punjab', district: 'Hoshiarpur', market: 'Mukerian(Talwara) APMC', variety: 'Bottle Gourd', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 1400.0, maxPrice: 2000.0, modalPrice: 1700.0 },
      { state: 'Gujarat', district: 'Amreli', market: 'Damnagar APMC', variety: 'Bottle Gourd', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 4000.0, maxPrice: 4000.0, modalPrice: 4000.0 },
      { state: 'Telangana', district: 'Ranga Reddy', market: 'Vanasthalipuram,RBZ', variety: 'Bottle Gourd', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 900.0, maxPrice: 900.0, modalPrice: 900.0 },
      { state: 'Uttarakhand', district: 'Haridwar', market: 'Manglaur APMC', variety: 'Other', grade: 'Large', arrivalDate: '01/09/2026', minPrice: 400.0, maxPrice: 600.0, modalPrice: 500.0 }
    ],
  },
  {
    id: 'bitter_gourd',
    name: 'Bitter Gourd (Karela)',
    nameLocal: { hi: 'करेला', mr: 'कारले', ta: 'பாகற்காய்', te: 'కాకరకాయ', gu: 'કારેલા', kn: 'ಹಾಗಲಕಾಯಿ' },
    aliases: ['bitter gourd', 'karela', 'karle', 'karla', 'karela price'],
    category: 'vegetables',
    unit: 'kg',
    image: '🥒',
    msp: null,
    avgModalPerKg: 45.0,
    minPerKg: 6.5,
    maxPerKg: 110.0,
    primaryMandi: 'Pune(Moshi) APMC / Ratnagiri',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 3000.0, maxPrice: 4000.0, modalPrice: 3500.0 },
      { state: 'Maharashtra', district: 'Ratnagiri', market: 'Ratnagiri (Nachane) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 1000.0, maxPrice: 2000.0, modalPrice: 1500.0 },
      { state: 'Kerala', district: 'Kottayam', market: 'Pala Market', variety: 'Bitter Gourd', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 7500.0, maxPrice: 11000.0, modalPrice: 8500.0 },
      { state: 'Uttarakhand', district: 'Haridwar', market: 'Roorkee APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 650.0, maxPrice: 850.0, modalPrice: 750.0 },
      { state: 'Kerala', district: 'Kannur', market: 'Kannur Market', variety: 'Bitter Gourd', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 5300.0, maxPrice: 5900.0, modalPrice: 5600.0 }
    ],
  },
  {
    id: 'pumpkin',
    name: 'Pumpkin (Kaddu / Bhopla)',
    nameLocal: { hi: 'कद्दू', mr: 'लाल भोपळा', ta: 'பூசணிக்காய்', te: 'గుమ్మడికాయ', gu: 'કોળું', kn: 'ಕುಂಬಳಕಾಯಿ' },
    aliases: ['pumpkin', 'kaddu', 'bhopla', 'lal bhopla', 'sweet pumpkin', 'kumhra'],
    category: 'vegetables',
    unit: 'kg',
    image: '🎃',
    msp: null,
    avgModalPerKg: 20.0,
    minPerKg: 6.0,
    maxPerKg: 38.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 2000.0, modalPrice: 2000.0 },
      { state: 'Uttar Pradesh', district: 'Khiri', market: 'Maigalganj APMC', variety: 'Pumpkin', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 660.0, maxPrice: 700.0, modalPrice: 680.0 },
      { state: 'Punjab', district: 'Kapurthala', market: 'Bhulath APMC', variety: 'Pumpkin', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 750.0, maxPrice: 800.0, modalPrice: 800.0 },
      { state: 'Himachal Pradesh', district: 'Kangra', market: 'SMY Baijnath', variety: 'Pumpkin', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 2400.0, maxPrice: 2600.0, modalPrice: 2500.0 },
      { state: 'Tamil Nadu', district: 'Namakkal', market: 'Kumarapalayam', variety: 'Pumpkin', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2600.0, maxPrice: 3000.0, modalPrice: 2800.0 }
    ],
  },
  {
    id: 'coriander',
    name: 'Coriander Leaves (Dhaniya)',
    nameLocal: { hi: 'धनिया पत्ता', mr: 'कोथिंबीर', ta: 'கொத்தமல்லி', te: 'కొత్తిమీర', gu: 'ધાણા', kn: 'ಕೊತ್ತಂಬರಿ' },
    aliases: ['coriander', 'dhaniya', 'kothimbir', 'kothmir', 'kothambir', 'coriander leaves'],
    category: 'vegetables',
    unit: 'kg',
    image: '🌿',
    msp: null,
    avgModalPerKg: 40.0,
    minPerKg: 5.0,
    maxPerKg: 300.0,
    primaryMandi: 'Pune(Moshi) APMC / Salem',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 5.0, maxPrice: 6.0, modalPrice: 6.0 },
      { state: 'Tamil Nadu', district: 'Salem', market: 'Athur(Uzhavar Sandhai)', variety: 'I Sort', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 1500.0, maxPrice: 2000.0, modalPrice: 1750.0 },
      { state: 'Tamil Nadu', district: 'Dharmapuri', market: 'Pennagaram', variety: 'I Sort', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 5500.0, maxPrice: 6000.0, modalPrice: 5750.0 },
      { state: 'Haryana', district: 'Mahendragarh-Narnaul', market: 'Narnaul APMC', variety: 'Coriander', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 10000.0, modalPrice: 10000.0 },
      { state: 'Tamil Nadu', district: 'Namakkal', market: 'Kumarapalayam', variety: 'I Sort', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 7500.0, maxPrice: 8500.0, modalPrice: 8000.0 }
    ],
  },
  {
    id: 'methi',
    name: 'Methi Leaves (Fenugreek)',
    nameLocal: { hi: 'मेथी', mr: 'मेथी', ta: 'வெந்தயக்கீரை', te: 'మెంతికూర', gu: 'મેથી', kn: 'ಮೆಂತ್ಯೆ' },
    aliases: ['methi', 'fenugreek', 'methi leaves', 'methichi'],
    category: 'vegetables',
    unit: 'kg',
    image: '🌿',
    msp: null,
    avgModalPerKg: 30.0,
    minPerKg: 10.0,
    maxPerKg: 40.0,
    primaryMandi: 'Pune(Moshi) APMC / Anand',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 10.0, maxPrice: 10.0, modalPrice: 10.0 },
      { state: 'Gujarat', district: 'Anand', market: 'Khambhat APMC', variety: 'Methi', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 4000.0, modalPrice: 3000.0 }
    ],
  },
  {
    id: 'spinach',
    name: 'Spinach (Palak)',
    nameLocal: { hi: 'पालक', mr: 'पालक', ta: 'பசலைக்கீரை', te: 'పాలకూర', gu: 'પાલક', kn: 'ಪಾಲಕ್' },
    aliases: ['spinach', 'palak', 'paalak', 'palakcha', 'palak price'],
    category: 'vegetables',
    unit: 'kg',
    image: '🥬',
    msp: null,
    avgModalPerKg: 25.0,
    minPerKg: 10.0,
    maxPerKg: 35.0,
    primaryMandi: 'Pune(Moshi) APMC / Hansi',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 10.0, maxPrice: 10.0, modalPrice: 10.0 },
      { state: 'Haryana', district: 'Hissar', market: 'Hansi APMC', variety: 'Other', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 3000.0, maxPrice: 3500.0, modalPrice: 3250.0 },
      { state: 'Haryana', district: 'Mahendragarh-Narnaul', market: 'Narnaul APMC', variety: 'Spinach', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 2000.0, maxPrice: 2500.0, modalPrice: 2500.0 },
      { state: 'Punjab', district: 'Jalandhar', market: 'Mehatpur APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2300.0, maxPrice: 2500.0, modalPrice: 2400.0 }
    ],
  },
  {
    id: 'mushrooms',
    name: 'Mushrooms (Khumb)',
    nameLocal: { hi: 'मशरूम', mr: 'अळंबी / मशरूम', ta: 'காளான்', te: 'పుట్టగొడుగులు', gu: 'મશરૂમ', kn: 'ಅಣಬೆ' },
    aliases: ['mushroom', 'mushrooms', 'khumb', 'alambi', 'mashrooms'],
    category: 'vegetables',
    unit: 'kg',
    image: '🍄',
    msp: null,
    avgModalPerKg: 225.0,
    minPerKg: 133.0,
    maxPerKg: 400.0,
    primaryMandi: 'Madurai / Dharmapuri',
    records: [
      { state: 'Tamil Nadu', district: 'Dharmapuri', market: 'Dharmapuri', variety: 'Mashrooms', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 13300.0, maxPrice: 14000.0, modalPrice: 13650.0 },
      { state: 'Tamil Nadu', district: 'The Theni', market: 'Andipatti', variety: 'Mashrooms', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 22000.0, maxPrice: 23000.0, modalPrice: 22500.0 },
      { state: 'Tamil Nadu', district: 'Madurai', market: 'Chokkikulam', variety: 'Mashrooms', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 35000.0, maxPrice: 40000.0, modalPrice: 37500.0 },
      { state: 'Tamil Nadu', district: 'Kallakuruchi', market: 'Kallakurichi', variety: 'Mashrooms', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 22500.0, maxPrice: 22500.0, modalPrice: 22500.0 }
    ],
  },
  {
    id: 'sweet_potato',
    name: 'Sweet Potato (Ratalu)',
    nameLocal: { hi: 'शकरकंद', mr: 'रताळे', ta: 'சர்க்கரைவள்ளி கிழங்கு', te: 'చిలగడదుంప', gu: 'શક્કરીયા', kn: 'ಗೆಣಸು' },
    aliases: ['sweet potato', 'shakarkand', 'ratale', 'ratalu', 'shakarkandi'],
    category: 'vegetables',
    unit: 'kg',
    image: '🍠',
    msp: null,
    avgModalPerKg: 42.5,
    minPerKg: 25.0,
    maxPerKg: 64.0,
    primaryMandi: 'Pune(Moshi) APMC',
    records: [
      { state: 'Maharashtra', district: 'Pune', market: 'Pune(Moshi) APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2500.0, maxPrice: 2500.0, modalPrice: 2500.0 },
      { state: 'Tamil Nadu', district: 'Krishnagiri', market: 'Hosur(Uzhavar Sandhai)', variety: 'Hosur Red', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 3500.0, maxPrice: 4000.0, modalPrice: 3750.0 },
      { state: 'Kerala', district: 'Idukki', market: 'Munnar Market', variety: 'Other', grade: 'Medium', arrivalDate: '01/09/2026', minPrice: 5000.0, maxPrice: 5000.0, modalPrice: 5000.0 },
      { state: 'Tamil Nadu', district: 'Perambalur', market: 'Perambalur', variety: 'Hosur Red', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6000.0, maxPrice: 6400.0, modalPrice: 6200.0 }
    ],
  },

  // ===================== GRAINS & CEREALS =====================
  {
    id: 'wheat',
    name: 'Wheat (Gehun)',
    nameLocal: { hi: 'गेहूँ', mr: 'गहू', ta: 'கோதுமை', te: 'గోధుమలు', gu: 'ઘઉં', kn: 'ಗೋಧಿ' },
    aliases: ['wheat', 'gehun', 'gahu', 'gehu', 'wheat price', 'wheat msp'],
    category: 'grains',
    unit: 'kg',
    image: '🌾',
    msp: 2585.0,
    agmarknet3DayPrices: { aug30: 2528.49, aug29: 2597.65, aug28: 2589.45 },
    arrivals: { aug30: 22037.60, aug29: 24742.38, aug28: 4451.64 },
    avgModalPerKg: 25.5,
    minPerKg: 24.0,
    maxPerKg: 27.8,
    primaryMandi: 'Kapasan / Suratgarh / Bassi APMC',
    records: [
      { state: 'Rajasthan', district: 'Chittorgarh', market: 'Kapasan APMC', variety: 'Lokwan', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 2400.0, maxPrice: 2600.0, modalPrice: 2500.0 },
      { state: 'Rajasthan', district: 'Ganganagar', market: 'Suratgarh APMC', variety: 'Other', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 2571.0, maxPrice: 2781.0, modalPrice: 2727.0 },
      { state: 'Gujarat', district: 'Ahmedabad', market: 'Viramgam APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2650.0, maxPrice: 2700.0, modalPrice: 2675.0 },
      { state: 'Rajasthan', district: 'Jaipur', market: 'Bassi APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2550.0, maxPrice: 2660.0, modalPrice: 2605.0 }
    ],
  },
  {
    id: 'rice',
    name: 'Rice',
    nameLocal: { hi: 'चावल', mr: 'तांदूळ', ta: 'அரிசி', te: 'బియ్యం', gu: 'ચોખા', kn: 'ಅಕ್ಕಿ' },
    aliases: ['rice', 'chawal', 'tandul', 'tandula', 'basmati', 'sona masuri', 'rice price'],
    category: 'grains',
    unit: 'kg',
    image: '🍚',
    msp: null,
    avgModalPerKg: 44.5,
    minPerKg: 32.5,
    maxPerKg: 63.0,
    primaryMandi: 'Palghar Vasai / Raigad / Visakhapatnam',
    records: [
      { state: 'Maharashtra', district: 'Palghar', market: 'APMC VASAI', variety: '1009 Kar', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 3750.0, maxPrice: 4850.0, modalPrice: 4450.0 },
      { state: 'Maharashtra', district: 'Raigad', market: 'Alibagh APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 4000.0, maxPrice: 4500.0, modalPrice: 4250.0 },
      { state: 'Maharashtra', district: 'Raigad', market: 'Murud APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 4000.0, maxPrice: 4500.0, modalPrice: 4250.0 },
      { state: 'Andhra Pradesh', district: 'Visakhapatnam', market: 'Visakhapatnam APMC', variety: 'B P T', grade: 'Grade Range-1', arrivalDate: '01/09/2026', minPrice: 6300.0, maxPrice: 6300.0, modalPrice: 6300.0 },
      { state: 'West Bengal', district: 'Darjeeling', market: 'Siliguri APMC', variety: 'Fine(Basmati)', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 5100.0, maxPrice: 5300.0, modalPrice: 5200.0 }
    ],
  },
  {
    id: 'paddy',
    name: 'Paddy (Dhan)',
    nameLocal: { hi: 'धान', mr: 'भात / धान', ta: 'நெல்', te: 'వరి', gu: 'ડાંગર', kn: 'ಭತ್ತ' },
    aliases: ['paddy', 'dhan', 'dhan price', 'bhat', 'paddy msp'],
    category: 'grains',
    unit: 'kg',
    image: '🌾',
    msp: 2369.0,
    agmarknet3DayPrices: { aug30: 2614.11, aug29: 2669.37, aug28: 3098.67 },
    arrivals: { aug30: 6978.56, aug29: 10018.22, aug28: 3205.55 },
    avgModalPerKg: 24.5,
    minPerKg: 20.0,
    maxPerKg: 35.4,
    primaryMandi: 'Rampachodvaram / Machilipatnam APMC',
    records: [
      { state: 'Andhra Pradesh', district: 'Polavaram', market: 'Rampachodvaram APMC', variety: '1001', grade: 'Grade Range-2', arrivalDate: '01/09/2026', minPrice: 2369.0, maxPrice: 2389.0, modalPrice: 2379.0 },
      { state: 'Andhra Pradesh', district: 'Krishna', market: 'Machilipatnam APMC', variety: 'B P T', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2820.0, maxPrice: 3075.0, modalPrice: 3010.0 },
      { state: 'Tamil Nadu', district: 'Villupuram', market: 'Avalurpet APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2287.0, maxPrice: 3540.0, modalPrice: 2913.5 }
    ],
  },
  {
    id: 'maize',
    name: 'Maize (Corn)',
    nameLocal: { hi: 'मक्का', mr: 'मका', ta: 'மக்காச்சோளம்', te: 'మొక్కజొన్న', gu: 'મકાઈ', kn: 'ಮೆಕ್ಕೆಜೋಳ' },
    aliases: ['maize', 'corn', 'makka', 'maka', 'makai', 'makyacha', 'makka price'],
    category: 'grains',
    unit: 'kg',
    image: '🌽',
    msp: 2400.0,
    agmarknet3DayPrices: { aug30: 2113.87, aug29: 2248.08, aug28: 2606.72 },
    arrivals: { aug30: 14208.86, aug29: 17765.70, aug28: 5655.14 },
    avgModalPerKg: 24.0,
    minPerKg: 18.0,
    maxPerKg: 48.0,
    primaryMandi: 'Santhamaguluru / Rajam APMC',
    records: [
      { state: 'Andhra Pradesh', district: 'Prakasam', market: 'Santhamaguluru APMC', variety: 'Hybrid', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 2400.0, maxPrice: 2480.0, modalPrice: 2450.0 },
      { state: 'Andhra Pradesh', district: 'Vijayanagaram', market: 'Rajam APMC', variety: 'Local', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 4800.0, maxPrice: 4800.0, modalPrice: 4800.0 },
      { state: 'Tamil Nadu', district: 'Villupuram', market: 'Manalurpet APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2210.0, maxPrice: 2646.0, modalPrice: 2428.0 }
    ],
  },
  {
    id: 'jowar',
    name: 'Jowar (Sorghum)',
    nameLocal: { hi: 'ज्वार', mr: 'ज्वारी', ta: 'சோளம்', te: 'జొన్నలు', gu: 'જુવાર', kn: 'ಜೋಳ' },
    aliases: ['jowar', 'sorghum', 'jwari', 'jwaricha', 'jowar price', 'jowar msp'],
    category: 'grains',
    unit: 'kg',
    image: '🌾',
    msp: 3699.0,
    agmarknet3DayPrices: { aug30: 3603.64, aug29: 4549.95, aug28: 4774.69 },
    arrivals: { aug30: 122.40, aug29: 300.58, aug28: 171.00 },
    avgModalPerKg: 32.0,
    minPerKg: 25.0,
    maxPerKg: 34.0,
    primaryMandi: 'Koilkunta APMC, Nandyal',
    records: [
      { state: 'Andhra Pradesh', district: 'Nandyal', market: 'Koilkunta APMC', variety: 'Jowar (White)', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 3000.0, maxPrice: 3400.0, modalPrice: 3200.0 },
      { state: 'Andhra Pradesh', district: 'YSR Kadapa', market: 'Jammalamadugu APMC', variety: 'Local', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 2500.0, maxPrice: 2700.0, modalPrice: 2600.0 }
    ],
  },
  {
    id: 'bajra',
    name: 'Bajra (Pearl Millet)',
    nameLocal: { hi: 'बाजरा', mr: 'बाजरी', ta: 'கம்பு', te: 'సజ్జలు', gu: 'બાજરી', kn: 'ಸಜ್ಜೆ' },
    aliases: ['bajra', 'bajri', 'pearl millet', 'cumbu', 'bajricha'],
    category: 'grains',
    unit: 'kg',
    image: '🌾',
    msp: 2775.0,
    agmarknet3DayPrices: { aug30: 2069.98, aug29: 2152.16, aug28: 2745.24 },
    arrivals: { aug30: 751.42, aug29: 1230.52, aug28: 119.70 },
    avgModalPerKg: 24.0,
    minPerKg: 20.6,
    maxPerKg: 27.0,
    primaryMandi: 'Maddipadu / Bassi APMC',
    records: [
      { state: 'Andhra Pradesh', district: 'Prakasam', market: 'Maddipadu APMC', variety: 'Bold', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 2700.0, maxPrice: 2700.0, modalPrice: 2700.0 },
      { state: 'Rajasthan', district: 'Jaipur', market: 'Bassi APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2065.0, maxPrice: 2155.0, modalPrice: 2110.0 }
    ],
  },
  {
    id: 'ragi',
    name: 'Ragi (Finger Millet)',
    nameLocal: { hi: 'रागी', mr: 'नाचणी', ta: 'கேழ்வரகு', te: 'రాగులు', gu: 'રાગી', kn: 'ರಾಗಿ' },
    aliases: ['ragi', 'nachni', 'finger millet', 'nachnicha', 'ragi price', 'ragi msp'],
    category: 'grains',
    unit: 'kg',
    image: '🌾',
    msp: 4886.0,
    agmarknet3DayPrices: { aug30: 3600.00, aug29: 3708.94, aug28: 4509.45 },
    arrivals: { aug30: 27.30, aug29: 194.20, aug28: 45.50 },
    avgModalPerKg: 34.7,
    minPerKg: 21.1,
    maxPerKg: 50.0,
    primaryMandi: 'Madakasira / Manalurpet APMC',
    records: [
      { state: 'Andhra Pradesh', district: 'Sri Sathya Sai', market: 'Madakasira APMC', variety: 'Local', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 4900.0, maxPrice: 4900.0, modalPrice: 4900.0 },
      { state: 'Tamil Nadu', district: 'Villupuram', market: 'Manalurpet APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 2110.0, maxPrice: 3311.0, modalPrice: 2710.5 }
    ],
  },

  // ===================== PULSES =====================
  {
    id: 'bengal_gram',
    name: 'Bengal Gram (Chana)',
    nameLocal: { hi: 'चना / चना दाल', mr: 'हरभरा / डाळ', ta: 'கொண்டைக்கடலை', te: 'శనగలు', gu: 'ચણા', kn: 'ಕಡಲೆ' },
    aliases: ['bengal gram', 'chana', 'harbhara', 'gram', 'chana dal', 'chana price', 'chana msp'],
    category: 'pulses',
    unit: 'kg',
    image: '🫘',
    msp: 5875.0,
    agmarknet3DayPrices: { aug30: 5778.46, aug29: 6501.30, aug28: 6786.11 },
    arrivals: { aug30: 141.00, aug29: 1088.28, aug28: 136.46 },
    avgModalPerKg: 58.0,
    minPerKg: 50.0,
    maxPerKg: 62.5,
    primaryMandi: 'Bassi / Proddatur / Tadipatri APMC',
    records: [
      { state: 'Rajasthan', district: 'Jaipur', market: 'Bassi APMC', variety: '999', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 5745.0, maxPrice: 5800.0, modalPrice: 5772.0 },
      { state: 'Andhra Pradesh', district: 'YSR Kadapa', market: 'Proddatur APMC', variety: 'Jawari/Local', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6250.0, maxPrice: 6250.0, modalPrice: 6250.0 },
      { state: 'Andhra Pradesh', district: 'Ananthapuramu', market: 'Tadipatri APMC', variety: 'Bengal Gram (Split)', grade: 'Grade Range-1', arrivalDate: '01/09/2026', minPrice: 5700.0, maxPrice: 5850.0, modalPrice: 5800.0 }
    ],
  },
  {
    id: 'black_gram',
    name: 'Black Gram (Urad)',
    nameLocal: { hi: 'उड़द', mr: 'उडीद', ta: 'உளுந்து', te: 'మినుములు', gu: 'અડદ', kn: 'ಉದ್ದು' },
    aliases: ['black gram', 'urad', 'udid', 'urad dal', 'udid dal', 'urad price', 'urad msp'],
    category: 'pulses',
    unit: 'kg',
    image: '🫘',
    msp: 7800.0,
    agmarknet3DayPrices: { aug30: 8309.48, aug29: 9532.53, aug28: 8155.90 },
    arrivals: { aug30: 43.89, aug29: 199.40, aug28: 114.28 },
    avgModalPerKg: 85.0,
    minPerKg: 75.0,
    maxPerKg: 130.0,
    primaryMandi: 'Narasaraopet / Siliguri APMC',
    records: [
      { state: 'Andhra Pradesh', district: 'Palnadu', market: 'Narasaraopet APMC', variety: 'Black Gram (Whole)', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 8500.0, maxPrice: 8500.0, modalPrice: 8500.0 },
      { state: 'West Bengal', district: 'Darjeeling', market: 'Siliguri APMC', variety: 'Black Gram Dal', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 12000.0, maxPrice: 13000.0, modalPrice: 12500.0 },
      { state: 'Andhra Pradesh', district: 'Krishna', market: 'Vuyyur APMC', variety: 'Local', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 8500.0, maxPrice: 8600.0, modalPrice: 8550.0 }
    ],
  },
  {
    id: 'green_gram',
    name: 'Green Gram (Moong)',
    nameLocal: { hi: 'मूंग', mr: 'मूग', ta: 'பாசிப்பயறு', te: 'పెసలు', gu: 'મગ', kn: 'ಹೆಸರುಕಾಳು' },
    aliases: ['green gram', 'moong', 'mug', 'moong dal', 'mug dal', 'moong price', 'moong msp'],
    category: 'pulses',
    unit: 'kg',
    image: '🫘',
    msp: 8768.0,
    agmarknet3DayPrices: { aug30: 7405.35, aug29: 7849.40, aug28: 8487.55 },
    arrivals: { aug30: 1540.07, aug29: 3712.27, aug28: 1178.25 },
    avgModalPerKg: 87.5,
    minPerKg: 59.5,
    maxPerKg: 120.0,
    primaryMandi: 'Payakaraopeta / Siliguri APMC',
    records: [
      { state: 'Andhra Pradesh', district: 'Anakapally', market: 'Payakaraopeta APMC', variety: 'Local', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 8748.0, maxPrice: 8768.0, modalPrice: 8758.0 },
      { state: 'Andhra Pradesh', district: 'Parvathipuram Manyam', market: 'Palakonda APMC', variety: 'Green (Whole)', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 6500.0, maxPrice: 6500.0, modalPrice: 6500.0 },
      { state: 'West Bengal', district: 'Darjeeling', market: 'Siliguri APMC', variety: 'Green Gram Dal', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 9600.0, maxPrice: 9800.0, modalPrice: 9700.0 }
    ],
  },
  {
    id: 'red_gram',
    name: 'Red Gram (Arhar / Tur)',
    nameLocal: { hi: 'अरहर / तुअर', mr: 'तूर / तूर डाळ', ta: 'துவரம் பருப்பு', te: 'కందులు', gu: 'તુવેર', kn: 'ತೊಗರಿ' },
    aliases: ['red gram', 'arhar', 'tur', 'toor', 'tur dal', 'arhar dal', 'tur price', 'tur msp'],
    category: 'pulses',
    unit: 'kg',
    image: '🫘',
    msp: 8000.0,
    agmarknet3DayPrices: { aug30: 7685.01, aug29: 7760.32, aug28: 8251.08 },
    arrivals: { aug30: 607.11, aug29: 1060.29, aug28: 123.76 },
    avgModalPerKg: 85.0,
    minPerKg: 52.0,
    maxPerKg: 88.0,
    primaryMandi: 'Macharla / Kanigiri APMC',
    records: [
      { state: 'Andhra Pradesh', district: 'Palnadu', market: 'Macharla APMC', variety: 'Local', grade: 'Grade Range-1', arrivalDate: '01/09/2026', minPrice: 8500.0, maxPrice: 8500.0, modalPrice: 8500.0 },
      { state: 'Andhra Pradesh', district: 'Markapuram', market: 'Kanigiri APMC', variety: '(Whole)', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 8600.0, maxPrice: 8800.0, modalPrice: 8700.0 },
      { state: 'Andhra Pradesh', district: 'Markapuram', market: 'Podili APMC', variety: 'Arhar (Whole)', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 8200.0, modalPrice: 8100.0 }
    ],
  },
  {
    id: 'lentil_masur',
    name: 'Lentil (Masur Dal)',
    nameLocal: { hi: 'मसूर', mr: 'मसूर डाळ', ta: 'மசூர் பருப்பு', te: 'ఎర్ర కందులు', gu: 'મસૂર', kn: 'ಮಸೂರ' },
    aliases: ['lentil', 'masur', 'masoor', 'masur dal', 'masoor dal', 'masur msp'],
    category: 'pulses',
    unit: 'kg',
    image: '🫘',
    msp: 7000.0,
    agmarknet3DayPrices: { aug30: 8928.34, aug29: 8771.52, aug28: 8720.65 },
    arrivals: { aug30: 35.88, aug29: 309.26, aug28: 293.00 },
    avgModalPerKg: 125.0,
    minPerKg: 123.0,
    maxPerKg: 127.0,
    primaryMandi: 'Siliguri APMC',
    records: [
      { state: 'West Bengal', district: 'Darjeeling', market: 'Siliguri APMC', variety: 'Masur Dal', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 12300.0, maxPrice: 12700.0, modalPrice: 12500.0 }
    ],
  },

  // ===================== OILSEEDS & COMMERCIAL SEEDS =====================
  {
    id: 'soybean',
    name: 'Soyabean',
    nameLocal: { hi: 'सोयाबीन', mr: 'सोयाबीन', ta: 'சோயாபீன்', te: 'సోయాబీన్', gu: 'સોયાબીન', kn: 'ಸೋಯಾಬೀನ್' },
    aliases: ['soyabean', 'soybean', 'soyabeen', 'soyabean price', 'soybean msp', 'soyabean bhav'],
    category: 'seeds',
    unit: 'kg',
    image: '🫘',
    msp: 5328.0,
    agmarknet3DayPrices: { aug30: 6639.27, aug29: 6190.89, aug28: 4806.43 },
    arrivals: { aug30: 733.83, aug29: 1950.55, aug28: 42.32 },
    avgModalPerKg: 92.5,
    minPerKg: 50.0,
    maxPerKg: 110.0,
    primaryMandi: 'Amreli / Dindigul APMC',
    records: [
      { state: 'Gujarat', district: 'Amreli', market: 'Amreli APMC', variety: 'Soyabeen', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 5000.0, maxPrice: 5900.0, modalPrice: 5850.0 },
      { state: 'Tamil Nadu', district: 'Dindigul', market: 'Dindigul(Uzhavar Sandhai)', variety: 'Local', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 10000.0, maxPrice: 11000.0, modalPrice: 10500.0 },
      { state: 'Tamil Nadu', district: 'Ramanathapuram', market: 'Ramanathapuram', variety: 'Local', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 9000.0, maxPrice: 9500.0, modalPrice: 9250.0 }
    ],
  },
  {
    id: 'groundnut',
    name: 'Groundnut (Peanut)',
    nameLocal: { hi: 'मूंगफली', mr: 'भुईमूग / शेंगदाणा', ta: 'வேர்க்கடலை', te: 'వేరుశనగ', gu: 'મગફળી', kn: 'ಕಡಲೆಕಾಯಿ' },
    aliases: ['groundnut', 'peanut', 'bhuimug', 'shengdana', 'mungfali', 'groundnut price', 'groundnut msp'],
    category: 'seeds',
    unit: 'kg',
    image: '🥜',
    msp: 7263.0,
    agmarknet3DayPrices: { aug30: 6706.33, aug29: 7827.68, aug28: 6310.41 },
    arrivals: { aug30: 221.84, aug29: 750.29, aug28: 380.30 },
    avgModalPerKg: 75.0,
    minPerKg: 35.0,
    maxPerKg: 115.0,
    primaryMandi: 'Amreli / Penukonda / Perambalur APMC',
    records: [
      { state: 'Tamil Nadu', district: 'Perambalur', market: 'Perambalur(Uzhavar Sandhai)', variety: 'Big (With Shell)', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 9000.0, modalPrice: 8500.0 },
      { state: 'Andhra Pradesh', district: 'Sri Sathya Sai', market: 'Penukonda APMC', variety: 'Local', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 7400.0, maxPrice: 7600.0, modalPrice: 7500.0 },
      { state: 'Gujarat', district: 'Amreli', market: 'Amreli APMC', variety: 'Other', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 4675.0, maxPrice: 6825.0, modalPrice: 6625.0 },
      { state: 'Andhra Pradesh', district: 'Ananthapuramu', market: 'Rapthadu APMC', variety: 'Ground Nut Seed', grade: 'Grade Range-1', arrivalDate: '01/09/2026', minPrice: 9500.0, maxPrice: 11500.0, modalPrice: 10500.0 }
    ],
  },
  {
    id: 'mustard',
    name: 'Mustard (Sarson)',
    nameLocal: { hi: 'सरसों / राई', mr: 'मोहरी', ta: 'கடுகு', te: 'ఆవాలు', gu: 'રાઈ / સરસવ', kn: 'ಸಾಸಿವೆ' },
    aliases: ['mustard', 'sarson', 'mohari', 'rai', 'mustard price', 'sarson bhav', 'mustard msp'],
    category: 'seeds',
    unit: 'kg',
    image: '🟡',
    msp: 6200.0,
    agmarknet3DayPrices: { aug30: 7102.37, aug29: 7414.30, aug28: 7288.97 },
    arrivals: { aug30: 439.40, aug29: 663.24, aug28: 63.75 },
    avgModalPerKg: 79.4,
    minPerKg: 76.8,
    maxPerKg: 82.0,
    primaryMandi: 'Bassi APMC, Jaipur',
    records: [
      { state: 'Rajasthan', district: 'Jaipur', market: 'Bassi APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 7675.0, maxPrice: 8200.0, modalPrice: 7937.0 }
    ],
  },
  {
    id: 'cotton',
    name: 'Cotton (Kapas)',
    nameLocal: { hi: 'कपास', mr: 'कापूस', ta: 'பருத்தி', te: 'పత్తి', gu: 'કપાસ', kn: 'ಹತ್ತಿ' },
    aliases: ['cotton', 'kapas', 'kapus', 'kapas price', 'cotton msp', 'kapus bhav'],
    category: 'seeds',
    unit: 'kg',
    image: '☁️',
    msp: 7710.0,
    agmarknet3DayPrices: { aug30: 7546.65, aug29: 8886.94, aug28: 8844.93 },
    arrivals: { aug30: 45.97, aug29: 297.28, aug28: 27.58 },
    avgModalPerKg: 81.0,
    minPerKg: 60.4,
    maxPerKg: 99.9,
    primaryMandi: 'Mylavaram / Darsi / Macharla APMC',
    records: [
      { state: 'Andhra Pradesh', district: 'NTR', market: 'Mylavaram APMC', variety: 'Bunny', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 7400.0, maxPrice: 7400.0, modalPrice: 7400.0 },
      { state: 'Andhra Pradesh', district: 'Prakasam', market: 'Darsi APMC', variety: 'Desi', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 8000.0, maxPrice: 8100.0, modalPrice: 8100.0 },
      { state: 'Andhra Pradesh', district: 'Palnadu', market: 'Macharla APMC', variety: 'Bunny', grade: 'Grade Range-1', arrivalDate: '01/09/2026', minPrice: 9600.0, maxPrice: 9600.0, modalPrice: 9600.0 }
    ],
  },
  {
    id: 'black_pepper',
    name: 'Black Pepper (Kali Mirch)',
    nameLocal: { hi: 'काली मिर्च', mr: 'काळी मिरी', ta: 'கருப்பு மிளகு', te: 'మిరియాలు', gu: 'કાળા મરી', kn: 'ಕರಿಮೆಣಸು' },
    aliases: ['black pepper', 'kali mirch', 'kali miri', 'miri', 'pepper', 'black pepper price'],
    category: 'seeds',
    unit: 'kg',
    image: '⚫',
    msp: null,
    avgModalPerKg: 640.0,
    minPerKg: 600.0,
    maxPerKg: 700.0,
    primaryMandi: 'Diglipur / Kannur APMC',
    records: [
      { state: 'Andaman and Nicobar', district: 'North and Middle Andaman', market: 'Diglipur Market', variety: 'Other', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 60000.0, maxPrice: 70000.0, modalPrice: 65000.0 },
      { state: 'Kerala', district: 'Kannur', market: 'Kannur Market', variety: 'Black Pepper', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 62000.0, maxPrice: 64000.0, modalPrice: 63000.0 }
    ],
  },
  {
    id: 'cashewnuts',
    name: 'Cashewnuts (Kaju)',
    nameLocal: { hi: 'काजू', mr: 'काजू', ta: 'முந்திரி', te: 'జీడిపప్పు', gu: 'કાજુ', kn: 'ಗೋಡಂಬಿ' },
    aliases: ['cashewnuts', 'cashew', 'kaju', 'cashewnut', 'kaju price'],
    category: 'seeds',
    unit: 'kg',
    image: '🥜',
    msp: null,
    avgModalPerKg: 850.0,
    minPerKg: 700.0,
    maxPerKg: 1000.0,
    primaryMandi: 'Palasa APMC / Ratnagiri',
    records: [
      { state: 'Andhra Pradesh', district: 'Srikakulam', market: 'Palasa APMC', variety: 'Raw Cashew', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 75000.0, maxPrice: 95000.0, modalPrice: 85000.0 },
      { state: 'Maharashtra', district: 'Ratnagiri', market: 'Ratnagiri (Nachane) APMC', variety: 'Processed Kaju', grade: 'Grade A', arrivalDate: '01/09/2026', minPrice: 80000.0, maxPrice: 100000.0, modalPrice: 90000.0 }
    ],
  },
  {
    id: 'arecanut',
    name: 'Arecanut (Supari)',
    nameLocal: { hi: 'सुपारी', mr: 'सुपारी', ta: 'பாக்கு', te: 'పోకచెక్క', gu: 'સોપારી', kn: 'ಅಡಿಕೆ' },
    aliases: ['arecanut', 'supari', 'betel nut', 'adike', 'supari price'],
    category: 'seeds',
    unit: 'kg',
    image: '🌰',
    msp: null,
    avgModalPerKg: 420.0,
    minPerKg: 350.0,
    maxPerKg: 490.0,
    primaryMandi: 'Shimoga / Sirsi / Mangalore APMC',
    records: [
      { state: 'Karnataka', district: 'Shimoga', market: 'Shimoga APMC', variety: 'Rashi', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 42000.0, maxPrice: 48000.0, modalPrice: 45000.0 },
      { state: 'Kerala', district: 'Kannur', market: 'Payyannur Market', variety: 'Arecanut Raw', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 35000.0, maxPrice: 40000.0, modalPrice: 38000.0 }
    ],
  },
  {
    id: 'jaggery',
    name: 'Jaggery (Gur)',
    nameLocal: { hi: 'गुड़', mr: 'गूळ', ta: 'வெல்லம்', te: 'బెల్లం', gu: 'ગોળ', kn: 'ಬೆಲ್ಲ' },
    aliases: ['jaggery', 'gur', 'gul', 'gud', 'vellam', 'jaggery price'],
    category: 'other',
    unit: 'kg',
    image: '🟤',
    msp: null,
    avgModalPerKg: 46.0,
    minPerKg: 38.0,
    maxPerKg: 55.0,
    primaryMandi: 'Kolhapur / Anakapalle / Muzaffarnagar APMC',
    records: [
      { state: 'Maharashtra', district: 'Kolhapur', market: 'Kolhapur APMC', variety: 'Kolhapuri Gur', grade: 'Special', arrivalDate: '01/09/2026', minPrice: 4400.0, maxPrice: 5200.0, modalPrice: 4800.0 },
      { state: 'Andhra Pradesh', district: 'Anakapally', market: 'Anakapalle APMC', variety: 'Lump Gur', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 4200.0, maxPrice: 4600.0, modalPrice: 4400.0 }
    ],
  },
  {
    id: 'cummin_seed',
    name: 'Cumin Seed (Jeera)',
    nameLocal: { hi: 'जीरा', mr: 'जिरे', ta: 'சீரகம்', te: 'జీలకర్ర', gu: 'જીરું', kn: 'ಜೀರಿಗೆ' },
    aliases: ['cumin', 'jeera', 'jire', 'cummin', 'zeera', 'cumin seeds', 'cumin seed price'],
    category: 'seeds',
    unit: 'kg',
    image: '✨',
    msp: null,
    avgModalPerKg: 190.0,
    minPerKg: 120.0,
    maxPerKg: 202.8,
    primaryMandi: 'Amreli / Viramgam APMC',
    records: [
      { state: 'Gujarat', district: 'Amreli', market: 'Amreli APMC', variety: 'Cummin Seed(Jeera)', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 12000.0, maxPrice: 18500.0, modalPrice: 18275.0 },
      { state: 'Gujarat', district: 'Ahmedabad', market: 'Viramgam APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 19595.0, maxPrice: 20275.0, modalPrice: 19935.0 }
    ],
  },
  {
    id: 'turmeric',
    name: 'Turmeric (Haldi)',
    nameLocal: { hi: 'हल्दी', mr: 'हळद', ta: 'மஞ்சள்', te: 'పసుపు', gu: 'હળદર', kn: 'ಅರಿಶಿನ' },
    aliases: ['turmeric', 'haldi', 'halad', 'pasupu', 'turmeric price', 'haldi bhav'],
    category: 'seeds',
    unit: 'kg',
    image: '🟡',
    msp: null,
    avgModalPerKg: 111.0,
    minPerKg: 54.0,
    maxPerKg: 300.0,
    primaryMandi: 'Chintapally APMC',
    records: [
      { state: 'Andhra Pradesh', district: 'Alluri Sitharama Raju', market: 'Chintapally APMC', variety: 'Finger', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 10600.0, maxPrice: 11600.0, modalPrice: 11100.0 },
      { state: 'Andaman and Nicobar', district: 'North and Middle Andaman', market: 'Diglipur Market', variety: 'Other', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 20000.0, maxPrice: 30000.0, modalPrice: 25000.0 }
    ],
  },
  {
    id: 'sesamum',
    name: 'Sesame / Til (Gingelly)',
    nameLocal: { hi: 'तिल', mr: 'तीळ', ta: 'எள்', te: 'నువ్వులు', gu: 'તલ', kn: 'ಎಳ್ಳು' },
    aliases: ['sesamum', 'sesame', 'til', 'gingelly', 'til price', 'til msp'],
    category: 'seeds',
    unit: 'kg',
    image: '⚪',
    msp: 9846.0,
    agmarknet3DayPrices: { aug30: 9443.06, aug29: 10890.53, aug28: 8029.70 },
    arrivals: { aug30: 1.93, aug29: 155.76, aug28: 5.05 },
    avgModalPerKg: 108.5,
    minPerKg: 99.5,
    maxPerKg: 112.5,
    primaryMandi: 'Viramgam / Palakonda APMC',
    records: [
      { state: 'Gujarat', district: 'Ahmedabad', market: 'Viramgam APMC', variety: 'Other', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 10450.0, maxPrice: 11250.0, modalPrice: 10850.0 },
      { state: 'Andhra Pradesh', district: 'Parvathipuram Manyam', market: 'Palakonda APMC', variety: 'Black', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 9950.0, maxPrice: 9950.0, modalPrice: 9950.0 }
    ],
  },
  {
    id: 'coconut',
    name: 'Coconut / Copra',
    nameLocal: { hi: 'नारियल / खोपरा', mr: 'नारळ / खोबरे', ta: 'தேங்காய்', te: 'కొబ్బరికాయ', gu: 'નાળિયેર', kn: 'ತೆಂಗಿನಕಾಯಿ' },
    aliases: ['coconut', 'nariyal', 'naral', 'copra', 'khopra', 'coconut oil', 'tender coconut'],
    category: 'seeds',
    unit: 'kg',
    image: '🥥',
    msp: 12100.0,
    agmarknet3DayPrices: { aug30: 32996.00, aug29: 20771.59, aug28: 23714.82 },
    avgModalPerKg: 60.0,
    minPerKg: 25.0,
    maxPerKg: 160.0,
    primaryMandi: 'Razole APMC / Payyannur',
    records: [
      { state: 'Andhra Pradesh', district: 'Dr.B.R.A.Konaseema', market: 'Razole APMC', variety: 'Medium', grade: 'FAQ', arrivalDate: '01/09/2026', minPrice: 15600.0, maxPrice: 16000.0, modalPrice: 15600.0 },
      { state: 'Kerala', district: 'Kannur', market: 'Payyannur Market', variety: 'Copra', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 13900.0, maxPrice: 14100.0, modalPrice: 14000.0 },
      { state: 'Tamil Nadu', district: 'Cuddalore', market: 'Viruthachalam(Uzhavar Sandhai)', variety: 'Coconut', grade: 'Local', arrivalDate: '01/09/2026', minPrice: 6000.0, maxPrice: 6000.0, modalPrice: 6000.0 }
    ],
  }
]

const STOP_WORDS = new Set([
  'what', 'is', 'the', 'price', 'rate', 'cost', 'bhav', 'dam', 'dar', 'of', 'in', 'at', 'today', 'aaj', 'todays',
  'show', 'me', 'tell', 'list', 'all', 'current', 'latest', 'live', 'mandi', 'market', 'apmc', 'ka', 'ki', 'ke',
  'kya', 'hai', 'batao', 'kitna', 'kitne', 'kay', 'ahe', 'sang', 'sanga', 'bhavat', 'bhavacha', 'ratecha',
  'please', 'how', 'much', 'per', 'kg', 'quintal', 'qtl', 'gives', 'give', 'take', 'takes', 'prices', 'rates',
  'any', 'from', 'this', 'and', 'appropriate', 'answer'
])

function normalizeQueryWord(word: string): string {
  let w = word.toLowerCase().trim()
  w = w.replace(/(चा|चे|ची|च्या|च्यात|तील|वरून|साठी|मध्ये|मधील)$/, '')
  w = w.replace(/(का|की|के|में|से|वाला|वाली)$/, '')
  w = w.replace(/्या$/, 'ा') // कांद्या -> कांदा, बटाट्या -> बटाटा
  return w
}

/**
 * Intelligent search function to match any user query for fruits, vegetables, seeds, pulses, grains.
 */
export function searchCommodityData(query: string, _preferredLang?: LanguageCode): {
  found: boolean
  commodity?: CommodityData
  matchedBy?: 'exact' | 'alias' | 'localName' | 'partial' | 'multiwordAlias' | 'exactWord'
  categoryMatches?: CommodityData[]
} {
  const qRaw = query.trim().toLowerCase()
  if (!qRaw) return { found: false }

  // 1. Exact crop ID or full name match
  const directMatch = AGMARKNET_COMMODITIES.find(
    (c) => c.id === qRaw || c.name.toLowerCase() === qRaw
  )
  if (directMatch) return { found: true, commodity: directMatch, matchedBy: 'exact' }

  // 2. Tokenize query into clean words
  const rawWords = qRaw.split(/[\s,./?!;:'"()\-–—]+/).filter((w) => w.length > 0)
  const normalizedWords = rawWords.map((w) => normalizeQueryWord(w))
  const meaningfulWords = normalizedWords.filter((w) => !STOP_WORDS.has(w) && w.length > 1)

  // 3. Multi-word commodity/alias matching (e.g. "black pepper", "cumin seed", "green chilli", "sweet potato")
  for (const c of AGMARKNET_COMMODITIES) {
    for (const alias of c.aliases) {
      const aliasTokens = alias.toLowerCase().split(' ').filter((w) => !STOP_WORDS.has(w))
      if (aliasTokens.length > 1) {
        if (aliasTokens.every((t) => normalizedWords.includes(t))) {
          return { found: true, commodity: c, matchedBy: 'multiwordAlias' }
        }
      }
    }
  }

  // 4. Match individual meaningful words on exact commodity names, aliases, or local names
  for (const w of meaningfulWords) {
    const matched = AGMARKNET_COMMODITIES.find((c) => {
      if (c.id === w) return true
      const nameParts = c.name.toLowerCase().split(/[\s,./()\-]+/).filter((x) => !STOP_WORDS.has(x))
      if (nameParts.includes(w)) return true
      if (c.aliases.some((a) => {
        const cleanA = a.toLowerCase().trim()
        if (STOP_WORDS.has(cleanA)) return false
        return cleanA === w
      })) return true
      for (const l of Object.values(c.nameLocal)) {
        if (l) {
          const lTokens = l.toLowerCase().split(/[\s,/]+/).map((t) => normalizeQueryWord(t))
          if (lTokens.includes(w) || lTokens.some((t) => t === w)) {
            return true
          }
        }
      }
      return false
    })

    if (matched) return { found: true, commodity: matched, matchedBy: 'exactWord' }
  }

  // 5. Category checks (ONLY if no specific commodity matched)
  if (qRaw.includes('fruit') || qRaw.includes('फळ') || qRaw.includes('फल')) {
    return {
      found: false,
      categoryMatches: AGMARKNET_COMMODITIES.filter((c) => c.category === 'fruits'),
    }
  }
  if (qRaw.includes('vegetable') || qRaw.includes('भाजी') || qRaw.includes('सब्जी')) {
    return {
      found: false,
      categoryMatches: AGMARKNET_COMMODITIES.filter((c) => c.category === 'vegetables'),
    }
  }
  if (qRaw.includes('pulse') || qRaw.includes('डाळ') || qRaw.includes('दाल') || qRaw.includes('कठोळ')) {
    return {
      found: false,
      categoryMatches: AGMARKNET_COMMODITIES.filter((c) => c.category === 'pulses'),
    }
  }
  if (qRaw.includes('seed') || qRaw.includes('तेल') || qRaw.includes('बीज') || qRaw.includes('बियाणे')) {
    return {
      found: false,
      categoryMatches: AGMARKNET_COMMODITIES.filter((c) => c.category === 'seeds'),
    }
  }
  if (qRaw.includes('grain') || qRaw.includes('धान्य') || qRaw.includes('अनाज')) {
    return {
      found: false,
      categoryMatches: AGMARKNET_COMMODITIES.filter((c) => c.category === 'grains'),
    }
  }

  return { found: false }
}
