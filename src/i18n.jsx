import { createContext, useContext, useState, useEffect, useMemo, Fragment } from 'react';

// Tamil translations, keyed by the English text. DRAFT: have a native Tamil speaker review before launch.
const ta = {
  // nav / layout
  "Home": "முகப்பு", "About": "எங்களைப் பற்றி", "Services": "சேவைகள்", "Portfolio": "படைப்புகள்", "Packages": "பேக்கேஜ்கள்", "Contact": "தொடர்புக்கு",
  "Let's talk": "பேசலாம்",
  "FREEZE YOUR MEMORIES": "உங்கள் நினைவுகளை உறைய வையுங்கள்",
  "We turn fleeting moments into memories\nyou can return to, again and again.": "நொடிப்பொழுது தருணங்களை, மீண்டும் மீண்டும்\nதிரும்பிப் பார்க்கக்கூடிய நினைவுகளாக மாற்றுகிறோம்.",
  "EXPLORE": "ஆராயுங்கள்", "SAY HELLO": "வணக்கம் சொல்லுங்கள்", "FOLLOW ALONG": "எங்களைப் பின்தொடருங்கள்",
  "Videos": "வீடியோக்கள்", "Birthday": "பிறந்தநாள்", "Puberty": "பூப்புனித நீராட்டு விழா", "Coming soon. New stories are being added.": "விரைவில். புதிய பதிவுகள் சேர்க்கப்படுகின்றன.",
  "PRICE GUIDE": "கட்டண வழிகாட்டி", "Indicative ranges. Your final quote depends on your events, crew and deliverables.": "இது தோராயமான கட்டண வரம்பு. இறுதி கட்டணம் உங்கள் நிகழ்வுகள், குழு மற்றும் வழங்கல்களைப் பொறுத்தது.",
  "Candid photography": "கேண்டிட் புகைப்படம்", "Album (per sheet)": "ஆல்பம் (ஒரு தாளுக்கு)", "Rating & reviews on Google": "கூகுளில் மதிப்பீடு மற்றும் விமர்சனங்கள்",
  "All rights reserved.": "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
  "Chat with us": "வாட்ஸ்அப்பில் பேசுங்கள்",
  "Every day · 10:00 AM – 8:00 PM": "தினமும் · காலை 10:00 – இரவு 8:00",
  // hero
  "PHOTOGRAPHY · CINEMATOGRAPHY": "புகைப்படம் · ஒளிப்பதிவு",
  "Every picture\nholds a *feeling.*": "ஒவ்வொரு படமும்\nஒரு *உணர்வைச்* சுமக்கிறது.",
  "All types of photo and video services under one roof. Life moves beautifully fast. We are here to help you keep the moments that matter.": "அனைத்து வகையான புகைப்பட மற்றும் வீடியோ சேவைகளும் ஒரே இடத்தில். வாழ்க்கை அழகாக வேகமாக நகர்கிறது. முக்கியமான தருணங்களைப் பாதுகாத்து வைக்க நாங்கள் உதவுகிறோம்.",
  "Explore our work": "எங்கள் படைப்புகளைப் பாருங்கள்", "Discover what we do": "எங்கள் சேவைகளை அறியுங்கள்",
  "THE BEGINNING OF YOUR STORY": "உங்கள் கதையின் தொடக்கம்", "SCROLL TO EXPLORE": "கீழே செல்லுங்கள்",
  // home
  "A LITTLE ABOUT US": "எங்களைப் பற்றி சிறிது",
  "More than photographs.\n*Memories with meaning.*": "வெறும் புகைப்படங்கள் அல்ல.\n*பொருள் நிறைந்த நினைவுகள்.*",
  "Since 2015, PICSTORY has been documenting life's milestones with a thoughtful eye and a personal touch. We create photography and films of every kind, from grand celebrations to beautifully ordinary moments, because we believe every story deserves to be remembered.": "2015 முதல் PICSTORY, வாழ்க்கையின் முக்கிய தருணங்களை கவனத்துடனும் தனிப்பட்ட அக்கறையுடனும் பதிவு செய்து வருகிறது. பிரமாண்டமான கொண்டாட்டங்கள் முதல் அழகான அன்றாட தருணங்கள் வரை, எல்லா வகையான புகைப்படங்களையும் வீடியோக்களையும் உருவாக்குகிறோம். ஒவ்வொரு கதையும் நினைவில் நிற்கத் தகுதியானது என்று நம்புகிறோம்.",
  "Get to know PICSTORY": "PICSTORY பற்றி அறிந்து கொள்ளுங்கள்", "EST. 2015": "நிறுவப்பட்டது 2015",
  "WHAT WE DO": "நாங்கள் செய்வது", "Made of moments.\n*Made to last.*": "தருணங்களால் உருவானது.\n*நிலைத்து நிற்க உருவானது.*", "All services": "அனைத்து சேவைகள்",
  "SELECTED STORIES": "தேர்ந்தெடுத்த கதைகள்", "A glimpse through\n*our lens.*": "எங்கள் லென்ஸ் வழியே\n*ஒரு பார்வை.*", "View the portfolio": "படைப்புகளைப் பார்க்க",
  "THE PICSTORY APPROACH": "PICSTORY அணுகுமுறை",
  "Present in the moment.\n*Thoughtful behind the lens.*": "தருணத்தில் முழுமையாக இருப்போம்.\n*லென்ஸின் பின்னால் அக்கறையுடன்.*",
  "We take time to understand your people, your plans and what matters most. The result is imagery that feels natural, personal and unmistakably yours.": "உங்கள் மனிதர்களையும், திட்டங்களையும், உங்களுக்கு மிக முக்கியமானவற்றையும் புரிந்துகொள்ள நேரம் எடுத்துக்கொள்கிறோம். இதன் விளைவாக இயல்பான, தனிப்பட்ட, முழுமையாக உங்களுடையதாக உணரக்கூடிய படங்கள் கிடைக்கின்றன.",
  "Why PICSTORY": "ஏன் PICSTORY",
  "LET'S MAKE IT LAST": "நினைவுகள் நிலைக்கட்டும்",
  "Your moments are one of a kind.\n*Let's tell the story.*": "உங்கள் தருணங்கள் தனித்துவமானவை.\n*அந்தக் கதையைச் சொல்வோம்.*",
  "Share your date and what you're planning. We'll get back to you quickly to talk through the details.": "உங்கள் தேதி மற்றும் திட்டங்களைப் பகிருங்கள். விவரங்களைப் பேச விரைவில் உங்களைத் தொடர்பு கொள்வோம்.",
  "Tiruppur, Tamil Nadu": "திருப்பூர், தமிழ்நாடு",
  // CTA
  "Have a story in mind?": "உங்கள் மனதில் ஒரு கதை இருக்கிறதா?",
  "Tell us what you are celebrating. We would love to hear about it.": "நீங்கள் எதைக் கொண்டாடுகிறீர்கள் என்று சொல்லுங்கள். கேட்க ஆவலாக இருக்கிறோம்.",
  "Start a conversation": "உரையாடலைத் தொடங்குங்கள்",
  "Not sure what you need?": "என்ன தேவை என்று தெரியவில்லையா?",
  "Tell us a little about your occasion and we'll help you find the right fit.": "உங்கள் நிகழ்வைப் பற்றி சிறிது சொல்லுங்கள், சரியான தேர்வைக் கண்டறிய உதவுகிறோம்.",
  "Could your story be next?": "அடுத்த கதை உங்களுடையதாக இருக்கலாமா?",
  "Let's find the right fit.": "சரியான தேர்வைக் கண்டறிவோம்.",
  "Share your date, venue and what you'd like us to capture.": "உங்கள் தேதி, இடம் மற்றும் நாங்கள் பதிவு செய்ய வேண்டியவற்றைப் பகிருங்கள்.",
  // form
  "SEND AN ENQUIRY": "விசாரணை அனுப்புங்கள்", "Your name": "உங்கள் பெயர்", "Enter your name": "பெயரை உள்ளிடவும்",
  "Phone number": "தொலைபேசி எண்", "Your contact number": "உங்கள் தொடர்பு எண்",
  "What are you looking for?": "உங்களுக்கு என்ன தேவை?", "Choose a service": "சேவையைத் தேர்ந்தெடுக்கவும்",
  "Wedding photography": "திருமண புகைப்படம்", "Wedding cinematography": "திருமண ஒளிப்பதிவு", "Pre-wedding": "திருமணத்திற்கு முந்தைய படப்பிடிப்பு",
  "Maternity / Baby": "மகப்பேறு / குழந்தைகள்", "Event photography": "நிகழ்வு புகைப்படம்", "Other": "மற்றவை",
  "Event date": "நிகழ்வு தேதி", "Tell us a little more": "இன்னும் சிறிது சொல்லுங்கள்", "Venue, occasion, questions...": "இடம், நிகழ்வு, கேள்விகள்...",
  "Email address": "மின்னஞ்சல் முகவரி", "Mobile number": "மொபைல் எண்", "Your mobile number": "உங்கள் மொபைல் எண்", "Location": "இடம்", "City or venue": "ஊர் அல்லது இடம்",
  "Enquiry submitted!": "விசாரணை சமர்ப்பிக்கப்பட்டது!", "thank you! We have received your details and will get in touch with you soon.": "நன்றி! உங்கள் விவரங்களைப் பெற்றோம். விரைவில் உங்களைத் தொடர்பு கொள்வோம்.", "Close": "மூடு",
  "CLIENT STORIES": "வாடிக்கையாளர் கதைகள்", "Kind words from\n*our clients.*": "எங்கள் வாடிக்கையாளர்களின்\n*அன்பான வார்த்தைகள்.*", "Read all reviews on Google": "கூகுளில் அனைத்து மதிப்புரைகளையும் படிக்க", "Google review": "கூகுள் மதிப்புரை",
  "Send on WhatsApp": "வாட்ஸ்அப்பில் அனுப்புங்கள்", "Send by email": "மின்னஞ்சலில் அனுப்புங்கள்",
  "This form opens WhatsApp or your email app with your enquiry details. Nothing is stored on this website.": "இந்த படிவம் உங்கள் விவரங்களுடன் வாட்ஸ்அப் அல்லது மின்னஞ்சலைத் திறக்கும். இந்த இணையதளத்தில் எதுவும் சேமிக்கப்படாது.",
  // services
  "Wedding Photography": "திருமண புகைப்படம்", "Wedding Films": "திருமண வீடியோ", "Maternity & Baby": "மகப்பேறு மற்றும் குழந்தைகள்",
  "Events & Celebrations": "நிகழ்வுகள் மற்றும் கொண்டாட்டங்கள்", "Portraits & Lifestyle": "போர்ட்ரெய்ட் மற்றும் லைஃப்ஸ்டைல்",
  "Honest, heartfelt frames from every part of your celebration.": "உங்கள் கொண்டாட்டத்தின் ஒவ்வொரு பகுதியிலிருந்தும் இயல்பான, மனதைத் தொடும் காட்சிகள்.",
  "Your day, told through a beautifully crafted film.": "அழகாக உருவாக்கிய திரைப்படம் வழியே உங்கள் நாளின் கதை.",
  "A relaxed session that tells your story together.": "உங்கள் இருவரின் கதையைச் சொல்லும் இனிமையான படப்பிடிப்பு.",
  "The little details and big feelings worth keeping.": "பாதுகாக்கத் தகுந்த சிறு விவரங்களும் பெரிய உணர்வுகளும்.",
  "People, energy and moments as they naturally unfold.": "மனிதர்கள், உற்சாகம், தருணங்கள் இயல்பாக நடக்கும்போதே.",
  "Thoughtful portraits with personality and feeling.": "ஆளுமையும் உணர்வும் நிறைந்த அக்கறையான போர்ட்ரெய்ட்கள்.",
  "WHAT WE CAN CREATE TOGETHER": "இணைந்து உருவாக்கக்கூடியவை",
  "Your moments.\n*Our point of view.*": "உங்கள் தருணங்கள்.\n*எங்கள் பார்வை.*",
  "From once-in-a-lifetime celebrations to the everyday milestones worth holding onto, find the right way to tell your story.": "வாழ்வில் ஒருமுறை வரும் கொண்டாட்டங்கள் முதல் பாதுகாக்கத் தகுந்த அன்றாட மைல்கற்கள் வரை, உங்கள் கதையைச் சொல்ல சரியான வழியைக் கண்டறியுங்கள்.",
  "SERVICE": "சேவை", "Enquire about this service": "இந்த சேவை பற்றி விசாரிக்க",
  // portfolio
  "A COLLECTION OF MOMENTS": "தருணங்களின் தொகுப்பு",
  "Stories, seen\n*through our lens.*": "எங்கள் லென்ஸ் வழியே\n*பார்த்த கதைகள்.*",
  "A selection of celebrations, connections and little moments we've had the joy of documenting.": "நாங்கள் மகிழ்ச்சியுடன் பதிவு செய்த கொண்டாட்டங்கள், உறவுகள், சிறு தருணங்களின் தேர்வு.",
  "All": "அனைத்தும்", "Weddings": "திருமணங்கள்", "Events": "நிகழ்வுகள்", "Baby & Maternity": "குழந்தைகள் & மகப்பேறு", "Outdoor": "வெளிப்புறம்", "360° Views": "360° காட்சிகள்",
  "Watch more on our YouTube channel": "எங்கள் யூடியூப் சேனலில் மேலும் பாருங்கள்",
  "A day to remember": "மறக்க முடியாத நாள்", "The quiet in-between": "அமைதியான இடைவெளி", "Celebration in motion": "இயக்கத்தில் கொண்டாட்டம்",
  "A new beginning": "புதிய தொடக்கம்", "Golden hour together": "ஒன்றாக பொன்மாலை", "The wedding film": "திருமணத் திரைப்படம்",
  // packages
  "THOUGHTFUL OPTIONS, MADE PERSONAL": "அக்கறையான தேர்வுகள், உங்களுக்காக",
  "The right way\n*to remember.*": "நினைவுகூர\n*சரியான வழி.*",
  "Every celebration has its own rhythm. Explore our starting package ideas and speak with us for a quote shaped around your plans.": "ஒவ்வொரு கொண்டாட்டத்துக்கும் தனி தாளம் உண்டு. எங்கள் தொடக்க பேக்கேஜ் யோசனைகளைப் பாருங்கள்; உங்கள் திட்டத்துக்கேற்ற விலைப்புள்ளிக்கு எங்களிடம் பேசுங்கள்.",
  "A POPULAR CHOICE": "பிரபலமான தேர்வு", "PICSTORY COLLECTION": "PICSTORY தொகுப்பு",
  "Classic": "கிளாசிக்", "Premium": "பிரீமியம்", "Signature": "சிக்னேச்சர்", "Luxury": "லக்ஸரி",
  "Coverage of your celebration": "உங்கள் கொண்டாட்டத்தின் முழுமையான பதிவு",
  "Photography and film, beautifully balanced": "புகைப்படமும் திரைப்படமும், அழகான சமநிலையில்",
  "A fuller team for a fuller story": "முழுமையான கதைக்கு முழுமையான குழு",
  "The most complete PICSTORY experience": "மிக முழுமையான PICSTORY அனுபவம்",
  "Request a quote": "விலைப்புள்ளி கேளுங்கள்",
  "Traditional photography": "பாரம்பரிய புகைப்படம்", "Traditional videography": "பாரம்பரிய வீடியோ",
  "Edited digital videography": "எடிட் செய்த டிஜிட்டல் வீடியோ", "Classic album": "கிளாசிக் ஆல்பம்",
  "Candid & traditional photography": "கேண்டிட் மற்றும் பாரம்பரிய புகைப்படம்", "Traditional video + cinematic film": "பாரம்பரிய வீடியோ + சினிமாட்டிக் படம்",
  "Social media reels": "சமூக ஊடக ரீல்ஸ்", "Premium album": "பிரீமியம் ஆல்பம்",
  "Expanded candid & traditional crew": "விரிவான கேண்டிட் மற்றும் பாரம்பரிய குழு", "Cinematic film & reels": "சினிமாட்டிக் படம் மற்றும் ரீல்ஸ்",
  "Complimentary outdoor couple shoot": "இலவச வெளிப்புற ஜோடி படப்பிடிப்பு", "Signature album": "சிக்னேச்சர் ஆல்பம்",
  "Our largest crew & creative lead": "எங்கள் மிகப்பெரிய குழு மற்றும் கிரியேட்டிவ் தலைவர்", "Cinematic film, reels & highlights": "சினிமாட்டிக் படம், ரீல்ஸ் மற்றும் ஹைலைட்ஸ்",
  "Drone aerial coverage": "ட்ரோன் வான்வழிப் பதிவு", "Magazine album & full-day outdoor shoot": "மேகசின் ஆல்பம் மற்றும் முழு நாள் வெளிப்புற படப்பிடிப்பு",
  "Enquire about this": "இதைப் பற்றி விசாரிக்க",
  "ADD-ONS & EXTRAS": "கூடுதல் சேவைகள்", "Pre-wedding / outdoor shoot": "திருமணத்திற்கு முந்தைய / வெளிப்புற படப்பிடிப்பு",
  "Additional photographer or videographer": "கூடுதல் புகைப்படக்காரர் அல்லது வீடியோகிராபர்", "Same-day teaser reel": "அதே நாள் டீசர் ரீல்",
  "Extra albums & prints": "கூடுதல் ஆல்பங்கள் மற்றும் பிரிண்ட்கள்", "Private online gallery": "தனிப்பட்ட ஆன்லைன் கேலரி",
  "Digital invitations": "டிஜிட்டல் அழைப்பிதழ்கள்", "Travel outside Tiruppur": "திருப்பூருக்கு வெளியே பயணம்",
  "HOW IT WORKS": "எப்படி செயல்படுகிறது",
  "Enquire": "விசாரிக்கவும்", "Call, WhatsApp or send the form with your date and plans.": "அழைக்கவும், வாட்ஸ்அப் செய்யவும் அல்லது உங்கள் தேதி, திட்டங்களுடன் படிவத்தை அனுப்பவும்.",
  "Consult": "ஆலோசனை", "We talk through your people, venue and what matters most.": "உங்கள் மனிதர்கள், இடம், மிக முக்கியமானவற்றைப் பற்றி பேசுகிறோம்.",
  "Plan & book": "திட்டமிட்டு முன்பதிவு", "You receive a tailored quote. An advance confirms your date.": "உங்களுக்கேற்ற விலைப்புள்ளி கிடைக்கும். முன்பணம் செலுத்தினால் தேதி உறுதியாகும்.",
  "Create & deliver": "உருவாக்கி வழங்குதல்", "We shoot, edit with care and deliver your memories.": "படம்பிடித்து, கவனமாக எடிட் செய்து, உங்கள் நினைவுகளை வழங்குகிறோம்.",
  "Looking for something specific?": "குறிப்பிட்ட ஏதேனும் தேவையா?",
  "We can discuss custom combinations, additional events, albums and other requirements.": "தனிப்பயன் தொகுப்புகள், கூடுதல் நிகழ்வுகள், ஆல்பங்கள் மற்றும் பிற தேவைகளைப் பற்றி பேசலாம்.",
  "Ask for a custom quote": "தனிப்பயன் விலைப்புள்ளி கேளுங்கள்",
  // about
  "THE PEOPLE BEHIND THE PICTURES": "படங்களுக்குப் பின்னால் இருப்பவர்கள்",
  "A love for stories.\n*A life behind the lens.*": "கதைகள் மீது காதல்.\n*லென்ஸின் பின்னால் ஒரு வாழ்க்கை.*",
  "At PICSTORY, we believe the most meaningful photographs do more than show how a moment looked. They bring back how it felt.": "PICSTORY-யில், அர்த்தமுள்ள புகைப்படங்கள் ஒரு தருணம் எப்படி இருந்தது என்பதை மட்டும் காட்டுவதில்லை; அது எப்படி உணரப்பட்டது என்பதையும் மீண்டும் கொண்டு வருகின்றன என்று நம்புகிறோம்.",
  "OUR STORY · SINCE 2015": "எங்கள் கதை · 2015 முதல்",
  "Rooted in passion.\n*Driven by people.*": "ஆர்வத்தில் வேரூன்றியது.\n*மனிதர்களால் இயக்கப்படுவது.*",
  "What began with a love for capturing life's little details has grown into a photography and cinematography studio serving people and celebrations in and around Tiruppur.": "வாழ்க்கையின் சிறு விவரங்களைப் படம்பிடிக்கும் ஆர்வத்தில் தொடங்கியது, இன்று திருப்பூர் மற்றும் சுற்றுவட்டாரத்தில் மக்களுக்கும் கொண்டாட்டங்களுக்கும் சேவை செய்யும் புகைப்பட மற்றும் ஒளிப்பதிவு ஸ்டுடியோவாக வளர்ந்துள்ளது.",
  "We approach every assignment with curiosity, care and respect for the people in front of our camera. Your story is never just another project to us.": "ஒவ்வொரு பணியையும் ஆர்வத்துடனும் அக்கறையுடனும், கேமரா முன் இருப்பவர்கள் மீதான மரியாதையுடனும் அணுகுகிறோம். உங்கள் கதை எங்களுக்கு ஒருபோதும் இன்னொரு திட்டம் மட்டுமல்ல.",
  "WHAT GUIDES US": "எங்களை வழிநடத்துவது",
  "Be present": "தருணத்தில் இருங்கள்", "The best moments often happen between the planned ones. We look for them.": "சிறந்த தருணங்கள் பெரும்பாலும் திட்டமிட்டவற்றுக்கு இடையே நடக்கின்றன. அவற்றைத் தேடுகிறோம்.",
  "Keep it personal": "தனிப்பட்டதாக வைத்திருங்கள்", "Every person and celebration is different. Your photographs should feel that way too.": "ஒவ்வொரு நபரும் கொண்டாட்டமும் வேறுபட்டவை. உங்கள் புகைப்படங்களும் அப்படியே உணரப்பட வேண்டும்.",
  "Care about the details": "விவரங்களில் அக்கறை", "From the first conversation to the final delivery, every detail matters.": "முதல் உரையாடல் முதல் இறுதி வழங்கல் வரை ஒவ்வொரு விவரமும் முக்கியம்.",
  // contact
  "WE'D LOVE TO HEAR FROM YOU": "உங்களிடமிருந்து கேட்க விரும்புகிறோம்",
  "Let's make\n*something memorable.*": "மறக்க முடியாத ஒன்றை\n*உருவாக்குவோம்.*",
  "Tell us what you're planning, ask a question or simply say hello. We'll take it from there.": "உங்கள் திட்டத்தைச் சொல்லுங்கள், கேள்வி கேளுங்கள் அல்லது வணக்கம் சொல்லுங்கள். மீதியை நாங்கள் பார்த்துக்கொள்கிறோம்.",
  "VISIT OR CONNECT": "வருகை அல்லது தொடர்பு", "Our studio": "எங்கள் ஸ்டுடியோ", "Get directions ↗": "வழி காட்டி ↗",
  "Call / WhatsApp": "அழைப்பு / வாட்ஸ்அப்", "Email": "மின்னஞ்சல்", "Working hours": "வேலை நேரம்", "Open Google Maps": "கூகுள் மேப்பில் திறக்க"
};
const dict = { ta };
const Ctx = createContext({ lang: 'en', setLang() {}, t: (s) => s, r: (s) => s });

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => (typeof localStorage !== 'undefined' && localStorage.getItem('lang')) || 'en');
  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);
  const value = useMemo(() => {
    const t = (s) => (lang === 'en' ? s : dict[lang]?.[s] ?? s);
    // rich text: "\n" becomes <br/>, *word* becomes <em>
    const r = (s) =>
      t(s).split('\n').map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split(/\*(.+?)\*/g).map((part, j) => (j % 2 ? <em key={j}>{part}</em> : part))}
        </Fragment>
      ));
    return { lang, setLang, t, r };
  }, [lang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
