import { crops, markets } from '@/data/mock'
import { comparisonRows, priceFor } from '@/services/api'
import {
  AGMARKNET_COMMODITIES,
  searchCommodityData,
  type CommodityData,
} from '@/data/agmarknetData'
import type { LanguageCode } from '@/types'

export type ChatMessage = {
  id: string
  role: 'user' | 'assistant'
  text: string
  source?: 'LIVE MARKET DATA' | 'FARMER RECORD' | 'CALCULATED ESTIMATE' | 'AI RECOMMENDATION'
  actions?: { label: string; to: string }[]
}

function formatCommodityResponse(
  comm: CommodityData,
  lang: LanguageCode,
  userQuery: string,
): { text: string; actions: { label: string; to: string }[] } {
  const isMr = lang === 'mr' || /[\u0900-\u097F]/.test(userQuery)
  const isHi = lang === 'hi'
  const q = userQuery.toLowerCase()

  const localName = isMr
    ? comm.nameLocal.mr || comm.name
    : isHi
      ? comm.nameLocal.hi || comm.name
      : comm.name

  // Check if user specified a market or state
  const matchingRecords = comm.records.filter((r) => {
    const marketMatch = r.market.toLowerCase().includes(q) || q.includes(r.market.toLowerCase().split(' ')[0])
    const districtMatch = r.district.toLowerCase().includes(q) || q.includes(r.district.toLowerCase())
    const stateMatch = r.state.toLowerCase().includes(q) || q.includes(r.state.toLowerCase())
    return marketMatch || districtMatch || stateMatch
  })

  const recordsToUse = matchingRecords.length > 0 ? matchingRecords : comm.records

  let mandiListStr = ''
  if (recordsToUse.length > 0) {
    mandiListStr = recordsToUse
      .slice(0, 4)
      .map(
        (r) =>
          `• ${r.market} (${r.district}, ${r.state}): Modal ₹${(r.modalPrice / 100).toFixed(1)}/kg (₹${r.modalPrice.toLocaleString('en-IN')}/Qtl) [Range: ₹${(r.minPrice / 100).toFixed(1)} - ₹${(r.maxPrice / 100).toFixed(1)}/kg]`
      )
      .join('\n')
  }

  let mspStr = ''
  if (comm.msp) {
    if (isMr) {
      mspStr = `\n🏛️ हमीभाव (MSP २०२६-२७): ₹${comm.msp.toLocaleString('en-IN')}/क्विंटल (₹${(comm.msp / 100).toFixed(2)}/kg)`
    } else if (isHi) {
      mspStr = `\n🏛️ न्यूनतम समर्थन मूल्य (MSP 2026-27): ₹${comm.msp.toLocaleString('en-IN')}/क्विंटल (₹${(comm.msp / 100).toFixed(2)}/kg)`
    } else {
      mspStr = `\n🏛️ Govt MSP (2026-27): ₹${comm.msp.toLocaleString('en-IN')}/Quintal (₹${(comm.msp / 100).toFixed(2)}/kg)`
    }
  }

  let trendStr = ''
  if (comm.agmarknet3DayPrices?.aug30) {
    const p30 = comm.agmarknet3DayPrices.aug30
    const p29 = comm.agmarknet3DayPrices.aug29
    if (p29) {
      const diff = p30 - p29
      const pct = ((diff / p29) * 100).toFixed(1)
      if (isMr) {
        trendStr = `\n📈 राष्ट्रीय सरासरी भाव: ₹${(p30 / 100).toFixed(2)}/kg (${diff >= 0 ? '+' : ''}${pct}% मागील दिवसाच्या तुलनेत)`
      } else if (isHi) {
        trendStr = `\n📈 राष्ट्रीय औसत भाव: ₹${(p30 / 100).toFixed(2)}/kg (${diff >= 0 ? '+' : ''}${pct}% पिछले दिन की तुलना में)`
      } else {
        trendStr = `\n📈 National Daily Average: ₹${(p30 / 100).toFixed(2)}/kg (${diff >= 0 ? '+' : ''}${pct}% vs previous day)`
      }
    }
  }

  let text = ''
  if (isMr) {
    text = `${comm.image} **${localName} (${comm.name}) चे बाजार भाव (SIH Agmarknet डेटा):**
• सरासरी मॉडल भाव: **₹${comm.avgModalPerKg.toFixed(2)}/kg** (₹${(comm.avgModalPerKg * 100).toLocaleString('en-IN')}/क्विंटल)
• बाजार श्रेणी: ₹${comm.minPerKg.toFixed(1)}/kg – ₹${comm.maxPerKg.toFixed(1)}/kg${mspStr}${trendStr}

📍 **मंडी / APMC दर (१ सप्टेंबर २०२६):**
${mandiListStr || `• ${comm.primaryMandi || 'प्रमुख बाजार'}: ₹${comm.avgModalPerKg.toFixed(2)}/kg`}

💡 *टीप: १ क्विंटल = १०० किलो. विक्रीपूर्वी वाहतूक खर्च वजा करून निव्वळ नफ्याची तुलना करा.*`
  } else if (isHi) {
    text = `${comm.image} **${localName} (${comm.name}) के मंडी भाव (SIH Agmarknet डेटा):**
• औसत मॉडल भाव: **₹${comm.avgModalPerKg.toFixed(2)}/kg** (₹${(comm.avgModalPerKg * 100).toLocaleString('en-IN')}/क्विंटल)
• भाव सीमा: ₹${comm.minPerKg.toFixed(1)}/kg – ₹${comm.maxPerKg.toFixed(1)}/kg${mspStr}${trendStr}

📍 **मंडी / APMC भाव (1 सितंबर 2026):**
${mandiListStr || `• ${comm.primaryMandi || 'प्रमुख मंडी'}: ₹${comm.avgModalPerKg.toFixed(2)}/kg`}

💡 *नोट: 1 क्विंटल = 100 किलो। बेचने से पहले परिवहन लागत घटाकर शुद्ध लाभ की तुलना करें।*`
  } else {
    text = `${comm.image} **${comm.name} Price Information (from SIH Agmarknet Dataset):**
• Benchmark Modal Price: **₹${comm.avgModalPerKg.toFixed(2)}/kg** (₹${(comm.avgModalPerKg * 100).toLocaleString('en-IN')}/Quintal)
• Market Range: ₹${comm.minPerKg.toFixed(1)}/kg – ₹${comm.maxPerKg.toFixed(1)}/kg${mspStr}${trendStr}

📍 **Key Mandi Rates (01/09/2026):**
${mandiListStr || `• ${comm.primaryMandi || 'Primary Mandi'}: ₹${comm.avgModalPerKg.toFixed(2)}/kg`}

💡 *Note: 1 Quintal = 100 kg. Consider transport costs to calculate your net earnings.*`
  }

  const actions = [
    { label: isMr ? 'बाजार तुलना' : isHi ? 'मंडी तुलना' : 'Compare Markets', to: `/app/markets/compare?crop=${comm.id}` },
    { label: isMr ? 'बाजार भाव पाहा' : isHi ? 'मंडी भाव देखें' : 'Market Prices', to: '/app/markets' },
    { label: isMr ? 'खरेदीदार शोधा' : isHi ? 'खरीदार खोजें' : 'Find Buyers', to: '/app/buyers' },
  ]

  return { text, actions }
}

export function replyTo(
  text: string,
  lang: LanguageCode,
  page: string,
  ctx: {
    tomatoStock: number
    tomatoProfit: number
    nextBooking: string
    abcPaid: boolean
    topCrop: string
  },
): ChatMessage {
  const q = text.toLowerCase()
  const isMr = lang === 'mr' || /[\u0900-\u097F]/.test(text)
  const isHi = lang === 'hi'
  const pick = (en: string, mr: string, hi: string) => (isMr ? mr : isHi ? hi : en)

  let textOut = ''
  let source: ChatMessage['source'] = 'LIVE MARKET DATA'
  let actions: ChatMessage['actions'] = []

  // 1. Check for specific commodity price query in our Agmarknet dataset
  const searchResult = searchCommodityData(text, lang)

  if (searchResult.found && searchResult.commodity) {
    const formatted = formatCommodityResponse(searchResult.commodity, lang, text)
    return {
      id: crypto.randomUUID(),
      role: 'assistant',
      text: formatted.text,
      source: 'LIVE MARKET DATA',
      actions: formatted.actions,
    }
  }

  // 2. Category query (e.g. "show fruit prices", "vegetable prices", "pulse prices", "seeds list")
  if (searchResult.categoryMatches && searchResult.categoryMatches.length > 0) {
    const catList = searchResult.categoryMatches
      .map((c) => {
        const local = isMr ? c.nameLocal.mr : isHi ? c.nameLocal.hi : c.name
        return `• ${c.image} **${c.name}** (${local || ''}): ₹${c.avgModalPerKg.toFixed(1)}/kg (₹${(c.avgModalPerKg * 100).toLocaleString('en-IN')}/Qtl)`
      })
      .join('\n')

    textOut = pick(
      `Here are the latest commodity prices from the dataset:\n\n${catList}\n\nAsk about any specific commodity (e.g. "What is the price of Apple?") for full market breakdown and MSP details.`,
      `डेटासेटमधील उपलब्ध बाजार भाव:\n\n${catList}\n\nसविस्तर माहितीसाठी कोणत्याही पिकाचे नाव विचारा (उदा. "सफरचंदाचा भाव काय आहे?").`,
      `डेटासेट से उपलब्ध मंडी भाव:\n\n${catList}\n\nविस्तृत जानकारी के लिए किसी भी फसल का नाम पूछें (उदा. "सेब का भाव क्या है?").`,
    )
    source = 'LIVE MARKET DATA'
    actions = [{ label: pick('View Market Prices', 'बाजार भाव पाहा', 'मंडी भाव देखें'), to: '/app/markets' }]
    return { id: crypto.randomUUID(), role: 'assistant', text: textOut, source, actions }
  }

  // 3. MSP (Minimum Support Price) General Query
  if (/msp|हमीभाव|न्यूनतम समर्थन मूल्य|support price/.test(q)) {
    const mspCrops = AGMARKNET_COMMODITIES.filter((c) => c.msp != null)
    const mspList = mspCrops
      .map((c) => `• ${c.image} **${c.name}**: ₹${c.msp?.toLocaleString('en-IN')}/Qtl (₹${((c.msp ?? 0) / 100).toFixed(2)}/kg)`)
      .join('\n')

    textOut = pick(
      `🏛️ **Govt Minimum Support Prices (MSP 2026-27) from Agmarknet:**\n\n${mspList}\n\nYou can ask about any specific crop for detailed price and mandi arrivals.`,
      `🏛️ **सरकारी हमीभाव (MSP २०२६-२७) Agmarknet अहवालानुसार:**\n\n${mspList}\n\nसविस्तर माहितीसाठी विशिष्ट पिकाचे नाव विचारा.`,
      `🏛️ **सरकारी न्यूनतम समर्थन मूल्य (MSP 2026-27) Agmarknet रिपोर्ट:**\n\n${mspList}\n\nविस्तृत जानकारी के लिए विशिष्ट फसल का नाम पूछें।`,
    )
    source = 'LIVE MARKET DATA'
    actions = [{ label: pick('Compare Markets', 'बाजार तुलना', 'मंडी तुलना'), to: '/app/markets/compare' }]
    return { id: crypto.randomUUID(), role: 'assistant', text: textOut, source, actions }
  }

  // 4. Financial & Stock & App queries
  const tomato = comparisonRows('tomato', 1000)
  const best = tomato[0] || { market: { name: 'Lasalgaon APMC' }, net: 27.5 }

  if (/net margin|निव्वळ|शुद्ध लाभ प्रतिशत/.test(q) && /what|क्या|काय/.test(q)) {
    textOut = pick(
      'Net margin tells you how much of your sales becomes profit after costs. If you earn ₹100 and spend ₹75, profit is ₹25. Your net margin is 25%.',
      'निव्वळ मार्जिन सांगतो की विक्रीपैकी किती रक्कम खर्चा नंतर नफा राहतो. ₹100 कमाई आणि ₹75 खर्च झाले तर नफा ₹25 — म्हणजे 25%.',
      'नेट मार्जिन बताता है बिक्री का कितना हिस्सा खर्च के बाद लाभ बनता है। ₹100 कमाए और ₹75 खर्च हुए तो लाभ ₹25 — यानी 25%।',
    )
    source = 'CALCULATED ESTIMATE'
  } else if (/where should i sell|कुठे विका|कहाँ बेच/.test(q) || /highest|सर्वाधिक|सबसे/.test(q)) {
    textOut = pick(
      `Recommendation (estimated, based on available dataset): ${best.market.name} offers about ₹${best.net.toFixed(2)}/kg net after transport — not just the highest selling price.`,
      `शिफारस (अंदाजित): ${best.market.name} मध्ये वाहतूक वजा करता अंदाजे ₹${best.net.toFixed(2)}/kg निव्वळ परतावा मिळतो.`,
      `सुझाव (अनुमानित): ${best.market.name} में ढुलाई के बाद लगभग ₹${best.net.toFixed(2)}/kg शुद्ध रिटर्न मिलता है।`,
    )
    source = 'AI RECOMMENDATION'
    actions = [{ label: pick('Smart Advisor', 'स्मार्ट सल्लागार', 'स्मार्ट एडवाइजर'), to: '/app/advisor' }]
  } else if (/who is buying|खरेदीदार|खरीद रहा|abc/.test(q) && /pay|पैसे|paid|भरणा/.test(q)) {
    textOut = pick(
      ctx.abcPaid
        ? 'ABC Foods payment is marked paid in your records.'
        : '₹30,000 from ABC Foods is still processing. Expected credit: 4 Sep 2026. This is a farmer record — not a bank confirmation.',
      ctx.abcPaid ? 'ABC Foods ची रक्कम तुमच्या नोंदीत जमा दाखवली आहे.' : 'ABC Foods कडून ₹30,000 प्रक्रिया सुरू आहे. अपेक्षित: ४ सप्टेंबर २०२६.',
      ctx.abcPaid ? 'ABC Foods का भुगतान आपकी नोंद में जमा है.' : 'ABC Foods से ₹30,000 प्रोसेसिंग में है। अपेक्षित: 4 सितंबर 2026।',
    )
    source = 'FARMER RECORD'
    actions = [{ label: 'Payments', to: '/app/payments' }]
  } else if (/who is buying|खरेदी|buyer/.test(q)) {
    textOut = pick(
      'ABC Foods Pvt. Ltd. (verified) wants 5,000 kg tomato at ₹30/kg, 32 km away, payment within 3 days.',
      'ABC Foods Pvt. Ltd. (सत्यापित) ५,००० kg टोमॅटो ₹३०/kg ने मागत आहेत. अंतर ३२ किमी, पेमेंट ३ दिवसांत.',
      'ABC Foods Pvt. Ltd. (सत्यापित) 5,000 kg टमाटर ₹30/kg पर चाहती है। दूरी 32 किमी, भुगतान 3 दिनों में।',
    )
    source = 'LIVE MARKET DATA'
    actions = [{ label: pick('Find Buyers', 'खरेदीदार शोधा', 'खरीदार खोजें'), to: '/app/buyers' }]
  } else if (/profit|नफा|लाभ/.test(q) && /tomato|टोमॅटो|टमाटर/.test(q)) {
    textOut = pick(
      `Based on the information you entered, tomato estimated net profit is about ₹${(ctx.tomatoProfit / 100000).toFixed(2)} lakh. This is a calculated estimate.`,
      `तुमच्या नोंदीनुसार टोमॅटोमधून अंदाजे ₹${(ctx.tomatoProfit / 100000).toFixed(2)} लाख निव्वळ नफा आहे.`,
      `आपकी नोंद के अनुसार टमाटर से अनुमानित शुद्ध लाभ लगभग ₹${(ctx.tomatoProfit / 100000).toFixed(2)} लाख है।`,
    )
    source = 'CALCULATED ESTIMATE'
    actions = [{ label: 'Finance', to: '/app/finance' }]
  } else if (/stock|शिल्लक|स्टॉक|किती टोमॅटो|kitna tomato/.test(q)) {
    textOut = pick(
      `You currently have ${ctx.tomatoStock.toLocaleString('en-IN')} kg tomato available in your farm inventory.`,
      `तुमच्याकडे सध्या ${ctx.tomatoStock.toLocaleString('en-IN')} kg टोमॅटो साठा उपलब्ध आहे.`,
      `आपके पास अभी ${ctx.tomatoStock.toLocaleString('en-IN')} kg टमाटर स्टॉक उपलब्ध है।`,
    )
    source = 'FARMER RECORD'
    actions = [{ label: 'Stock', to: '/app/stock' }]
  } else if (/break-even|समतोल|ब्रेक/.test(q)) {
    textOut = pick(
      'Your break-even price for tomato is ₹8.75/kg (total cost ÷ expected production). Current market modal price is ₹28-29/kg.',
      'टोमॅटोचा समतोल भाव ₹८.७५/kg आहे. सध्याचा बाजार भाव अंदाजे ₹२८-२९/kg आहे.',
      'टमाटर का ब्रेक-इवन भाव ₹8.75/kg है। मौजूदा बाजार भाव लगभग ₹28-29/kg है।',
    )
    source = 'CALCULATED ESTIMATE'
  } else if (/most profitable|सर्वाधिक नफा|सबसे लाभ/.test(q)) {
    textOut = pick(
      `${ctx.topCrop} generated your highest profit this season based on sales and cost records.`,
      `या हंगामात ${ctx.topCrop} ने सर्वाधिक नफा मिळवून दिला आहे.`,
      `इस सीजन में ${ctx.topCrop} से सबसे अधिक लाभ प्राप्त हुआ है।`,
    )
    source = 'FARMER RECORD'
  } else if (/procurement|टोकन|booking|बुकिंग/.test(q)) {
    textOut = pick(
      `Your next procurement booking: ${ctx.nextBooking}.`,
      `तुमची पुढील खरेदी बुकिंग: ${ctx.nextBooking}.`,
      `आपकी अगली खरीद बुकिंग: ${ctx.nextBooking}.`,
    )
    source = 'FARMER RECORD'
    actions = [{ label: 'Procurement', to: '/app/procurement' }]
  } else if (page.includes('finance')) {
    textOut = pick(
      'On this finance page I can explain revenue, cost, net profit, net margin, ROI, and break-even in simple terms. What would you like to check?',
      'या अर्थ पृष्ठावर मी उत्पन्न, खर्च, नफा आणि समतोल भाव सोप्या भाषेत सांगू शकतो. काय पाहायचे?',
      'इस वित्त पेज पर मैं आय, खर्च, लाभ और ब्रेक-इवन सरल भाषा में बता सकता हूँ। क्या देखना चाहते हैं?',
    )
    source = 'AI RECOMMENDATION'
  } else if (page.includes('market')) {
    textOut = pick(
      'You are on the Market Prices page. Ask for prices of any fruit (Apple, Banana, Orange, Mango, Grapes, Pomegranate), vegetable (Tomato, Onion, Garlic, Ginger, Brinjal, Potato, Cauliflower), pulse (Chana, Moong, Urad, Tur), or seed (Mustard, Soyabean, Groundnut, Cotton, Cumin)!',
      'तुम्ही बाजार भाव पानावर आहात. कोणत्याही फळाचा (सफरचंद, केळी, संत्री, आंबा, डाळिंब), भाजीपाल्याचा (टोमॅटो, कांदा, लसूण, आले, वांगी, बटाटा), डाळींचा (तूर, मूग, उडीद, हरभरा) किंवा बियाण्यांचा (सोयाबीन, कापूस, भुईमूग, मोहरी, जिरे) भाव विचारा!',
      'आप मंडी भाव पेज पर हैं। किसी भी फल (सेब, केला, संतरा, आम, अनार), सब्जी (टमाटर, प्याज, लहसुन, अदरक, बैंगन, आलू), दाल (अरहर, मूंग, उड़द, चना) या बीज (सोयाबीन, कपास, मूंगफली, सरसों, जीरा) का भाव पूछें!',
    )
    source = 'LIVE MARKET DATA'
    actions = [{ label: pick('Compare Markets', 'बाजार तुलना', 'मंडी तुलना'), to: '/app/markets/compare' }]
  } else {
    textOut = pick(
      'Namaste! I am MandiMitra. You can ask me the live market price and MSP of ANY fruit, vegetable, pulse, grain, or seed across India (e.g. "What is the price of Apple?", "Garlic price in Pune", "Soyabean MSP", "Onion rate today"). How can I help you?',
      'नमस्ते! मी मंडीमित्र आहे. तुम्ही मला भारतातील कोणत्याही फळ, भाजीपाला, डाळी, धान्य किंवा बियाण्यांचे थेट बाजार भाव आणि हमीभाव विचारू शकता (उदा. "सफरचंदाचा भाव काय आहे?", "पुण्यातील लसणाचा भाव", "सोयाबीन हमीभाव", "आज कांद्याचा दर काय?").',
      'नमस्ते! मैं मंडीमित्र हूँ। आप मुझसे भारत भर के किसी भी फल, सब्जी, दाल, अनाज या बीज का लाइव मंडी भाव व MSP पूछ सकते हैं (जैसे "सेब का भाव क्या है?", "पुणे में लहसुन का भाव", "सोयाबीन का समर्थन मूल्य", "आज प्याज का रेट").',
    )
    source = 'LIVE MARKET DATA'
    actions = [{ label: pick('Market Prices', 'बाजार भाव', 'मंडी भाव'), to: '/app/markets' }]
  }

  return {
    id: crypto.randomUUID(),
    role: 'assistant',
    text: textOut,
    source,
    actions,
  }
}

export { crops, markets }
