/* ELEnautas · Interfaz en 13 lenguas y traducción de explicaciones */
/* ===== Interfaz en 13 lenguas (es, en, ru, ar, zh, fr, de, pl, hu, cs, hi, ja, it) ===== */
const I18L=['es','en','ru','ar','zh','fr','de','pl','hu','cs','hi','ja','it'];
const I18NAME=['Español','English','Русский','العربية','中文','Français','Deutsch','Polski','Magyar','Čeština','हिन्दी','日本語','Italiano'];
const I18=[
['Inicio','Home','Главная','الرئيسية','首页','Accueil','Start','Start','Kezdőlap','Úvod','मुखपृष्ठ','ホーム','Home'],
['Niveles','Levels','Уровни','المستويات','级别','Niveaux','Niveaus','Poziomy','Szintek','Úrovně','स्तर','レベル','Livelli'],
['Aprende solo','Self-study','Самостоятельно','تعلّم وحدك','自学','Autonomie','Selbstlernen','Samodzielna nauka','Önálló tanulás','Samostudium','स्वयं सीखें','独学','Autoapprendimento'],
['Exámenes','Exams','Экзамены','الامتحانات','考试','Examens','Prüfungen','Egzaminy','Vizsgák','Zkoušky','परीक्षाएँ','試験','Esami'],
['Literatura','Literature','Литература','الأدب','文学','Littérature','Literatur','Literatura','Irodalom','Literatura','साहित्य','文学','Letteratura'],
['Arte','Art','Искусство','الفن','艺术','Art','Kunst','Sztuka','Művészet','Umění','कला','美術','Arte'],
['Cine','Cinema','Кино','السينما','电影','Cinéma','Kino','Kino','Film','Film','सिनेमा','映画','Cinema'],
['Música','Music','Музыка','الموسيقى','音乐','Musique','Musik','Muzyka','Zene','Hudba','संगीत','音楽','Musica'],
['Lengua','Language','Язык','اللغة','语言','Langue','Sprache','Język','Nyelv','Jazyk','भाषा','言語','Lingua'],
['Países','Countries','Страны','البلدان','国家','Pays','Länder','Kraje','Országok','Země','देश','国々','Paesi'],
['Profes','Teachers','Преподавателям','المعلمون','教师','Enseignants','Lehrkräfte','Nauczyciele','Tanároknak','Učitelé','शिक्षक','教師向け','Docenti'],
['Mi espacio','My space','Моё пространство','مساحتي','我的空间','Mon espace','Mein Bereich','Moja przestrzeń','Saját tér','Můj prostor','मेरा स्थान','マイページ','Il mio spazio'],
['Buscar','Search','Поиск','بحث','搜索','Rechercher','Suchen','Szukaj','Keresés','Hledat','खोजें','検索','Cerca'],
['Contraste','Contrast','Контраст','التباين','对比度','Contraste','Kontrast','Kontrast','Kontraszt','Kontrast','कंट्रास्ट','コントラスト','Contrasto'],
['Lectura fácil','Easy read','Лёгкое чтение','قراءة سهلة','简易阅读','Lecture facile','Leichte Sprache','Łatwy tekst','Könnyen érthető','Snadné čtení','आसान पठन','やさしい表示','Lettura facile'],
['Accesibilidad','Accessibility','Доступность','إمكانية الوصول','无障碍','Accessibilité','Barrierefreiheit','Dostępność','Akadálymentesség','Přístupnost','सुलभता','アクセシビリティ','Accessibilità'],
['Idioma y país','Language & country','Язык и страна','اللغة والبلد','语言和国家','Langue et pays','Sprache und Land','Język i kraj','Nyelv és ország','Jazyk a země','भाषा और देश','言語と国','Lingua e paese'],
['Autoaprendizaje','Self-study','Самообучение','التعلّم الذاتي','自主学习','Auto-apprentissage','Selbststudium','Samodzielna nauka','Önálló tanulás','Samostudium','स्व-अध्ययन','自習','Autoapprendimento'],
['DELE de A1 a C2','DELE A1 to C2','DELE от A1 до C2','DELE من A1 إلى C2','DELE A1至C2','DELE de A1 à C2','DELE A1 bis C2','DELE od A1 do C2','DELE A1–C2','DELE od A1 do C2','DELE A1 से C2','DELE A1〜C2','DELE da A1 a C2'],
['DELE para escolares','DELE for schools','DELE для школьников','DELE لطلاب المدارس','青少年DELE','DELE scolaire','DELE für Schüler','DELE dla uczniów','DELE diákoknak','DELE pro školáky','स्कूली DELE','中高生向けDELE','DELE per studenti'],
['Lecturas por niveles','Graded readings','Чтение по уровням','قراءات حسب المستوى','分级阅读','Lectures par niveaux','Lektüren nach Niveau','Lektury według poziomów','Olvasmányok szintenként','Četba podle úrovní','स्तरानुसार पाठ','レベル別読み物','Letture per livelli'],
['Autores y épocas','Authors and periods','Авторы и эпохи','المؤلفون والعصور','作家与时代','Auteurs et époques','Autoren und Epochen','Autorzy i epoki','Szerzők és korszakok','Autoři a epochy','लेखक और युग','作家と時代','Autori ed epoche'],
['Teatro','Theatre','Театр','المسرح','戏剧','Théâtre','Theater','Teatr','Színház','Divadlo','रंगमंच','演劇','Teatro'],
['Escritores actuales','Contemporary writers','Современные писатели','كتّاب معاصرون','当代作家','Écrivains actuels','Heutige Autoren','Współcześni pisarze','Kortárs írók','Současní spisovatelé','समकालीन लेखक','現代の作家','Scrittori contemporanei'],
['Guinea Ecuatorial','Equatorial Guinea','Экваториальная Гвинея','غينيا الاستوائية','赤道几内亚','Guinée équatoriale','Äquatorialguinea','Gwinea Równikowa','Egyenlítői-Guinea','Rovníková Guinea','इक्वेटोरियल गिनी','赤道ギニア','Guinea Equatoriale'],
['Refranero','Proverbs','Пословицы','الأمثال','谚语','Proverbes','Sprichwörter','Przysłowia','Közmondások','Přísloví','कहावतें','ことわざ','Proverbi'],
['Películas','Films','Фильмы','الأفلام','影片','Films','Filme','Filmy','Filmek','Filmy','फ़िल्में','映画作品','Film'],
['Vídeos y audio','Video and audio','Видео и аудио','فيديو وصوت','视频和音频','Vidéos et audio','Videos und Audio','Wideo i audio','Videók és hang','Videa a zvuk','वीडियो और ऑडियो','動画と音声','Video e audio'],
['Canciones y cantantes','Songs and singers','Песни и певцы','أغانٍ ومغنّون','歌曲与歌手','Chansons et chanteurs','Lieder und Sänger','Piosenki i wykonawcy','Dalok és énekesek','Písně a zpěváci','गीत और गायक','歌と歌手','Canzoni e cantanti'],
['Copla y folclóricas','Copla and folk singers','Копла и фольклор','الكوبلا والفولكلور','科普拉与民谣歌手','Copla et chanteuses folkloriques','Copla und Volkssängerinnen','Copla i śpiewaczki ludowe','Copla és népi énekesnők','Copla a lidové zpěvačky','कोपला और लोकगायिकाएँ','コプラと民謡歌手','Copla e cantanti folk'],
['Gramática cognitiva','Cognitive grammar','Когнитивная грамматика','القواعد المعرفية','认知语法','Grammaire cognitive','Kognitive Grammatik','Gramatyka kognitywna','Kognitív nyelvtan','Kognitivní gramatika','संज्ञानात्मक व्याकरण','認知文法','Grammatica cognitiva'],
['Gramática contrastiva','Contrastive grammar','Сопоставительная грамматика','القواعد المقارنة','对比语法','Grammaire contrastive','Kontrastive Grammatik','Gramatyka kontrastywna','Kontrasztív nyelvtan','Kontrastivní gramatika','तुलनात्मक व्याकरण','対照文法','Grammatica contrastiva'],
['Pronunciación','Pronunciation','Произношение','النطق','发音','Prononciation','Aussprache','Wymowa','Kiejtés','Výslovnost','उच्चारण','発音','Pronuncia'],
['Historia, léxico y fonética','History, vocabulary and phonetics','История, лексика и фонетика','التاريخ والمفردات والصوتيات','历史、词汇与语音','Histoire, lexique et phonétique','Geschichte, Wortschatz und Phonetik','Historia, słownictwo i fonetyka','Történet, szókincs és fonetika','Dějiny, slovní zásoba a fonetika','इतिहास, शब्दावली और ध्वनिविज्ञान','歴史・語彙・音声','Storia, lessico e fonetica'],
['Variedades del español','Varieties of Spanish','Варианты испанского','تنوعات الإسبانية','西班牙语变体','Variétés de l’espagnol','Varietäten des Spanischen','Odmiany hiszpańskiego','A spanyol változatai','Varianty španělštiny','स्पेनिश की किस्में','スペイン語の変種','Varietà dello spagnolo'],
['Lenguas del mundo hispánico','Languages of the Hispanic world','Языки испаноязычного мира','لغات العالم الإسباني','西语世界的语言','Langues du monde hispanique','Sprachen der hispanischen Welt','Języki świata hiszpańskiego','A hispán világ nyelvei','Jazyky hispánského světa','हिस्पैनिक दुनिया की भाषाएँ','スペイン語圏の言語','Lingue del mondo ispanico'],
['Tareas con ficha','Task worksheets','Задания с карточками','مهام بأوراق عمل','任务练习单','Tâches avec fiche','Aufgaben mit Arbeitsblatt','Zadania z kartą pracy','Feladatlapos feladatok','Úkoly s pracovním listem','वर्कशीट सहित कार्य','ワークシート付き課題','Compiti con scheda'],
['Alfabetización','Literacy','Обучение грамоте','محو الأمية','识字教育','Alphabétisation','Alphabetisierung','Alfabetyzacja','Írás-olvasás','Gramotnost','साक्षरता','識字教育','Alfabetizzazione'],
['Materiales y fichas','Materials and worksheets','Материалы и карточки','مواد وأوراق عمل','材料与练习单','Matériaux et fiches','Materialien und Arbeitsblätter','Materiały i karty','Anyagok és feladatlapok','Materiály a pracovní listy','सामग्री और वर्कशीट','教材とワークシート','Materiali e schede'],
['Auxiliares','Language assistants','Ассистенты','المساعدون','语言助教','Assistants','Sprachassistenten','Asystenci','Nyelvi asszisztensek','Asistenti','सहायक','語学アシスタント','Assistenti'],
['Lectores','Lecturers','Лекторы','المحاضرون','外教讲师','Lecteurs','Lektoren','Lektorzy','Lektorok','Lektoři','व्याख्याता','講師','Lettori'],
['Fines específicos','Specific purposes','Специальные цели','لأغراض محددة','专门用途','Objectifs spécifiques','Fachsprache','Cele specjalistyczne','Szaknyelv','Odborné účely','विशिष्ट उद्देश्य','特定目的','Fini specifici'],
['Guía del profesorado','Teacher’s guide','Руководство для учителя','دليل المعلم','教师指南','Guide de l’enseignant','Lehrerhandbuch','Przewodnik nauczyciela','Tanári útmutató','Příručka pro učitele','शिक्षक मार्गदर्शिका','教師用ガイド','Guida per docenti'],
['Misiones','Missions','Миссии','المهمات','任务','Missions','Missionen','Misje','Küldetések','Mise','मिशन','ミッション','Missioni'],
['Taller','Workshop','Мастерская','الورشة','工作坊','Atelier','Werkstatt','Warsztat','Műhely','Dílna','कार्यशाला','ワークショップ','Laboratorio'],
['Pasaporte','Passport','Паспорт','جواز السفر','护照','Passeport','Pass','Paszport','Útlevél','Pas','पासपोर्ट','パスポート','Passaporto'],
['Sugerencias','Suggestions','Предложения','اقتراحات','建议','Suggestions','Vorschläge','Sugestie','Javaslatok','Návrhy','सुझाव','提案','Suggerimenti'],
['Historia del Arte','Art history','История искусства','تاريخ الفن','艺术史','Histoire de l’art','Kunstgeschichte','Historia sztuki','Művészettörténet','Dějiny umění','कला इतिहास','美術史','Storia dell’arte'],
['Personas ciegas','Blind learners','Незрячие','المكفوفون','盲人','Personnes aveugles','Blinde Menschen','Osoby niewidome','Vak tanulók','Nevidomí','दृष्टिबाधित','視覚障害者','Persone cieche'],
['ELE y lengua de signos','Spanish and sign language','Испанский и жестовый язык','الإسبانية ولغة الإشارة','西语与手语','Espagnol et langue des signes','Spanisch und Gebärdensprache','Hiszpański i język migowy','Spanyol és jelnyelv','Španělština a znakový jazyk','स्पेनिश और सांकेतिक भाषा','スペイン語と手話','Spagnolo e lingua dei segni'],
['🖨️ Imprimir','🖨️ Print','🖨️ Печать','🖨️ طباعة','🖨️ 打印','🖨️ Imprimer','🖨️ Drucken','🖨️ Drukuj','🖨️ Nyomtatás','🖨️ Tisk','🖨️ प्रिंट करें','🖨️ 印刷','🖨️ Stampa'],
['↻ Otra partida','↻ Play again','↻ Ещё раз','↻ جولة أخرى','↻ 再玩一次','↻ Rejouer','↻ Noch einmal','↻ Zagraj jeszcze raz','↻ Új játék','↻ Hrát znovu','↻ फिर से खेलें','↻ もう一回','↻ Gioca ancora'],
['Comprobar','Check','Проверить','تحقّق','检查','Vérifier','Prüfen','Sprawdź','Ellenőrzés','Zkontrolovat','जाँचें','確認','Verifica'],
['Escuchar','Listen','Слушать','استمع','听','Écouter','Anhören','Słuchaj','Meghallgatás','Poslechnout','सुनें','聞く','Ascolta'],
['Parar','Stop','Стоп','إيقاف','停止','Arrêter','Stopp','Zatrzymaj','Leállítás','Zastavit','रोकें','停止','Ferma'],
['▶ Escuchar','▶ Listen','▶ Слушать','▶ استمع','▶ 听','▶ Écouter','▶ Anhören','▶ Słuchaj','▶ Meghallgatás','▶ Poslechnout','▶ सुनें','▶ 聞く','▶ Ascolta'],
['■ Parar','■ Stop','■ Стоп','■ إيقاف','■ 停止','■ Arrêter','■ Stopp','■ Zatrzymaj','■ Leállítás','■ Zastavit','■ रोकें','■ 停止','■ Ferma'],
['Ver la solución','Show the answer','Показать ответ','اعرض الحل','查看答案','Voir la solution','Lösung zeigen','Pokaż rozwiązanie','Megoldás','Zobrazit řešení','उत्तर देखें','答えを見る','Vedi la soluzione'],
['Tengo cuenta','I have an account','У меня есть аккаунт','لديّ حساب','我有账户','J’ai un compte','Ich habe ein Konto','Mam konto','Van fiókom','Mám účet','मेरा खाता है','アカウントあり','Ho un account'],
['Empezar','Start','Начать','ابدأ','开始','Commencer','Starten','Start','Indítás','Začít','शुरू करें','開始','Inizia'],
['Reiniciar','Reset','Сбросить','إعادة','重置','Réinitialiser','Zurücksetzen','Resetuj','Újra','Znovu','फिर से','リセット','Ricomincia'],
['Marcar como hecha','Mark as done','Отметить выполненным','علّم كمنجزة','标记为完成','Marquer comme faite','Als erledigt markieren','Oznacz jako wykonane','Késznek jelöl','Označit jako hotové','पूर्ण चिह्नित करें','完了にする','Segna come fatta'],
['Ficha completa','Full worksheet','Полная карточка','الورقة كاملة','完整练习单','Fiche complète','Ganzes Arbeitsblatt','Pełna karta','Teljes feladatlap','Celý list','पूरी वर्कशीट','全体を見る','Scheda completa'],
['Explicación completa','Full explanation','Полное объяснение','الشرح الكامل','完整解释','Explication complète','Ganze Erklärung','Pełne wyjaśnienie','Teljes magyarázat','Celé vysvětlení','पूरी व्याख्या','詳しい説明','Spiegazione completa'],
['Todos','All','Все','الكل','全部','Tous','Alle','Wszystkie','Mind','Vše','सभी','すべて','Tutti'],
['Todas','All','Все','الكل','全部','Toutes','Alle','Wszystkie','Mind','Vše','सभी','すべて','Tutte'],
['Estructura y simulacro','Structure and mock exam','Структура и пробный экзамен','البنية والامتحان التجريبي','结构与模拟考试','Structure et examen blanc','Aufbau und Probeprüfung','Struktura i egzamin próbny','Felépítés és próbavizsga','Struktura a cvičný test','संरचना और अभ्यास परीक्षा','構成と模擬試験','Struttura e simulazione'],
['Cerrar','Close','Закрыть','إغلاق','关闭','Fermer','Schließen','Zamknij','Bezárás','Zavřít','बंद करें','閉じる','Chiudi'],
['Soy alumno','I’m a student','Я ученик','أنا طالب','我是学生','Je suis élève','Ich lerne','Jestem uczniem','Tanuló vagyok','Jsem student','मैं विद्यार्थी हूँ','学習者です','Sono studente'],
['Soy profesor','I’m a teacher','Я учитель','أنا معلّم','我是老师','Je suis enseignant','Ich unterrichte','Jestem nauczycielem','Tanár vagyok','Jsem učitel','मैं शिक्षक हूँ','教師です','Sono docente'],
['Todo','Everything','Всё','الكل','全部','Tout','Alles','Wszystko','Minden','Vše','सब कुछ','すべて','Tutto'],
['Buscar en ELEnautas','Search ELEnautas','Поиск по ELEnautas','ابحث في ELEnautas','在ELEnautas中搜索','Rechercher dans ELEnautas','ELEnautas durchsuchen','Szukaj w ELEnautas','Keresés a ELEnautas-ben','Hledat v ELEnautas','ELEnautas में खोजें','ELEnautas内を検索','Cerca in ELEnautas'],
['Prepara el DELE','Prepare for the DELE','Подготовка к DELE','استعد لـ DELE','备考DELE','Préparer le DELE','DELE vorbereiten','Przygotuj się do DELE','Készülj a DELE-re','Příprava na DELE','DELE की तैयारी','DELE対策','Prepara il DELE'],
['Niveles del MCER','CEFR levels','Уровни CEFR','مستويات الإطار الأوروبي','欧框等级','Niveaux du CECRL','GER-Niveaus','Poziomy ESOKJ','KER-szintek','Úrovně SERR','CEFR स्तर','CEFRレベル','Livelli del QCER'],
['Exámenes DELE','DELE exams','Экзамены DELE','امتحانات DELE','DELE考试','Examens DELE','DELE-Prüfungen','Egzaminy DELE','DELE-vizsgák','Zkoušky DELE','DELE परीक्षाएँ','DELE試験','Esami DELE'],
['Museos','Museums','Музеи','المتاحف','博物馆','Musées','Museen','Muzea','Múzeumok','Muzea','संग्रहालय','美術館','Musei'],
['Siguiente','Next','Далее','التالي','下一个','Suivant','Weiter','Dalej','Tovább','Další','अगला','次へ','Avanti'],
['Borrar','Clear','Очистить','امسح','清除','Effacer','Löschen','Wyczyść','Törlés','Smazat','मिटाएँ','消す','Cancella'],
['Corregir','Correct','Проверить ответы','صحّح','批改','Corriger','Korrigieren','Popraw','Javítás','Opravit','सुधारें','採点する','Correggi'],
['Exámenes DELE de A1 a C2','DELE exams from A1 to C2','Экзамены DELE от A1 до C2','امتحانات DELE من A1 إلى C2','DELE考试（A1至C2）','Examens DELE de A1 à C2','DELE-Prüfungen A1 bis C2','Egzaminy DELE od A1 do C2','DELE-vizsgák A1-től C2-ig','Zkoušky DELE od A1 do C2','DELE परीक्षाएँ A1 से C2','DELE試験 A1〜C2','Esami DELE da A1 a C2'],
['Prueba CCSE','CCSE test (Spanish nationality)','Тест CCSE (гражданство Испании)','اختبار CCSE (الجنسية الإسبانية)','CCSE考试（西班牙国籍）','Épreuve CCSE (nationalité espagnole)','CCSE-Prüfung (spanische Staatsbürgerschaft)','Test CCSE (obywatelstwo hiszpańskie)','CCSE-vizsga (spanyol állampolgárság)','Test CCSE (španělské občanství)','CCSE परीक्षा (स्पेनिश नागरिकता)','CCSE試験（スペイン国籍）','Prova CCSE (cittadinanza spagnola)'],
['Accesibilidad para personas ciegas','Accessibility for blind learners','Доступность для незрячих','إمكانية الوصول للمكفوفين','盲人无障碍','Accessibilité pour les personnes aveugles','Barrierefreiheit für Blinde','Dostępność dla osób niewidomych','Akadálymentesség vakoknak','Přístupnost pro nevidomé','दृष्टिबाधितों के लिए सुलभता','視覚障害者のためのアクセシビリティ','Accessibilità per persone cieche'],
['Alfabetización de personas adultas','Adult literacy','Обучение грамоте взрослых','محو أمية الكبار','成人识字教育','Alphabétisation des adultes','Alphabetisierung Erwachsener','Alfabetyzacja dorosłych','Felnőttek írás-olvasás tanítása','Gramotnost dospělých','प्रौढ़ साक्षरता','成人の識字教育','Alfabetizzazione degli adulti'],
['Idioma de la interfaz','Interface language','Язык интерфейса','لغة الواجهة','界面语言','Langue de l’interface','Sprache der Oberfläche','Język interfejsu','Felület nyelve','Jazyk rozhraní','इंटरफ़ेस की भाषा','表示言語','Lingua dell’interfaccia'],
['Tu lengua','Your language','Ваш язык','لغتك','你的母语','Ta langue','Deine Sprache','Twój język','Anyanyelved','Tvůj jazyk','आपकी भाषा','あなたの言語','La tua lingua'],
['Tu país','Your country','Ваша страна','بلدك','你的国家','Ton pays','Dein Land','Twój kraj','Országod','Tvoje země','आपका देश','あなたの国','Il tuo paese'],
['Explicaciones en tu idioma','Explanations in your language','Объяснения на вашем языке','الشروح بلغتك','用你的语言解释','Explications dans ta langue','Erklärungen in deiner Sprache','Wyjaśnienia w twoim języku','Magyarázatok a nyelveden','Vysvětlení ve tvém jazyce','आपकी भाषा में व्याख्या','あなたの言語で説明','Spiegazioni nella tua lingua'],
['Aplicar','Apply','Применить','تطبيق','应用','Appliquer','Übernehmen','Zastosuj','Alkalmaz','Použít','लागू करें','適用','Applica'],
['Traducir','Translate','Перевести','ترجمة','翻译','Traduire','Übersetzen','Przetłumacz','Fordítás','Přeložit','अनुवाद करें','翻訳','Traduci'],
['Cambiar','Change','Изменить','تغيير','更改','Changer','Ändern','Zmień','Módosítás','Změnit','बदलें','変更','Cambia']];
const I18M=new Map(I18.map(r=>[r[0],r]));
const t12=s=>{const k=I18L.indexOf(S.ui||'es'),r=I18M.get(s);return r&&k>0?r[k]:s};
const I18SEL='#hdmini .tb span, .nav a, .hubnav a, .hubk, header .tb, header .tb span, .view:not([hidden]) h1, .view:not([hidden]) h2, .view:not([hidden]) button, .view:not([hidden]) a.btn, .view:not([hidden]) summary, #srch h2, #srch h3, #srch button, .foot a, .foot b, .v11t b, .lgbar button';
let I18BUSY=false;
const applyI18n=()=>{if(I18BUSY)return;I18BUSY=true;const k=I18L.indexOf(S.ui||'es');
 try{$$(I18SEL).forEach(el=>{if(el.childElementCount)return;const orig=el.dataset.es!==undefined?el.dataset.es:el.textContent.trim();const r=I18M.get(orig);if(!r)return;const tx=k>0?r[k]:r[0];if(el.textContent!==tx){el.dataset.es=orig;el.textContent=tx}if(k>0){el.lang=I18L[k];if(I18L[k]==='ar')el.dir='rtl';else el.removeAttribute('dir')}else{el.removeAttribute('lang');el.removeAttribute('dir')}})}catch(e){}
 document.documentElement.dataset.ui=I18L[k]||'es';I18BUSY=false};
/* Traducción de explicaciones (Translator API de Chrome o Google Traductor) */
const XPLSEL='.xpl, .gcl, .figrid > div > section, .auex, .aunote, .tkobj, .chead > p, .clc, .sobj, .alguide p, .artx, .lmx';
const xlg=()=>{const u=S.ui||'es';if(u!=='es')return u;const m={en:'en',ru:'ru',ar:'ar',zh:'zh',fr:'fr',de:'de',pl:'pl',hu:'hu',cs:'cs',hi:'hi',ja:'ja',it:'it',pt:'pt',ko:'ko',tr:'tr',uk:'uk',vi:'vi',nl:'nl',sv:'sv',da:'da',fi:'fi',el:'el',bg:'bg',hr:'hr',lt:'lt',lv:'lv',ro:'ro',th:'th',he:'he',bn:'bn',id:'id'};return m[S.lang]||'en'};
const xplMark=()=>{if(!S.xpl)return;$$('.view:not([hidden]) '+XPLSEL.split(', ').join(', .view:not([hidden]) ')).forEach(el=>{if(el.closest('.trout')||el.querySelector(':scope > .trb')||el.closest('.ex'))return;const b=document.createElement('button');b.type='button';b.className='trb';b.dataset.act='trx';b.textContent='🌐 '+t12('Traducir');b.setAttribute('aria-label',t12('Traducir')+' ('+xlg()+')');el.prepend(b)})};
const xplText=el=>{const c=el.cloneNode(true);c.querySelectorAll('.trb,.trout,button,svg').forEach(x=>x.remove());return c.innerText.trim()};
const xplGo=async b=>{const el=b.parentElement,tx=xplText(el),to=xlg();if(!tx)return;const old=el.querySelector(':scope > .trout');if(old){old.remove();return}
 const out=document.createElement('div');out.className='trout';out.lang=to;out.dir='auto';out.textContent='…';el.append(out);
 try{if('Translator' in self){const opt={sourceLanguage:'es',targetLanguage:to};const av=await Translator.availability(opt);if(av!=='unavailable'){const tr=await Translator.create(opt);const parts=tx.split(/\n+/);const res=[];for(const p of parts)res.push(p.trim()?await tr.translate(p):'');out.textContent=res.join('\n');return}}}catch(e){}
 out.remove();const g=to==='zh'?'zh-CN':to;window.open('https://translate.google.com/?sl=es&tl='+g+'&text='+encodeURIComponent(tx.slice(0,4500))+'&op=translate','_blank','noopener');toast('Se ha abierto la traducción en Google Traductor.')};
