
(() => {
    const questionBank = {
        biology: [
            ["Hujayraning boshqaruv markazi qaysi?", ["Yadro", "Membrana", "Sitoplazma", "Vakuola"], 0, "Yadro hujayra faoliyatini boshqaradi."],
            ["Fotosintez qaysi organoidda sodir bo‘ladi?", ["Mitoxondriya", "Xloroplast", "Ribosoma", "Yadro"], 1, "Xloroplast tarkibidagi xlorofill yorug‘lik energiyasini qabul qiladi."],
            ["Inson organizmida qon aylanishini qaysi organ ta’minlaydi?", ["O‘pka", "Jigar", "Yurak", "Buyrak"], 2, "Yurak qonni qon tomirlari bo‘ylab haydaydi."],
            ["O‘simliklar fotosintez jarayonida qaysi gazni yutadi?", ["Kislorod", "Azot", "Vodorod", "Karbonat angidrid"], 3, "Fotosintezda o‘simliklar karbonat angidridni yutadi."],
            ["Inson nafas olishining asosiy organi qaysi?", ["O‘pka", "Oshqozon", "Buyrak", "Yurak"], 0, "O‘pkada gaz almashinuvi sodir bo‘ladi."],
            ["Irsiy axborot asosan qayerda saqlanadi?", ["Suvda", "DNKda", "Yog‘da", "Kraxmalda"], 1, "DNK organizmning irsiy axborotini saqlaydi."],
            ["Qonning qizil rangini nima belgilaydi?", ["Insulin", "Keratin", "Gemoglobin", "Kalsiy"], 2, "Gemoglobin tarkibidagi temir qonning qizil rangini beradi."],
            ["O‘simlik ildizining asosiy vazifasi nima?", ["Gul hosil qilish", "Urug‘ tarqatish", "Changlanish", "Suv va mineral moddalarni shimish"], 3, "Ildiz tuproqdan suv va mineral moddalarni oladi."],
            ["Inson tanasidagi eng katta organ qaysi?", ["Teri", "Yurak", "Jigar", "O‘pka"], 0, "Teri tanani tashqi muhitdan himoya qiladi."],
            ["Fotosintez uchun nimalar zarur?", ["Faqat suv", "Yorug‘lik, suv va karbonat angidrid", "Faqat kislorod", "Tuproq va azot"], 1, "Fotosintez yorug‘lik, suv va karbonat angidrid ishtirokida kechadi."],
            ["Qaysi qon hujayralari organizmni infeksiyalardan himoya qiladi?", ["Eritrotsitlar", "Trombotsitlar", "Leykotsitlar", "Neyronlar"], 2, "Leykotsitlar immun himoyada qatnashadi."],
            ["O‘simlik bargiga yashil rang beruvchi modda nima?", ["Gemoglobin", "Melanin", "Keratin", "Xlorofill"], 3, "Xlorofill yorug‘lik energiyasini yutuvchi yashil pigmentdir."],
            ["Oziq zanjirida ishlab chiqaruvchilar kimlar?", ["Yashil o‘simliklar", "Yirtqichlar", "Zamburug‘lar", "Parazitlar"], 0, "O‘simliklar quyosh energiyasidan foydalanib organik modda hosil qiladi."],
            ["Inson skeletining asosiy vazifalaridan biri nima?", ["Ovqat hazm qilish", "Tanaga tayanch bo‘lish", "Qon ishlab chiqarishni to‘xtatish", "Havo almashinuvi"], 1, "Skelet tanaga shakl va tayanch beradi hamda ichki organlarni himoya qiladi."],
            ["Qaysi organizmlar parchalovchilar hisoblanadi?", ["Baliqlar", "Qushlar", "Bakteriyalar va zamburug‘lar", "Sudralib yuruvchilar"], 2, "Ular o‘lik organik moddalarni parchalab, moddalarni tabiatga qaytaradi."],
            ["Asalarilar o‘simliklarga qanday foyda keltiradi?", ["Tuproqni quritadi", "Suvni bug‘latadi", "Ildizni kesadi", "Changlanishga yordam beradi"], 3, "Asalarilar gul changini ko‘chirib, changlanishga yordam beradi."],
            ["Buyrakning asosiy vazifasi nima?", ["Qonni filtrlash", "Ovqatni maydalash", "Havo yutish", "Gormonlarni hazm qilish"], 0, "Buyrak qondan ortiqcha moddalarni ajratib, siydik hosil qiladi."],
            ["Ekotizim nima?", ["Faqat hayvonlar guruhi", "Tirik organizmlar va ularning muhiti", "Faqat o‘simliklar", "Faqat suv havzasi"], 1, "Ekotizim tirik organizmlar va jonsiz muhitning o‘zaro aloqasidir."],
            ["Odamda nechta o‘pka bo‘lagi mavjud?", ["Bitta", "Uchta", "Ikkita o‘pka", "To‘rtta"], 2, "Insonda o‘ng va chap o‘pka mavjud."],
            ["Qaysi hayvon sutemizuvchilar guruhiga kiradi?", ["Timsoh", "Baqa", "Kapalak", "Delfin"], 3, "Delfin bolalarini sut bilan oziqlantiradi va sutemizuvchi hisoblanadi."],
            ["Urug‘ning unishi uchun odatda nima kerak?", ["Suv, kislorod va mos harorat", "Faqat kuchli yorug‘lik", "Faqat qum", "Faqat o‘g‘it"], 0, "Urug‘ unishi uchun namlik, kislorod va mos harorat muhim."],
            ["Oziq moddalarni qonga asosan qaysi organ so‘radi?", ["Oshqozon", "Ingichka ichak", "Qizilo‘ngach", "Yo‘g‘on ichak"], 1, "Oziq moddalarning katta qismi ingichka ichakda so‘riladi."],
            ["Neyron nima?", ["Qon tomiri", "Mushak turi", "Asab hujayrasi", "Suyak hujayrasi"], 2, "Neyron nerv impulslarini qabul qiladi va uzatadi."],
            ["Biologik xilma-xillik nimani anglatadi?", ["Faqat hayvonlar sonini", "Faqat o‘simliklar rangini", "Havo tarkibini", "Tirik organizmlar xilma-xilligini"], 3, "Biologik xilma-xillik genlar, turlar va ekotizimlar xilma-xilligini qamrab oladi."],
            ["O‘simliklar nafas olish jarayonida nima qiladi?", ["Kisloroddan foydalanib energiya ajratadi", "Faqat karbonat angidrid chiqaradi", "Faqat quyosh nurini yutadi", "Suv hosil qilmaydi"], 0, "O‘simliklar ham hujayraviy nafas olish orqali energiya oladi."]
        ],
        chemistry: [
            ["Suvning kimyoviy formulasi qaysi?", ["CO₂", "H₂O", "O₂", "NaCl"], 1, "Suv ikki vodorod va bir kislorod atomidan tashkil topgan."],
            ["Kislorodning kimyoviy belgisi nima?", ["K", "C", "O", "N"], 2, "Kislorodning belgisi O."],
            ["Atom yadrosida qanday zarrachalar bo‘ladi?", ["Elektron va foton", "Faqat elektron", "Faqat neytron", "Proton va neytron"], 3, "Atom yadrosi proton va neytronlardan tashkil topadi."],
            ["Osh tuzining formulasi qaysi?", ["NaCl", "HCl", "CaCO₃", "KOH"], 0, "Osh tuzi natriy va xlor ionlaridan tashkil topgan."],
            ["pH qiymati 7 dan kichik bo‘lgan eritma qanday muhitga ega?", ["Ishqoriy", "Kislotali", "Neytral", "Metall"], 1, "pH 7 dan kichik bo‘lsa, eritma kislotali bo‘ladi."],
            ["Karbonat angidrid formulasi qaysi?", ["CO", "O₂", "CO₂", "CH₄"], 2, "CO₂ bitta uglerod va ikkita kislorod atomidan iborat."],
            ["Davriy jadvalni kim yaratgan?", ["Nyuton", "Darvin", "Faradey", "Dmitriy Mendeleyev"], 3, "Mendeleyev kimyoviy elementlarning davriy jadvalini ishlab chiqqan."],
            ["Temirning kimyoviy belgisi qaysi?", ["Fe", "Ir", "Te", "F"], 0, "Temirning belgisi lotincha ferrum nomidan olingan Fe."],
            ["Oddiy modda kislorodning molekulasi qanday yoziladi?", ["O", "O₂", "O₃", "H₂O"], 1, "Oddiy kislorod molekulasi ikki atomdan tashkil topgan."],
            ["Kimyoviy reaksiya vaqtida nima o‘zgaradi?", ["Atom yadrolari doim parchalanadi", "Atomlar yo‘qoladi", "Moddalarning tarkibi va bog‘lanishlari", "Elementlar soni yo‘qoladi"], 2, "Kimyoviy reaksiyada atomlar qayta guruhlanib, yangi moddalar hosil bo‘ladi."],
            ["Ishqoriy muhitda lakmus qanday rangga kiradi?", ["Qizil", "Rangsiz", "Sariq", "Ko‘k"], 3, "Lakmus ishqoriy muhitda ko‘k rangga o‘tadi."],
            ["Eng yengil kimyoviy element qaysi?", ["Vodorod", "Geliy", "Litiy", "Uglerod"], 0, "Vodorod eng kichik atom massasiga ega elementdir."],
            ["Havoning asosiy qismini qaysi gaz tashkil qiladi?", ["Kislorod", "Azot", "Karbonat angidrid", "Vodorod"], 1, "Havoning taxminan 78 foizi azotdan iborat."],
            ["Metallarning ko‘pchiligi qanday xususiyatga ega?", ["Elektrni o‘tkazmaydi", "Suvda doim eriydi", "Issiqlik va elektrni yaxshi o‘tkazadi", "Barchasi gaz"], 2, "Metallarning ko‘pchiligi issiqlik va elektr tokini yaxshi o‘tkazadi."],
            ["Ozonning formulasi qaysi?", ["O₂", "CO₂", "H₂O", "O₃"], 3, "Ozon uchta kislorod atomidan tashkil topgan."],
            ["Atomning manfiy zaryadli zarrachasi qaysi?", ["Elektron", "Proton", "Neytron", "Yadro"], 0, "Elektron manfiy elektr zaryadiga ega."],
            ["Sof suvning normal atmosfera bosimidagi qaynash harorati qancha?", ["50°C", "100°C", "150°C", "0°C"], 1, "Normal atmosfera bosimida suv 100°C da qaynaydi."],
            ["Quyidagilardan qaysi biri aralashma?", ["Toza kislorod", "Distillangan suv", "Havo", "Sof temir"], 2, "Havo bir nechta gazlarning aralashmasidir."],
            ["Kislota va ishqor reaksiyasida odatda nima hosil bo‘ladi?", ["Faqat kislorod", "Faqat metall", "Faqat vodorod", "Tuz va suv"], 3, "Neytrallanish reaksiyasida tuz va suv hosil bo‘lishi mumkin."],
            ["Uglerodning kimyoviy belgisi nima?", ["C", "Ca", "Cl", "Cu"], 0, "Uglerodning belgisi C."],
            ["Qaysi modda tabiiy polimer hisoblanadi?", ["Shisha", "Selluloza", "Osh tuzi", "Mis"], 1, "Selluloza o‘simlik hujayra devorining asosiy tarkibiy qismidir."],
            ["Suyuqlikning gazga aylanish jarayoni nima deyiladi?", ["Muzlash", "Kondensatsiya", "Bug‘lanish", "Erish"], 2, "Bug‘lanishda suyuqlik yuzasidan gaz holatiga o‘tish sodir bo‘ladi."],
            ["Kalsiyning kimyoviy belgisi qaysi?", ["C", "Cl", "K", "Ca"], 3, "Kalsiyning belgisi Ca."],
            ["Kimyoviy element nimaga qarab aniqlanadi?", ["Protonlar soniga", "Neytronlar rangiga", "Molekula hajmiga", "Elektronlarning tezligiga"], 0, "Elementning atom raqami yadrodagi protonlar soniga teng."],
            ["Fotosintezda ajralib chiqadigan gaz qaysi?", ["Azot", "Kislorod", "Vodorod", "Metan"], 1, "Fotosintez jarayonida suvdan olingan kislorod ajralib chiqadi."]
        ],
        ecology: [
            ["Ekologiya nimani o‘rganadi?", ["Faqat ob-havoni", "Faqat o‘simliklarni", "Organizmlar va muhit o‘rtasidagi aloqalarni", "Faqat tog‘larni"], 2, "Ekologiya tirik organizmlarning bir-biri va atrof-muhit bilan munosabatlarini o‘rganadi."],
            ["Biologik xilma-xillikni saqlash nima uchun muhim?", ["Faqat turizm uchun", "Faqat oziq-ovqat uchun", "Faqat ilmiy tajriba uchun", "Ekotizimlar barqarorligi uchun"], 3, "Xilma-xillik ekotizimlarning moslashuvi va barqarorligiga yordam beradi."],
            ["Oziq zanjiri nimani ko‘rsatadi?", ["Organizmlar orasidagi oziqlanish aloqalarini", "Faqat hayvonlarning yoshini", "Tuproq rangini", "Suv haroratini"], 0, "Oziq zanjiri energiya va moddalarning organizmlar orasida o‘tishini ko‘rsatadi."],
            ["Qayta ishlashning asosiy foydasi nima?", ["Chiqindini ko‘paytirish", "Xomashyo va resurslarni tejash", "Suvni ifloslantirish", "Energiya sarfini doim oshirish"], 1, "Qayta ishlash yangi xomashyoga ehtiyoj va chiqindi miqdorini kamaytirishi mumkin."],
            ["O‘rmonlarning kesilishi qanday oqibatga olib kelishi mumkin?", ["Biologik xilma-xillik ortadi", "Havo doim tozalanadi", "Yashash muhitlari yo‘qoladi", "Cho‘llar kamayadi"], 2, "O‘rmonlarning yo‘qolishi ko‘plab turlarning yashash joylarini qisqartiradi."],
            ["Kompost nima?", ["Plastik turi", "Metall qoldig‘i", "Sun’iy yoqilg‘i", "Organik chiqindilardan tayyorlangan o‘g‘it"], 3, "Kompost oziq-ovqat va o‘simlik qoldiqlarining parchalanishidan hosil bo‘ladi."],
            ["Atmosferada issiqxona gazlari ko‘payishi nimaga ta’sir qiladi?", ["Global isishga", "Yer tortishish kuchiga", "Kun uzunligiga", "Yerning aylanish tezligiga"], 0, "Issiqxona gazlari issiqlikning atmosferada ushlanib qolishini kuchaytiradi."],
            ["Cho‘llanish nima?", ["O‘rmonlarning ko‘payishi", "Yerlarning degradatsiyaga uchrab, qurg‘oqchil holatga kelishi", "Daryolarning kengayishi", "Muzliklarning hosil bo‘lishi"], 1, "Cho‘llanish tuproq unumdorligi va o‘simlik qoplamining kamayishi bilan bog‘liq."],
            ["Qaysi manba qayta tiklanuvchi energiya manbai?", ["Ko‘mir", "Neft", "Quyosh", "Tabiiy gaz"], 2, "Quyosh energiyasi tabiiy ravishda doimiy ravishda yangilanadi."],
            ["Suv havzalariga o‘g‘itlarning ortiqcha tushishi nimaga olib kelishi mumkin?", ["Suvning muzlashiga", "Tuzning yo‘qolishiga", "Baliqlarning doim ko‘payishiga", "Suvning eutrofikatsiyasiga"], 3, "Ortiqcha oziqa moddalari suv o‘tlarining haddan tashqari ko‘payishiga sabab bo‘lishi mumkin."],
            ["Ekotizimdagi ishlab chiqaruvchilar kimlar?", ["O‘simliklar va suv o‘tlari", "Faqat yirtqichlar", "Faqat zamburug‘lar", "Faqat bakteriyalar"], 0, "Ishlab chiqaruvchilar fotosintez yoki boshqa jarayonlar orqali organik modda hosil qiladi."],
            ["Qizil kitobga qanday turlar kiritiladi?", ["Faqat uy hayvonlari", "Yo‘qolib ketish xavfi ostidagi turlar", "Faqat daraxtlar", "Faqat hasharotlar"], 1, "Qizil kitob muhofazaga muhtoj turlar haqida ma’lumot beradi."],
            ["Atmosferani ifloslantiruvchi manbalardan biri qaysi?", ["Yomg‘ir", "Tabiiy shamol", "Transport chiqindi gazlari", "Quyosh nuri"], 2, "Transport vositalaridan chiqadigan gazlar havo sifatiga ta’sir qiladi."],
            ["Suvni tejashning oddiy usuli qaysi?", ["Kranni ochiq qoldirish", "Suvni bekorga oqizish", "Quvurlarni e’tiborsiz qoldirish", "Keraksiz paytda kranni yopish"], 3, "Kranlarni vaqtida yopish suv sarfini kamaytiradi."],
            ["Daraxtlar shahar muhitiga qanday foyda beradi?", ["Soya beradi va havodagi ayrim ifloslantiruvchilarni ushlaydi", "Shovqinni ko‘paytiradi", "Suvni ifloslantiradi", "Kislorodni yo‘q qiladi"], 0, "Daraxtlar soya beradi, changning bir qismini ushlaydi va uglerodni o‘zlashtiradi."],
            ["Uglerod izi nimani ifodalaydi?", ["Oyoq kiyim o‘lchamini", "Faoliyat bilan bog‘liq issiqxona gazlari chiqindilarini", "Tuproq namligini", "Daraxt yoshini"], 1, "Uglerod izi mahsulot yoki faoliyat sabab bo‘lgan issiqxona gazlari miqdorini ifodalaydi."],
            ["Qaysi chiqindi tabiatda odatda sekin parchalanadi?", ["Barg", "Meva po‘sti", "Plastik idish", "Qog‘oz salfetka"], 2, "Ko‘plab plastik mahsulotlar muhitda uzoq vaqt saqlanib qoladi."],
            ["Orol dengizining qisqarishidagi asosiy sabab nima?", ["Vulqon otilishi", "Zilzilalar", "Muzliklarning ko‘payishi", "Daryolar suvining katta qismi sug‘orishga burilishi"], 3, "Amudaryo va Sirdaryo suvlarining katta miqdorda sug‘orishga yo‘naltirilishi dengizga keladigan suvni kamaytirdi."],
            ["Tabiiy resurslardan oqilona foydalanish nimani anglatadi?", ["Resurslarni tejash va tiklanishini hisobga olish", "Ularni imkon qadar tez tugatish", "Barcha o‘rmonlarni kesish", "Suvni ifloslantirish"], 0, "Oqilona foydalanish resurslarni kelajak avlodlar uchun ham saqlashga yordam beradi."],
            ["Mikroplastik nima?", ["Katta plastik quvur", "Juda mayda plastik zarrachalar", "Tabiiy qum", "Metall kukuni"], 1, "Mikroplastik odatda besh millimetrdan kichik plastik zarrachalarni anglatadi."],
            ["Qaysi harakat tuproq eroziyasini kamaytirishga yordam beradi?", ["O‘simliklarni yo‘qotish", "Nishab yerlarni yalang‘och qoldirish", "O‘simlik qoplamini saqlash", "Tuproqni doim kovlash"], 2, "O‘simlik ildizlari tuproqni ushlab turishga yordam beradi."],
            ["Tabiatdagi parchalovchilarning vazifasi nima?", ["Quyosh nurini yaratish", "Suvni muzlatish", "Tog‘larni ko‘paytirish", "Organik qoldiqlarni parchalash"], 3, "Parchalovchilar oziqa moddalarining tabiatdagi aylanishini ta’minlaydi."],
            ["Qaysi biri ekologik transportga misol bo‘la oladi?", ["Velosiped", "Yakka haydovchili avtomobil", "Eski dizel avtomobil", "Samolyot"], 0, "Velosiped harakatlanish vaqtida bevosita chiqindi gaz chiqarmaydi."],
            ["Suv-botqoq hududlari nima uchun muhim?", ["Faqat qurilish uchun", "Ko‘plab turlar yashash joyi va suvni tabiiy filtrlash uchun", "Faqat yo‘l qurish uchun", "Faqat tuz qazib olish uchun"], 1, "Suv-botqoq hududlari biologik xilma-xillikni qo‘llab-quvvatlaydi va suv aylanishida qatnashadi."],
            ["Barqaror rivojlanishning asosiy g‘oyasi nima?", ["Faqat bugungi ehtiyojlarni o‘ylash", "Resurslardan cheksiz foydalanish", "Hozirgi ehtiyojlarni kelajak avlod imkoniyatlariga zarar yetkazmasdan qondirish", "Tabiatni ishlab chiqarishdan ajratish"], 2, "Barqaror rivojlanish iqtisodiy, ijtimoiy va ekologik manfaatlarni muvozanatlashtiradi."]
        ],
        environment: [
            ["Ichimlik suvini ifloslanishdan himoya qilishning muhim yo‘li qaysi?", ["Chiqindini daryoga tashlash", "Kimyoviy moddalarni suvga quyish", "Oqova suvlarni tozalash", "Daryo bo‘yida chiqindi yoqish"], 2, "Oqova suvlarni tozalash suv havzalariga zararli moddalar tushishini kamaytiradi."],
            ["Havoning ifloslanishini kamaytirishga nima yordam beradi?", ["Ko‘proq chiqindi yoqish", "Jamoat transportidan foydalanish", "Daraxtlarni kesish", "Avtomobilni bekorga ishlatish"], 1, "Jamoat transporti bir yo‘lovchiga to‘g‘ri keladigan chiqindilarni kamaytirishi mumkin."],
            ["Qaysi chiqindini qayta ishlash mumkin?", ["Ifloslangan tibbiy chiqindi", "Barcha chiqindilarni aralashtirib", "Hech qanday chiqindini", "Saralangan qog‘oz"], 3, "Toza va saralangan qog‘oz ko‘plab qayta ishlash tizimlarida qabul qilinadi."],
            ["Iqlim o‘zgarishiga inson faoliyatining ta’siri nimada ko‘rinadi?", ["Issiqxona gazlari chiqindilarining ortishida", "Yerning to‘xtashida", "Oy fazalarida", "Kunlarning yo‘qolishida"], 0, "Yoqilg‘i yoqish va yer foydalanishidagi o‘zgarishlar issiqxona gazlarini ko‘paytiradi."],
            ["Elektr energiyasini tejash uchun qaysi chora foydali?", ["Barcha jihozlarni yoqib qo‘yish", "Keraksiz jihozlarni o‘chirish", "Derazani ochib isitkichni yoqish", "Chiroqlarni kunduzi ham yoqish"], 1, "Ishlatilmayotgan jihozlarni o‘chirish energiya sarfini kamaytiradi."],
            ["Qaysi biri qayta tiklanuvchi energiya manbai emas?", ["Shamol", "Quyosh", "Ko‘mir", "Gidroenergiya"], 2, "Ko‘mir qazilma yoqilg‘i bo‘lib, qayta tiklanmaydigan resurs hisoblanadi."],
            ["Chiqindilarni saralash nima uchun kerak?", ["Chiqindilarni ko‘paytirish uchun", "Ularni daryoga tashlash uchun", "Barchasini yoqish uchun", "Qayta ishlash va to‘g‘ri boshqarish uchun"], 3, "Saralash qayta ishlanadigan materiallarni ajratishga yordam beradi."],
            ["O‘rmon yong‘inlarining oldini olish uchun nima qilish kerak?", ["Olovni nazoratsiz qoldirmaslik", "Quruq o‘tlarni yoqish", "Chiqindilarni o‘rmonda yoqish", "Yonayotgan joydan uzoqlashmaslik"], 0, "Ochiq olovdan ehtiyotkorlik bilan foydalanish yong‘in xavfini kamaytiradi."],
            ["Qaysi gaz kislotali yomg‘ir hosil bo‘lishiga hissa qo‘shadi?", ["Geliy", "Oltingugurt dioksidi", "Vodorod", "Neon"], 1, "Oltingugurt dioksidi atmosferada reaksiyaga kirishib, kislotali birikmalar hosil qilishi mumkin."],
            ["Tuproq unumdorligini saqlashga nima yordam beradi?", ["Tuproqqa doim plastik tashlash", "O‘simlik qoplamini yo‘qotish", "Almashlab ekish va organik moddalarni qaytarish", "Tuproqni ifloslantirish"], 2, "Almashlab ekish va organik moddalar tuproq holatini yaxshilashga yordam beradi."],
            ["Shovqin ifloslanishi nimaga ta’sir qilishi mumkin?", ["Faqat o‘simlik rangiga", "Faqat suv sho‘rligiga", "Yer tortishishiga", "Inson salomatligi va hayvonlar xulqiga"], 3, "Uzoq davom etadigan shovqin uyqu, eshitish va hayvonlarning xatti-harakatlariga ta’sir qilishi mumkin."],
            ["Qaysi harakat suvni tejaydi?", ["Kir yuvish mashinasini to‘liq yuk bilan ishlatish", "Kranni ochiq qoldirish", "Avtomobilni har kuni uzoq yuvish", "Suvni bekorga oqizish"], 0, "Kir yuvish mashinasini me’yorida va to‘liq yuk bilan ishlatish suvdan samarali foydalanishga yordam beradi."],
            ["Chiqindilarni ochiq joyda yoqishning zarari nima?", ["Havoni tozalaydi", "Zararli tutun va gazlar chiqarishi mumkin", "Tuproqni doim boyitadi", "Suvni ko‘paytiradi"], 1, "Chiqindi yoqilganda sog‘liq va atrof-muhit uchun zararli moddalar ajralishi mumkin."],
            ["Qaysi material odatda ko‘p marta qayta ishlatilishi mumkin?", ["Bir martalik salfetka", "Ifloslangan tibbiy buyum", "Shisha idish", "Oziq-ovqat qoldig‘i"], 2, "Shisha idishlarni yuvib, qayta ishlatish mumkin."],
            ["Himoyalangan tabiiy hududlarning vazifasi nima?", ["Qurilishni cheksiz kengaytirish", "Barcha hayvonlarni ko‘chirish", "Chiqindi saqlash", "Tabiiy ekotizimlar va turlarni muhofaza qilish"], 3, "Muhofaza etiladigan hududlar tabiat va biologik xilma-xillikni saqlashga xizmat qiladi."],
            ["Suv tanqisligi nimani anglatadi?", ["Talabga nisbatan foydalanish mumkin bo‘lgan suv yetishmasligini", "Suvning doim muzlashini", "Dengiz sathining ko‘tarilishini", "Yomg‘irning ko‘payishini"], 0, "Suv tanqisligi hududda mavjud suv resurslari ehtiyojni qondira olmaganda yuzaga keladi."],
            ["Ekologik ta’limning maqsadi nima?", ["Faqat atamalarni yodlash", "Tabiat haqidagi bilim va mas’uliyatli munosabatni rivojlantirish", "Tabiatdan foydalanishni cheklamaslik", "Faqat imtihon topshirish"], 1, "Ekologik ta’lim bilim, ko‘nikma va mas’uliyatli qaror qabul qilishni rivojlantiradi."],
            ["Dengiz sathining ko‘tarilishi qaysi jarayonlar bilan bog‘liq?", ["Faqat shamol bilan", "Faqat zilzilalar bilan", "Okean suvining isishi va muzliklarning erishi bilan", "Faqat yomg‘ir bilan"], 2, "Issiqlik ta’sirida dengiz suvi kengayadi, quruqlik muzliklari erishi esa suv miqdorini oshiradi."],
            ["Elektron chiqindilarni qanday boshqarish kerak?", ["Oddiy axlatga aralashtirish", "Daryoga tashlash", "Uyda yoqish", "Maxsus yig‘ish va qayta ishlash punktlariga topshirish"], 3, "Elektron qurilmalarda qayta ishlanishi mumkin bo‘lgan materiallar va xavfli moddalar mavjud."],
            ["Shahar havosini yaxshilashga nima yordam beradi?", ["Yashil hududlarni ko‘paytirish", "Chiqindi yoqish", "Transportni ko‘paytirish", "Daraxtlarni kesish"], 0, "Yashil hududlar soya beradi va ayrim ifloslantiruvchi zarrachalarni ushlab qoladi."],
            ["Ozon qatlamining asosiy vazifasi nima?", ["Yer yuzini isitish", "Quyoshning zararli ultrabinafsha nurlarining bir qismini yutish", "Yomg‘ir hosil qilish", "Shamolni to‘xtatish"], 1, "Stratosferadagi ozon Quyoshning zararli UV-B nurlarining katta qismini yutadi."],
            ["Qaysi kundalik odat plastik chiqindini kamaytiradi?", ["Har safar yangi paket olish", "Bir martalik idishlardan foydalanish", "Qayta ishlatiladigan sumka olib yurish", "Plastikni ko‘chaga tashlash"], 2, "Qayta ishlatiladigan sumka bir martalik paketlarga ehtiyojni kamaytiradi."],
            ["Suv havzalaridagi neft to‘kilishi nimaga zarar yetkazadi?", ["Faqat qum rangiga", "Faqat havo haroratiga", "Tog‘ jinslariga", "Suv organizmlari va qushlarga"], 3, "Neft suv yuzasini qoplab, suv organizmlari va qushlarning hayotiga zarar yetkazishi mumkin."],
            ["Tabiatni muhofaza qilishda jamoatchilik ishtiroki nima uchun muhim?", ["Mahalliy muammolarni aniqlash va yechim topishga yordam beradi", "Barcha muammolarni darhol yo‘q qiladi", "Ilmiy ma’lumotni keraksiz qiladi", "Qonunlarni bekor qiladi"], 0, "Mahalliy aholi ekologik muammolar va ularning yechimlari haqida muhim bilimga ega."],
            ["Barqaror iste’mol nimani anglatadi?", ["Keraksiz narsalarni ko‘proq sotib olish", "Ehtiyojni hisobga olib, resurslardan mas’uliyat bilan foydalanish", "Faqat qimmat mahsulot tanlash", "Mahsulotlarni tez-tez tashlab yuborish"], 1, "Barqaror iste’mol chiqindi va resurs sarfini kamaytirishga intiladi."]
        ]
    };

    const categoryNames = {
        biology: "Biologiya",
        chemistry: "Kimyo",
        ecology: "Ekologiya",
        environment: "Atrof-muhit"
    };

    let currentCategory = "biology";
    let currentQuestions = [];
    let currentIndex = 0;
    let score = 0;
    let answered = false;
    let incorrectQuestions = [];
    let retryMode = false;

    function shuffle(array) {
        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }

    function getContent() {
        return document.getElementById("learn-content");
    }

    function renderCategories() {
        document.querySelectorAll("[data-category]").forEach(button => {
            const active = button.dataset.category === currentCategory;
            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });
    }

    function startCategory(category) {
        if (!questionBank[category]) return;

        currentCategory = category;
        currentQuestions = shuffle(questionBank[category]);
        currentIndex = 0;
        score = 0;
        answered = false;
        incorrectQuestions = [];
        retryMode = false;

        renderCategories();
        renderQuestion();
    }

    function renderQuestion() {
        const content = getContent();
        if (!content) return;

        if (currentIndex >= currentQuestions.length) {
            renderResults();
            return;
        }

        const question = currentQuestions[currentIndex];
        const progress = Math.round((currentIndex / currentQuestions.length) * 100);

        content.innerHTML = `
            <div class="learn-quiz">
                <div class="learn-quiz-top">
                    <span>${categoryNames[currentCategory]}</span>
                    <span>${currentIndex + 1} / ${currentQuestions.length}</span>
                </div>

                <div class="learn-progress-track">
                    <div class="learn-progress-fill" style="width:${progress}%"></div>
                </div>

                <h3>${question[0]}</h3>

                <div class="learn-options">
                    ${question[1].map((option, index) => `
                        <button class="learn-option" type="button" data-option="${index}">
                            <span>${String.fromCharCode(65 + index)}</span>
                            ${option}
                        </button>
                    `).join("")}
                </div>

                <div class="learn-feedback" id="learn-feedback" aria-live="polite"></div>

                <button class="primary-button learn-next" id="learn-next" type="button" hidden>
                    Keyingi savol
                </button>
            </div>
        `;

        content.querySelectorAll("[data-option]").forEach(button => {
            button.addEventListener("click", () => {
                checkAnswer(Number(button.dataset.option));
            });
        });

        const nextButton = document.getElementById("learn-next");

        if (nextButton) {
            nextButton.addEventListener("click", () => {
                currentIndex++;
                answered = false;
                renderQuestion();
            });
        }
    }

    function checkAnswer(selectedIndex) {
        if (answered) return;

        answered = true;

        const question = currentQuestions[currentIndex];
        const correctIndex = question[2];
        const isCorrect = selectedIndex === correctIndex;

        const buttons = document.querySelectorAll(".learn-option");

        buttons.forEach((button, index) => {
            button.disabled = true;

            if (index === correctIndex) {
                button.classList.add("correct");
            } else if (index === selectedIndex) {
                button.classList.add("incorrect");
            }
        });

        const feedback = document.getElementById("learn-feedback");
        const nextButton = document.getElementById("learn-next");

        if (isCorrect) {
            score++;
            if (feedback) {
                feedback.innerHTML = `<strong>To‘g‘ri javob!</strong><p>${question[3]}</p>`;
            }
        } else {
            incorrectQuestions.push(question);

            if (feedback) {
                feedback.innerHTML = `
                    <strong>Noto‘g‘ri javob.</strong>
                    <p>To‘g‘ri javob: ${question[1][correctIndex]}</p>
                    <p>${question[3]}</p>
                `;
            }
        }

        if (nextButton) {
            nextButton.hidden = false;
            nextButton.textContent =
                currentIndex === currentQuestions.length - 1
                    ? "Natijani ko‘rish"
                    : "Keyingi savol";
        }
    }

    function renderResults() {
        const content = getContent();
        if (!content) return;

        const total = currentQuestions.length;
        const percentage = total ? Math.round((score / total) * 100) : 0;
        const xp = score * 5;

        content.innerHTML = `
            <div class="learn-results">
                <div class="learn-result-score">
                    <strong>${percentage}%</strong>
                    <span>${score} / ${total} to‘g‘ri javob</span>
                </div>

                <h3>${percentage >= 80 ? "Ajoyib natija!" : percentage >= 50 ? "Yaxshi harakat!" : "Yana mashq qiling!"}</h3>
                <p>To‘g‘ri javoblar uchun ${xp} XP hisoblandi.</p>

                <div class="learn-result-actions">
                    <button class="primary-button" id="learn-retry" type="button">
                        Qayta ishlash
                    </button>

                    ${incorrectQuestions.length ? `
                        <button class="secondary-button" id="learn-wrong" type="button">
                            Xato javoblarni takrorlash (${incorrectQuestions.length})
                        </button>
                    ` : ""}

                    <button class="secondary-button" id="learn-other" type="button">
                        Boshqa fan
                    </button>
                </div>
            </div>
        `;

        awardXP(xp);

        const retry = document.getElementById("learn-retry");
        const wrong = document.getElementById("learn-wrong");
        const other = document.getElementById("learn-other");

        if (retry) {
            retry.addEventListener("click", () => startCategory(currentCategory));
        }

        if (wrong) {
            wrong.addEventListener("click", startIncorrectReview);
        }

        if (other) {
            other.addEventListener("click", () => {
                const firstOther = Object.keys(questionBank).find(key => key !== currentCategory);
                startCategory(firstOther);
            });
        }
    }

    function awardXP(amount) {
        if (!window.EcoApp || !EcoApp.data) return;

        if (!Array.isArray(EcoApp.data.completedLessons)) {
            EcoApp.data.completedLessons = [];
        }

        const sessionKey = `learn-${currentCategory}-${Date.now()}`;

        if (!EcoApp.data.completedLessons.includes(sessionKey)) {
            EcoApp.data.completedLessons.push(sessionKey);

            if (typeof EcoApp.addXP === "function") {
                EcoApp.addXP(amount);
            }

            if (typeof EcoApp.saveData === "function") {
                EcoApp.saveData();
            }

            if (typeof EcoApp.updateStats === "function") {
                EcoApp.updateStats();
            }
        }
    }

    function startIncorrectReview() {
        if (!incorrectQuestions.length) return;

        currentQuestions = shuffle(incorrectQuestions);
        currentIndex = 0;
        score = 0;
        incorrectQuestions = [];
        answered = false;
        retryMode = true;

        renderQuestion();
    }

    function init() {
        const content = getContent();
        if (!content) return;

        document.querySelectorAll("[data-category]").forEach(button => {
            button.addEventListener("click", () => {
                startCategory(button.dataset.category);
            });
        });

        startCategory("biology");
    }

    window.EcoLearn = {
        questions: questionBank,
        start: startCategory,
        getQuestionCount: () => Object.values(questionBank)
            .reduce((total, questions) => total + questions.length, 0)
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
