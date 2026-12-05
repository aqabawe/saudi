(() => {
  const source = (en, ar, url) => ({name: [en, ar], url});
  const jundi = source("Adham al-Jundi, 1954 · p. 290", "أدهم آل الجندي، ١٩٥٤ · ص ٢٩٠", "https://sites.dlib.nyu.edu/viewer/books/columbia_aco001058/300");
  const enc = source("Arab Encyclopedia · Samim al-Sharif", "الموسوعة العربية · صميم الشريف", "https://arab-ency.com.sy/details/11518");
  const qattan = source("A. M. Qattan Foundation · Taraddud", "مؤسسة عبد المحسن القطّان · تردّد", "https://www.youtube.com/watch?v=P8kDHYDv7BA");
  const nazek = (page) => source("Hussein Nazek’s recollections · p. " + page, "من ذكريات حسين نازك · ص " + String(page).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]), "https://www.arabicmusicallibrary.com/Library%20Books/music_life_magazine.pdf#page=" + page);
  window.lifeData = [
    {
      date:["1905","١٩٠٥"],
      title:["A singer’s childhood in Jerusalem","طفولة في القدس"],
      body:["Yahya, son of As‘ad al-Saudi, attended Jerusalem’s Rawdat al-Ma‘arif school. His father died when he was ten and his uncle Musa took him into his care. It was at school that he first found an audience, leading the singers and taking the main parts in end-of-year performances.","وُلد يحيى بن أسعد السعودي في القدس ودرس في مدرسة روضة المعارف الأهلية. فقد والده وهو في العاشرة، فتولّى عمّه موسى رعايته. وفي حفلات المدرسة وجد جمهوره الأول، إذ كان يقود فرقة المنشدين ويؤدي الأدوار الرئيسية في ختام العام الدراسي."],
      sources:[jundi,qattan]
    },
    {
      date:["From 1919","منذ ١٩١٩"],
      title:["His first oud","عوده الأول"],
      body:["After leaving school, Yahya bought an oud with money he had earned. Hussein Nazek remembered the trade he shared with his brothers and Nazek’s father: they had learned to make shoes together. Yahya worked out how to sing and accompany himself on the oud. Later, Yusuf Batrouni taught him to read musical notation.","بعد أن ترك المدرسة، اشترى يحيى من كسب يده العود الذي تمنّى اقتناءه. وذكر حسين نازك أن يحيى وإخوته ووالد نازك تعلّموا صناعة الأحذية معاً. تمرّن يحيى على العود بنفسه حتى أصبح يغنّي ويعزف في آن واحد، ثم تعلّم قراءة النوتة الموسيقية على يد يوسف بتروني."],
      sources:[enc,nazek(94),jundi]
    },
    {
      date:["August 1929","آب ١٩٢٩"],
      title:["Concerts at Amman’s Philadelphia Hotel","حفلات في فندق فيلادلفيا بعمّان"],
      body:["Years before Jerusalem Radio opened, Yahya was already singing for audiences in Amman. Drawing on two Palestinian newspaper accounts from August 1929, historian Sayed Ali Ismail places him at the Philadelphia Hotel for a series of concerts with violinist Sami al-Shawwa and santur player Artin.","قبل افتتاح إذاعة القدس بسنوات، كان جمهور عمّان يعرف صوت يحيى. نقل الباحث سيد علي إسماعيل عن صحيفتَي «فلسطين» و«الجامعة العربية» في آب ١٩٢٩ أن السعودي شارك في إحياء حفلات بفندق فيلادلفيا مع عازف الكمان سامي الشوّا وعازف السنطور أرتين."],
      sources:[source("Al-Ma‘rifa · Sayed Ali Ismail, pp. 127, 131", "المعرفة · سيد علي إسماعيل، ص ١٢٧ و١٣١", "https://syrbook.gov.sy/wp-content/uploads/2023/08/Book714-715.pdf#page=127"),source("Filastin · 8 August 1929 issue","جريدة فلسطين · عدد ٨ آب ١٩٢٩","https://www.nli.org.il/en/newspapers/falastin/1929/08/08/01/")]
    },
    {
      date:["November 1930 to February 1931","تشرين الثاني ١٩٣٠ إلى شباط ١٩٣١"],
      title:["Singing between the acts","الغناء بين فصول المسرحية"],
      body:["Filastin reports that Yahya performed poems between the acts of a play called The Thieves of the Cave. A second theatre notice describes him singing between acts and calls him the Nightingale of Palestine.","ذكرت جريدة «فلسطين» أن يحيى ألقى قصائد بين فصول مسرحية «لصوص الكهف». وفي خبر مسرحي آخر وصفته بـ«بلبل فلسطين» وذكرت أنه أطرب الجمهور بين فصول العرض."],
      sources:[source("Filastin · 6 November 1930","فلسطين · ٦ تشرين الثاني ١٩٣٠","https://www.nli.org.il/ar/newspapers/falastin/1930/11/06/01/article/57/"),source("Filastin · 22 February 1931","فلسطين · ٢٢ شباط ١٩٣١","https://www.nli.org.il/ar/newspapers/falastin/1931/02/22/01/article/11/")]
    },
    {
      date:["13 December 1930","١٣ كانون الأول ١٩٣٠"],
      title:["A young singer in the Jerusalem press","مطرب شاب في الصحافة المقدسية"],
      body:["Mer’aat al-Sharq put Yahya on its front page in the arts column. The profile describes a young singer already sought out by other musicians and singles out the adwar and Andalusian muwashshahat for which he had become known.","أفردت «مرآة الشرق» ليحيى مقالاً في صفحتها الأولى ضمن عمود «في عالم الفن». ووصفته بأنه مطرب شاب يرجع إليه أهل الموسيقى، وقد اشتهر بينهم بأدواره وموشحاته الأندلسية."],
      sources:[source("Mer’aat al-Sharq · front-page profile","مرآة الشرق · مقال الصفحة الأولى","https://www.nli.org.il/ar/newspapers/meraatalsherk/1930/12/13/01/article/3/")]
    },
    {
      date:["After 1932","بعد ١٩٣٢"],
      title:["Reviving Jerusalem’s Theatre and Music Club","إحياء نادي التمثيل والموسيقى في القدس"],
      body:["Yahya helped revive Jerusalem’s Theatre and Music Club after it dissolved in 1932. According to the Encyclopedia of Palestinian Culture Before the Nakba, members met at the Majestic Hotel and elected Yahya to the club’s governing committee alongside Hashim al-Ja‘uni, Tawfiq Jawhariyya and other members.","أسهم يحيى في إحياء نادي التمثيل والموسيقى في القدس بعد حلّه سنة ١٩٣٢. وتذكر «موسوعة الثقافة الفلسطينية قبل النكبة» أنه انتُخب لعضوية الهيئة الإدارية في اجتماع بفندق ماجستيك، إلى جانب هاشم الجاعوني وتوفيق جوهرية وأعضاء آخرين."],
      sources:[source("Encyclopedia of Palestinian Culture Before the Nakba · club entry, p. 98","موسوعة الثقافة الفلسطينية قبل النكبة · مدخل النادي، ص ٩٨","https://archive.org/details/PALESTINE2022/page/n97/mode/1up"),source("Encyclopedia · Yahya Saudi biography, p. 495","الموسوعة · ترجمة يحيى السعودي، ص ٤٩٥","https://archive.org/details/PALESTINE2022/page/n494/mode/1up")]
    },
    {
      date:["1933","١٩٣٣"],
      title:["Café and wedding performances in Jaffa","الغناء في المقهى وفي حفل زفاف بيافا"],
      body:["A June notice advertised Yahya for a Saturday evening at the National Café by the sea. The following week Filastin reported that he had sung there with his ensemble. In December the same newspaper described Yahya singing at the wedding of Khalil Hammami.","أعلنت جريدة «فلسطين» في حزيران أن يحيى سيحيي سهرة السبت في القهوة الوطنية على شاطئ بحر العجمي، ثم ذكرت بعد أيام أنه غنّى فيها مع جوقته. وفي كانون الأول وصفت الصحيفة غناءه في زفاف خليل حمامي."],
      sources:[source("Filastin · café announcement","فلسطين · إعلان حفلة القهوة الوطنية","https://www.nli.org.il/ar/newspapers/falastin/1933/06/16/01/article/35/"),source("Filastin · café report","فلسطين · خبر حفلة القهوة الوطنية","https://www.nli.org.il/ar/newspapers/falastin/1933/06/22/01/article/45/"),source("Filastin · wedding notice","فلسطين · خبر الزفاف","https://www.nli.org.il/ar/newspapers/falastin/1933/12/05/01/article/56/")]
    },
    {
      date:["1936","١٩٣٦"],
      title:["Leading an ensemble at Jerusalem Radio","على رأس فرقة إذاعة القدس"],
      body:["When the Palestine Broadcasting Service opened, Yahya helped form its Arabic music ensemble. He led it for twelve years. Among the musicians at his side were Ibrahim Abd al-Aal on qanun, Basil Sarweh on riq and Michel Awad on violin. Their repertoire included vocal works by Sayed Darwish. The Jerusalem musician Wasif Jawhariyya remembered that Yahya helped several colleagues develop as players, especially the oud player Iskandar al-Fallas.","مع افتتاح دار الإذاعة الفلسطينية، شارك يحيى في تأسيس فرقتها للموسيقى الشرقية وتولّى قيادتها اثنتي عشرة سنة. ومن رفاقه فيها إبراهيم عبد العال على القانون، وباسيل سروة على الرقّ، وميشيل عوض على الكمان. وكان من جملة ما قدّموه أدوارٌ لسيد درويش. وذكر الموسيقي المقدسي واصف جوهرية فضل يحيى في صقل مهارات عدد من العازفين، وخصّ منهم عازف العود إسكندر الفلاس."],
      sources:[qattan,enc,source("Wasif Jawhariyya · memoirs, vol. 2, p. 297","واصف جوهرية · المذكرات، ج ٢، ص ٢٩٧","https://najafdesertlibrary.com/book/القدس-العثمانية-في-المذكرات-الجوهرية/v/2/p/297"),source("Mer’aat al-Sharq · 11 April 1936","مرآة الشرق · ١١ نيسان ١٩٣٦","https://www.nli.org.il/ar/newspapers/meraatalsherk/1936/04/11/01/article/8/")]
    },
    {
      date:["April 1939","نيسان ١٩٣٩"],
      title:["Jerusalem musicians on Egyptian radio","فنانو إذاعة القدس على الأثير المصري"],
      body:["Egyptian radio hosted Yahya alongside fellow broadcasters from Palestine. An illustrated announcement in the Egyptian Radio Magazine names him with Mari Akkawi, Yousef Radwan and Artin Santurji, among others. Loab Hammoud reproduced the page in a study of music in Mandate Palestine.","استضافت الإذاعة المصرية يحيى مع عدد من زملائه العاملين في إذاعة القدس. وظهر اسمه إلى جانب ماري عكّاوي ويوسف رضوان وأرتين سنطورجي وغيرهم في إعلان مصوّر نشرته مجلة الإذاعة المصرية. ونُشرت صورة الإعلان لاحقاً في دراسة عن الموسيقى في فلسطين زمن الانتداب."],
      sources:[source("Egyptian Radio Magazine · reproduced in figure 6", "مجلة الراديو المصري · الإعلان في الشكل ٦", "https://doi.org/10.1080/0377919X.2024.2393046")]
    },
    {
      date:["29 December 1939","٢٩ كانون الأول ١٩٣٩"],
      title:["On the stage of Jaffa’s Al-Hamra Cinema","على مسرح سينما الحمراء بيافا"],
      body:["Al-Difa‘ billed Yahya to sing Ashwaq al-Hijaz and Tango al-Layl with the Palestine Broadcasting Service ensemble. The programme credited him with composing Tango al-Layl and Yalli Radeit al-Bu‘ad, which Mari Akkawi was billed to sing. Filastin’s report the next day identifies Ashwaq al-Hijaz as the piece Yahya sang.","أعلن برنامج الحفلة الذي نشرته «الدفاع» أن يحيى سيغنّي «أشواق الحجاز» و«تانغو الليل» مع فرقة الإذاعة الفلسطينية. ونسب إليه تلحين «تانغو الليل» وأغنية «ياللي رضيت البعاد» التي أُعلنت بصوت ماري عكّاوي. وفي اليوم التالي ذكرت «فلسطين» أن يحيى غنّى «أشواق الحجاز» في الحفلة."],
      sources:[source("Al-Difa‘ · concert programme","الدفاع · برنامج الحفلة","https://www.nli.org.il/ar/newspapers/difaa/1939/12/29/01/article/14/"),source("Filastin · concert report","فلسطين · خبر الحفلة","https://www.nli.org.il/ar/newspapers/falastin/1939/12/30/01/article/45/")]
    },
    {
      date:["4 January 1940","٤ كانون الثاني ١٩٤٠"],
      title:["On the air at ten past seven","موعد الحفلة في السابعة وعشر دقائق"],
      body:["The newspaper Filastin printed the evening’s radio schedule. At 7:10, listeners could tune in for a performance by Yahya and the station’s Arabic music ensemble. The listing preserves an exact time when a household could turn the dial and expect to hear him.","نشرت جريدة «فلسطين» برنامج تلك الأمسية الإذاعية. وفي السابعة وعشر دقائق جاء موعد حفلة يحيى السعودي وفرقة الإذاعة العربية. هكذا حفظت لنا الصحيفة ساعةً بعينها كان بوسع أهل البيت أن يفتحوا المذياع فيها ليسمعوه."],
      sources:[source("Institute for Palestine Studies · reproduced schedule","مؤسسة الدراسات الفلسطينية · جدول البرامج","https://www.palquest.org/en/highlight/33461/palestine-radio-1936-1948"),source("Filastin · digitized newspaper issue","جريدة فلسطين · العدد المصوّر","https://www.nli.org.il/en/newspapers/falastin/1940/01/04/01")]
    },
    {
      date:["1943","١٩٤٣"],
      title:["In the studio with Laure Daccache","في الاستوديو مع لور دكاش"],
      body:["A photograph reproduced by the Palestinian Ministry of Culture shows Laure Daccache at a studio microphone. The caption dates the photograph to 1943 and identifies Yahya among the musicians with her, alongside Tawfiq Jawhariyya, Ruhi al-Khammash and Muhammad Abd al-Karim.","تظهر لور دكاش أمام ميكروفون الاستوديو في صورة نشرتها وزارة الثقافة الفلسطينية. ويؤرّخ التعليق الصورة بسنة ١٩٤٣ ويذكر يحيى السعودي بين العازفين المرافقين لها، إلى جانب توفيق جوهرية وروحي الخمّاش ومحمد عبد الكريم."],
      sources:[source("Encyclopedia of Palestinian Culture Before the Nakba · photograph, p. 445","موسوعة الثقافة الفلسطينية قبل النكبة · الصورة، ص ٤٤٥","https://archive.org/details/PALESTINE2022/page/n444/mode/1up")]
    },
    {
      date:["1944","١٩٤٤"],
      title:["A weekly slot for a folk singer","ربع ساعة أسبوعية لمغنٍّ شعبي"],
      body:["The Palestinian folk poet Ahmad Aziz recalled meeting Yahya when the station invited him to sing in 1944. Aziz offered to sing all week. Yahya offered four Palestine pounds for a quarter-hour each week, explaining that the station had other singers to make room for. Poet Izz al-Din al-Manasra recorded this memory in interviews with Aziz in 1982.","روى الشاعر الشعبي أحمد عزيز أنه التقى يحيى عندما دعته الإذاعة للغناء سنة ١٩٤٤. قال عزيز إنه يستطيع الغناء من الجمعة إلى الجمعة، فعرض عليه يحيى أربع ليرات فلسطينية لقاء ربع ساعة في الأسبوع، فهناك مطربون آخرون لهم نصيبهم من وقت الإذاعة. حفظ عز الدين المناصرة هذه الذكرى في مقابلات أجراها مع عزيز عام ١٩٨٢."],
      sources:[source("Ahmad Aziz’s account · Al-Jafra interviews","رواية أحمد عزيز · حوارات الجفرا","https://ajalia.com/article/49")]
    },
    {
      date:["24 December 1944","٢٤ كانون الأول ١٩٤٤"],
      title:["Organising for Arab musicians in Jerusalem","تأسيس نقابة للموسيقيين العرب في القدس"],
      body:["Al-Difa‘ reported the formation of an Arab musicians’ union in Jerusalem. It named Yahya on the preparatory committee and reported that Arab programme supervisor Azmi al-Nashashibi had been chosen as honorary president.","أوردت «الدفاع» خبر تأسيس نقابة للموسيقيين العرب في القدس، وذكرت يحيى ضمن اللجنة التحضيرية، واختيار عزمي النشاشيبي، مراقب البرامج العربية، رئيساً فخرياً لها."],
      sources:[source("Al-Difa‘ · notice of the musicians’ union","الدفاع · خبر نقابة الموسيقيين","https://www.nli.org.il/ar/newspapers/difaa/1944/12/24/01/article/27/")]
    },
    {
      date:["28 August 1946","٢٨ آب ١٩٤٦"],
      title:["What Eid gave the composer","ماذا كان العيد يعني للملحّن؟"],
      body:["In Al-Muntada’s illustrated feature on Eid, Yahya said that the joy of the approaching holiday put him in the mood to take up his oud and compose. He named his setting of Ahmad Shawqi’s Wulida al-Huda as one that had found particular success. The magazine printed his portrait beside his answer.","قال يحيى في باب «العيد والفنّ» من مجلة «المنتدى» إنّ فرحة اقتراب العيد تدفعه إلى تناول عوده والتلحين. وذكر أن تلحينه قصيدة أحمد شوقي «وُلِد الهدى» لاقى نجاحاً كبيراً. ونشرت المجلة صورته إلى جوار إجابته."],
      sources:[source("Al-Muntada · original interview, p. 18","المنتدى · الحوار الأصلي، ص ١٨","https://www.nli.org.il/ar/newspapers/almuntada/1946/08/28/01/article/9/"),source("Hamza al-Buheisi · Al-Araby Al-Jadeed","حمزة البحيصي · العربي الجديد","https://www.alaraby.co.uk/في-حجرة-التأليف-عن-الألحان-وما-يقف-وراءها")]
    },
    {
      date:["1948","١٩٤٨"],
      title:["Displacement to Damascus","من القدس إلى دمشق بعد النكبة"],
      body:["The Nakba forced Yahya from Palestine. Al-Jundi, writing during his lifetime, says he waited a year in Damascus in the hope of returning home. At Damascus Radio, Shafiq Shabib entrusted him with supervising music, rehearsing the choir and helping singers record the older repertoire.","هجّرت النكبة يحيى من فلسطين إلى دمشق. وكتب أدهم الجندي في حياته أنه أمضى هناك سنة على أمل العودة إلى بلاده. وفي إذاعة دمشق عهد إليه شفيق شبيب بالإشراف على الموسيقى وتدريب الجوقة الغنائية والعمل مع المطربين على تسجيل ألحان التراث."],
      sources:[jundi,enc]
    },
    {
      date:["1950–1951","١٩٥٠–١٩٥١"],
      title:["Teaching oud and muwashshahat","تدريس العود والموشّحات"],
      body:["In December 1950, Yahya was appointed artistic adviser and teacher at the Eastern Music Institute in Damascus. Classes began in March 1951. He taught oud, Arab music and muwashshahat. One pupil, Adnan Abu al-Shamat, studied composition with him as well as the dawr, a vocal form in the classical Arabic tradition.","في كانون الأول ١٩٥٠ عُيّن السعودي مستشاراً فنياً ومدرّساً في المعهد الموسيقي الشرقي بدمشق، وبدأت الدروس في آذار ١٩٥١. درّس العود وعلوم الموسيقى الشرقية والموشحات. ومن تلامذته عدنان أبو الشامات، الذي أخذ عنه التلحين وفنّ الدور الغنائي."],
      sources:[enc,source("Music in Syria · Adnan Abu al-Shamat’s training","الموسيقا في سورية · دراسة عدنان أبو الشامات","https://www.arabicmusicallibrary.com/Library%20Books/Syrian%20Music%20and%20arts.pdf")]
    },
    {
      date:["1959","١٩٥٩"],
      title:["The Damascus radio years","سنوات الإذاعة السورية"],
      body:["When the institute closed in 1959, Yahya continued working at Syrian Radio. The Arab Encyclopedia lists his recordings of Sayed Darwish songs for Damascus, including Ana Huweit and Ya Fu’adi Leh Bete‘shaq. It also credits him with original compositions for voices including Mary Jubran and Karawan.","بعد إغلاق المعهد عام ١٩٥٩، واصل يحيى عمله في الإذاعة السورية. ومن تسجيلاته لإذاعة دمشق، كما تذكر الموسوعة العربية، دورا «أنا هويت» و«يا فؤادي ليه بتعشق» من ألحان سيد درويش. ومن الأصوات التي غنّت ألحان السعودي ماري جبران وكروان."],
      sources:[enc]
    },
    {
      date:["1962","١٩٦٢"],
      title:["An afternoon with Hussein Nazek","في بيت حسين نازك بعمّان"],
      body:["Hussein Nazek remembered coming home late for lunch in Amman and finding his father with his childhood friend, Abu As‘ad: Yahya Saudi. Yahya asked the young musician question after question. Their conversation lasted until evening. Nazek, then studying with Yusuf Khasho, remembered Yahya’s wish to learn more about writing for orchestra. The Palestinian news agency WAFA dates the meeting to 1962 and says Nazek learned from him during several months that Yahya spent at Amman Radio.","عاد حسين نازك يوماً متأخراً عن الغداء، فوجد في دارهم بعمّان ضيفاً من رفاق طفولة أبيه: أبا أسعد، يحيى السعودي. أخذ يحيى يسأل الفتى عن الموسيقى، وامتد الحديث إلى المساء. وكان نازك يومها تلميذاً ليوسف خاشو. وبقي في ذاكرته أن السعودي نفسه كان يتمنّى التوسّع في دراسة الكتابة للأوركسترا. وتؤرّخ وكالة «وفا» تعارفهما بسنة ١٩٦٢، وتذكر أن نازك أخذ عن السعودي من علوم الموسيقى الشرقية في الأشهر التي أمضاها في إذاعة عمّان."],
      sources:[nazek(94),nazek(95),source("WAFA · biography of Hussein Nazek","وفا · سيرة حسين نازك","https://info.wafa.ps/Home/PersonDetails/383")]
    },
    {
      date:["1965","١٩٦٥"],
      title:["Two accounts of his final journey","روايتان عن رحيله"],
      body:["Yahya died in 1965. Samim al-Sharif’s entry in the Arab Encyclopedia gives Damascus as the place of death, and the AMAR Foundation records the same city. Hussein Nazek gives a different account: he says Yahya died in Amman and was buried in Jerusalem.","توفّي يحيى السعودي سنة ١٩٦٥. حدّد صميم الشريف في الموسوعة العربية دمشق مكاناً لوفاته، وهو ما تذكره أيضاً مؤسسة «أمار». أمّا حسين نازك فكتب أنه توفّي في عمّان ودُفن في القدس."],
      sources:[enc,nazek(98),source("AMAR Foundation · artist catalogue","مؤسسة أمار · دليل الفنانين","https://www.amar-foundation.org/ar/artists/يحيى-السعودي/")]
    }
  ];
})();
