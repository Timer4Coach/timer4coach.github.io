/* Page d'autorisation OAuth de Timer4Coach (Supabase Auth y envoie le navigateur avec authorization_id).
   Le coach accepte ou refuse dans l'app de son téléphone, qui dépose la réponse (supabase/autorisations-ia.sql) ;
   la page la relit toutes les deux secondes et renvoie le navigateur vers l'IA. */
(function () {
  "use strict";
  var API = "https://uyykwnzvwwaerzpgsqsp.supabase.co/rest/v1/rpc/lire_autorisation_ia";
  var CLE = "sb_publishable_aVIcrblTbubwlgXsXMuLsw_D9gQUqPy";
  var DUREE_MAX = 15 * 60 * 1000;

  var TEXTES = {
    fr: {
      titre: "Connecter ton IA",
      intro: "Ton IA demande à envoyer des séances dans Timer4Coach. Tu acceptes ou refuses dans l'app de ton téléphone.",
      etape1: "Ouvre l'appareil photo de ton téléphone et vise ce code.",
      etape2: "Touche « Ouvrir dans Timer4Coach ».",
      etape3: "Accepte la connexion : cette page te renvoie vers ton IA.",
      ouvrir: "Ouvrir Timer4Coach",
      retour: "Accepte dans l'app, puis reviens ici : la connexion se termine toute seule.",
      attente: "En attente de ta réponse dans l'app…",
      fait: "C'est fait. Retour vers ton IA…",
      expire: "La demande a expiré. Relance la connexion depuis ton IA.",
      manque: "Adresse incomplète. Relance la connexion depuis ton IA.",
      note: "L'IA pourra seulement envoyer des séances dans ton app. Tu peux la déconnecter à tout moment dans les Réglages."
    },
    en: {
      titre: "Connect your AI",
      intro: "Your AI asks to send sessions to Timer4Coach. Accept or decline in the app on your phone.",
      etape1: "Open your phone's camera and point it at this code.",
      etape2: "Tap \"Open in Timer4Coach\".",
      etape3: "Accept the connection: this page takes you back to your AI.",
      ouvrir: "Open Timer4Coach",
      retour: "Accept in the app, then come back here: the connection finishes by itself.",
      attente: "Waiting for your answer in the app…",
      fait: "Done. Back to your AI…",
      expire: "The request has expired. Start the connection again from your AI.",
      manque: "Incomplete address. Start the connection again from your AI.",
      note: "The AI can only send sessions to your app. You can disconnect it at any time in Settings."
    },
    "de": {"titre": "Deine KI verbinden", "intro": "Deine KI möchte Einheiten an Timer4Coach senden. Du nimmst an oder lehnst ab, in der App auf deinem Smartphone.", "etape1": "Öffne die Kamera deines Smartphones und richte sie auf diesen Code.", "etape2": "Tippe auf „In Timer4Coach öffnen“.", "etape3": "Nimm die Verbindung an: Diese Seite bringt dich zurück zu deiner KI.", "ouvrir": "Timer4Coach öffnen", "retour": "Nimm in der App an und komm dann hierher zurück: Die Verbindung wird automatisch abgeschlossen.", "attente": "Warte auf deine Antwort in der App…", "fait": "Erledigt. Zurück zu deiner KI…", "expire": "Die Anfrage ist abgelaufen. Starte die Verbindung erneut in deiner KI.", "manque": "Unvollständige Adresse. Starte die Verbindung erneut in deiner KI.", "note": "Die KI kann nur Einheiten an deine App senden. Du kannst sie jederzeit in den Einstellungen trennen."},
    "es": {"titre": "Conecta tu IA", "intro": "Tu IA pide enviar sesiones a Timer4Coach. Aceptas o rechazas en la app de tu teléfono.", "etape1": "Abre la cámara de tu teléfono y apunta a este código.", "etape2": "Toca «Abrir en Timer4Coach».", "etape3": "Acepta la conexión: esta página te devuelve a tu IA.", "ouvrir": "Abrir Timer4Coach", "retour": "Acepta en la app y vuelve aquí: la conexión termina sola.", "attente": "Esperando tu respuesta en la app…", "fait": "Listo. Volviendo a tu IA…", "expire": "La solicitud ha caducado. Vuelve a iniciar la conexión desde tu IA.", "manque": "Dirección incompleta. Vuelve a iniciar la conexión desde tu IA.", "note": "La IA solo podrá enviar sesiones a tu app. Puedes desconectarla cuando quieras en Ajustes."},
    "it": {"titre": "Collega la tua IA", "intro": "La tua IA chiede di inviare sessioni a Timer4Coach. Accetti o rifiuti nell'app del tuo telefono.", "etape1": "Apri la fotocamera del telefono e inquadra questo codice.", "etape2": "Tocca «Apri in Timer4Coach».", "etape3": "Accetta la connessione: questa pagina ti riporta alla tua IA.", "ouvrir": "Apri Timer4Coach", "retour": "Accetta nell'app, poi torna qui: la connessione si completa da sola.", "attente": "In attesa della tua risposta nell'app…", "fait": "Fatto. Torno alla tua IA…", "expire": "La richiesta è scaduta. Riavvia la connessione dalla tua IA.", "manque": "Indirizzo incompleto. Riavvia la connessione dalla tua IA.", "note": "L'IA potrà solo inviare sessioni alla tua app. Puoi scollegarla in qualsiasi momento nelle Impostazioni."},
    "pt-BR": {"titre": "Conecte sua IA", "intro": "Sua IA pede para enviar sessões ao Timer4Coach. Você aceita ou recusa no app do seu celular.", "etape1": "Abra a câmera do celular e aponte para este código.", "etape2": "Toque em “Abrir no Timer4Coach”.", "etape3": "Aceite a conexão: esta página leva você de volta à sua IA.", "ouvrir": "Abrir o Timer4Coach", "retour": "Aceite no app e volte aqui: a conexão termina sozinha.", "attente": "Aguardando sua resposta no app…", "fait": "Pronto. Voltando para sua IA…", "expire": "A solicitação expirou. Inicie a conexão de novo pela sua IA.", "manque": "Endereço incompleto. Inicie a conexão de novo pela sua IA.", "note": "A IA só poderá enviar sessões ao seu app. Você pode desconectá-la a qualquer momento nos Ajustes."},
    "pt-PT": {"titre": "Liga a tua IA", "intro": "A tua IA pede para enviar sessões para o Timer4Coach. Aceitas ou recusas na app do teu telemóvel.", "etape1": "Abre a câmara do telemóvel e aponta para este código.", "etape2": "Toca em “Abrir no Timer4Coach”.", "etape3": "Aceita a ligação: esta página leva-te de volta à tua IA.", "ouvrir": "Abrir o Timer4Coach", "retour": "Aceita na app e volta aqui: a ligação termina sozinha.", "attente": "À espera da tua resposta na app…", "fait": "Feito. A voltar à tua IA…", "expire": "O pedido expirou. Volta a iniciar a ligação a partir da tua IA.", "manque": "Endereço incompleto. Volta a iniciar a ligação a partir da tua IA.", "note": "A IA só poderá enviar sessões para a tua app. Podes desligá-la a qualquer momento nas Definições."},
    "nl": {"titre": "Je AI koppelen", "intro": "Je AI vraagt om sessies naar Timer4Coach te sturen. Je accepteert of weigert in de app op je telefoon.", "etape1": "Open de camera van je telefoon en richt hem op deze code.", "etape2": "Tik op 'Open in Timer4Coach'.", "etape3": "Accepteer de koppeling: deze pagina brengt je terug naar je AI.", "ouvrir": "Open Timer4Coach", "retour": "Accepteer in de app en kom dan hier terug: de koppeling rondt zichzelf af.", "attente": "Wachten op je antwoord in de app…", "fait": "Klaar. Terug naar je AI…", "expire": "Het verzoek is verlopen. Start de koppeling opnieuw vanuit je AI.", "manque": "Onvolledig adres. Start de koppeling opnieuw vanuit je AI.", "note": "De AI kan alleen sessies naar je app sturen. Je kunt hem op elk moment ontkoppelen in Instellingen."},
    "da": {"titre": "Forbind din AI", "intro": "Din AI beder om at sende sessioner til Timer4Coach. Du accepterer eller afviser i appen på din telefon.", "etape1": "Åbn kameraet på din telefon, og ret det mod denne kode.", "etape2": "Tryk på »Åbn i Timer4Coach«.", "etape3": "Accepter forbindelsen: Denne side sender dig tilbage til din AI.", "ouvrir": "Åbn Timer4Coach", "retour": "Accepter i appen, og kom så tilbage hertil: Forbindelsen afsluttes af sig selv.", "attente": "Venter på dit svar i appen…", "fait": "Færdig. Tilbage til din AI…", "expire": "Anmodningen er udløbet. Start forbindelsen igen fra din AI.", "manque": "Ufuldstændig adresse. Start forbindelsen igen fra din AI.", "note": "AI'en kan kun sende sessioner til din app. Du kan afbryde den når som helst i Indstillinger."},
    "nb": {"titre": "Koble til KI-en din", "intro": "KI-en din ber om å sende økter til Timer4Coach. Du godtar eller avslår i appen på telefonen.", "etape1": "Åpne kameraet på telefonen og pek det mot denne koden.", "etape2": "Trykk på «Åpne i Timer4Coach».", "etape3": "Godta tilkoblingen: Denne siden sender deg tilbake til KI-en din.", "ouvrir": "Åpne Timer4Coach", "retour": "Godta i appen, og kom så tilbake hit: Tilkoblingen fullføres av seg selv.", "attente": "Venter på svaret ditt i appen…", "fait": "Ferdig. Tilbake til KI-en din…", "expire": "Forespørselen er utløpt. Start tilkoblingen på nytt fra KI-en din.", "manque": "Ufullstendig adresse. Start tilkoblingen på nytt fra KI-en din.", "note": "KI-en kan bare sende økter til appen din. Du kan koble den fra når som helst i Innstillinger."},
    "sv": {"titre": "Anslut din AI", "intro": "Din AI vill skicka pass till Timer4Coach. Du godkänner eller nekar i appen på din telefon.", "etape1": "Öppna kameran på din telefon och rikta den mot den här koden.", "etape2": "Tryck på ”Öppna i Timer4Coach”.", "etape3": "Godkänn anslutningen: den här sidan tar dig tillbaka till din AI.", "ouvrir": "Öppna Timer4Coach", "retour": "Godkänn i appen och kom sedan tillbaka hit: anslutningen slutförs av sig själv.", "attente": "Väntar på ditt svar i appen…", "fait": "Klart. Tillbaka till din AI…", "expire": "Begäran har gått ut. Starta anslutningen igen från din AI.", "manque": "Ofullständig adress. Starta anslutningen igen från din AI.", "note": "AI:n kan bara skicka pass till din app. Du kan koppla från den när som helst i Inställningar."},
    "fi": {"titre": "Yhdistä tekoälysi", "intro": "Tekoälysi pyytää lupaa lähettää harjoituksia Timer4Coachiin. Hyväksyt tai hylkäät puhelimesi sovelluksessa.", "etape1": "Avaa puhelimen kamera ja osoita sillä tätä koodia.", "etape2": "Napauta ”Avaa Timer4Coachissa”.", "etape3": "Hyväksy yhteys: tämä sivu vie sinut takaisin tekoälysi luo.", "ouvrir": "Avaa Timer4Coach", "retour": "Hyväksy sovelluksessa ja palaa sitten tänne: yhteys viimeistellään itsestään.", "attente": "Odotetaan vastaustasi sovelluksessa…", "fait": "Valmis. Palataan tekoälysi luo…", "expire": "Pyyntö on vanhentunut. Aloita yhdistäminen uudelleen tekoälystäsi.", "manque": "Osoite on puutteellinen. Aloita yhdistäminen uudelleen tekoälystäsi.", "note": "Tekoäly voi vain lähettää harjoituksia sovellukseesi. Voit katkaista yhteyden milloin tahansa Asetuksista."},
    "pl": {"titre": "Połącz swoją AI", "intro": "Twoja AI prosi o możliwość wysyłania sesji do Timer4Coach. Akceptujesz lub odrzucasz w aplikacji na telefonie.", "etape1": "Otwórz aparat w telefonie i skieruj go na ten kod.", "etape2": "Stuknij „Otwórz w Timer4Coach”.", "etape3": "Zaakceptuj połączenie: ta strona przeniesie cię z powrotem do twojej AI.", "ouvrir": "Otwórz Timer4Coach", "retour": "Zaakceptuj w aplikacji i wróć tutaj: połączenie zakończy się samo.", "attente": "Czekam na twoją odpowiedź w aplikacji…", "fait": "Gotowe. Powrót do twojej AI…", "expire": "Prośba wygasła. Rozpocznij łączenie ponownie w swojej AI.", "manque": "Niepełny adres. Rozpocznij łączenie ponownie w swojej AI.", "note": "AI będzie mogła tylko wysyłać sesje do twojej aplikacji. Możesz ją odłączyć w każdej chwili w Ustawieniach."},
    "cs": {"titre": "Připoj svou AI", "intro": "Tvoje AI žádá o odesílání lekcí do Timer4Coach. Přijmeš nebo odmítneš v aplikaci v telefonu.", "etape1": "Otevři fotoaparát v telefonu a namiř ho na tento kód.", "etape2": "Klepni na „Otevřít v Timer4Coach“.", "etape3": "Přijmi připojení: tato stránka tě vrátí zpět k tvé AI.", "ouvrir": "Otevřít Timer4Coach", "retour": "Přijmi v aplikaci a pak se vrať sem: připojení se dokončí samo.", "attente": "Čeká se na tvou odpověď v aplikaci…", "fait": "Hotovo. Zpět k tvé AI…", "expire": "Žádost vypršela. Spusť připojení znovu ze své AI.", "manque": "Neúplná adresa. Spusť připojení znovu ze své AI.", "note": "AI bude moci pouze odesílat lekce do tvé aplikace. Odpojit ji můžeš kdykoli v Nastavení."},
    "el": {"titre": "Σύνδεσε την AI σου", "intro": "Η AI σου ζητά να στέλνει προπονήσεις στο Timer4Coach. Αποδέχεσαι ή απορρίπτεις στην εφαρμογή του κινητού σου.", "etape1": "Άνοιξε την κάμερα του κινητού σου και στόχευσε αυτόν τον κωδικό.", "etape2": "Πάτησε «Άνοιγμα στο Timer4Coach».", "etape3": "Αποδέξου τη σύνδεση: αυτή η σελίδα σε επιστρέφει στην AI σου.", "ouvrir": "Άνοιγμα Timer4Coach", "retour": "Αποδέξου στην εφαρμογή και μετά γύρνα εδώ: η σύνδεση ολοκληρώνεται μόνη της.", "attente": "Αναμονή για την απάντησή σου στην εφαρμογή…", "fait": "Έγινε. Επιστροφή στην AI σου…", "expire": "Το αίτημα έληξε. Ξεκίνα ξανά τη σύνδεση από την AI σου.", "manque": "Ελλιπής διεύθυνση. Ξεκίνα ξανά τη σύνδεση από την AI σου.", "note": "Η AI θα μπορεί μόνο να στέλνει προπονήσεις στην εφαρμογή σου. Μπορείς να την αποσυνδέσεις οποιαδήποτε στιγμή από τις Ρυθμίσεις."},
    "ru": {"titre": "Подключи свой ИИ", "intro": "Твой ИИ просит разрешения отправлять тренировки в Timer4Coach. Ты принимаешь или отклоняешь запрос в приложении на телефоне.", "etape1": "Открой камеру телефона и наведи её на этот код.", "etape2": "Нажми «Открыть в Timer4Coach».", "etape3": "Прими подключение: эта страница вернёт тебя к твоему ИИ.", "ouvrir": "Открыть Timer4Coach", "retour": "Прими запрос в приложении и вернись сюда: подключение завершится само.", "attente": "Ждём твоего ответа в приложении…", "fait": "Готово. Возвращаемся к твоему ИИ…", "expire": "Срок запроса истёк. Начни подключение заново из своего ИИ.", "manque": "Неполный адрес. Начни подключение заново из своего ИИ.", "note": "ИИ сможет только отправлять тренировки в твоё приложение. Отключить его можно в любой момент в Настройках."},
    "uk": {"titre": "Підключи свій ШІ", "intro": "Твій ШІ просить дозволу надсилати заняття в Timer4Coach. Ти приймаєш або відхиляєш запит у застосунку на телефоні.", "etape1": "Відкрий камеру телефона і наведи її на цей код.", "etape2": "Торкнися «Відкрити в Timer4Coach».", "etape3": "Прийми підключення: ця сторінка поверне тебе до твого ШІ.", "ouvrir": "Відкрити Timer4Coach", "retour": "Прийми запит у застосунку й повернися сюди: підключення завершиться саме.", "attente": "Чекаємо на твою відповідь у застосунку…", "fait": "Готово. Повертаємося до твого ШІ…", "expire": "Термін запиту минув. Почни підключення знову зі свого ШІ.", "manque": "Неповна адреса. Почни підключення знову зі свого ШІ.", "note": "ШІ зможе лише надсилати заняття у твій застосунок. Відключити його можна будь-коли в Параметрах."},
    "tr": {"titre": "Yapay zekânı bağla", "intro": "Yapay zekân Timer4Coach'a seans göndermek için izin istiyor. Telefonundaki uygulamada kabul edersin ya da reddedersin.", "etape1": "Telefonunun kamerasını aç ve bu koda doğrult.", "etape2": "“Timer4Coach'ta Aç”a dokun.", "etape3": "Bağlantıyı kabul et: bu sayfa seni yapay zekâna geri götürür.", "ouvrir": "Timer4Coach'u aç", "retour": "Uygulamada kabul et, sonra buraya dön: bağlantı kendiliğinden tamamlanır.", "attente": "Uygulamadaki yanıtın bekleniyor…", "fait": "Tamam. Yapay zekâna dönülüyor…", "expire": "İsteğin süresi doldu. Bağlantıyı yapay zekândan yeniden başlat.", "manque": "Eksik adres. Bağlantıyı yapay zekândan yeniden başlat.", "note": "Yapay zekâ yalnızca uygulamana seans gönderebilir. Bağlantısını istediğin zaman Ayarlar'dan kesebilirsin."},
    "ar": {"titre": "اربط ذكاءك الاصطناعي", "intro": "يطلب ذكاؤك الاصطناعي إرسال حصص إلى Timer4Coach. تقبل أو ترفض في التطبيق على هاتفك.", "etape1": "افتح كاميرا هاتفك ووجّهها نحو هذا الرمز.", "etape2": "اضغط على «فتح في Timer4Coach».", "etape3": "اقبل الربط: ستعيدك هذه الصفحة إلى ذكائك الاصطناعي.", "ouvrir": "فتح Timer4Coach", "retour": "اقبل في التطبيق ثم عُد إلى هنا: يكتمل الربط تلقائيًا.", "attente": "في انتظار ردّك في التطبيق…", "fait": "تمّ. العودة إلى ذكائك الاصطناعي…", "expire": "انتهت صلاحية الطلب. أعد بدء الربط من ذكائك الاصطناعي.", "manque": "العنوان غير مكتمل. أعد بدء الربط من ذكائك الاصطناعي.", "note": "لن يتمكن الذكاء الاصطناعي إلا من إرسال حصص إلى تطبيقك. يمكنك فصله في أي وقت من الإعدادات."},
    "he": {"titre": "חבר את ה-AI שלך", "intro": "ה-AI שלך מבקש לשלוח אימונים ל-Timer4Coach. אתה מאשר או דוחה באפליקציה בטלפון.", "etape1": "פתח את המצלמה בטלפון וכוון אותה אל הקוד הזה.", "etape2": "הקש על „פתח ב-Timer4Coach”.", "etape3": "אשר את החיבור: הדף הזה יחזיר אותך אל ה-AI שלך.", "ouvrir": "פתח את Timer4Coach", "retour": "אשר באפליקציה ואז חזור לכאן: החיבור יושלם מעצמו.", "attente": "ממתין לתשובה שלך באפליקציה…", "fait": "בוצע. חוזרים אל ה-AI שלך…", "expire": "תוקף הבקשה פג. התחל את החיבור מחדש מה-AI שלך.", "manque": "כתובת חלקית. התחל את החיבור מחדש מה-AI שלך.", "note": "ה-AI יוכל רק לשלוח אימונים לאפליקציה שלך. אפשר לנתק אותו בכל עת בהגדרות."},
    "hi": {"titre": "अपना AI जोड़ो", "intro": "तुम्हारा AI Timer4Coach में सत्र भेजने की अनुमति माँग रहा है। अपने फ़ोन के ऐप में स्वीकार या अस्वीकार करो।", "etape1": "अपने फ़ोन का कैमरा खोलो और इस कोड की ओर करो।", "etape2": "“Timer4Coach में खोलें” पर टैप करो।", "etape3": "कनेक्शन स्वीकार करो: यह पेज तुम्हें वापस तुम्हारे AI पर ले जाएगा।", "ouvrir": "Timer4Coach खोलो", "retour": "ऐप में स्वीकार करो, फिर यहाँ लौटो: कनेक्शन अपने आप पूरा हो जाएगा।", "attente": "ऐप में तुम्हारे जवाब का इंतज़ार है…", "fait": "हो गया। तुम्हारे AI पर वापस…", "expire": "अनुरोध की समय-सीमा खत्म हो गई। अपने AI से फिर से कनेक्ट करो।", "manque": "पता अधूरा है। अपने AI से फिर से कनेक्ट करो।", "note": "AI सिर्फ़ तुम्हारे ऐप में सत्र भेज सकेगा। तुम उसे कभी भी सेटिंग्स में डिस्कनेक्ट कर सकते हो।"},
    "ja": {"titre": "AI を接続", "intro": "AI が Timer4Coach にセッションを送る許可を求めています。スマートフォンのアプリで承認または拒否してください。", "etape1": "スマートフォンのカメラを開き、このコードに向けてください。", "etape2": "「Timer4Coach で開く」をタップします。", "etape3": "接続を承認します。このページから AI に戻ります。", "ouvrir": "Timer4Coach を開く", "retour": "アプリで承認してからここに戻ってください。接続は自動で完了します。", "attente": "アプリでの応答を待っています…", "fait": "完了しました。AI に戻ります…", "expire": "リクエストの有効期限が切れました。AI から接続をやり直してください。", "manque": "アドレスが不完全です。AI から接続をやり直してください。", "note": "AI ができるのはアプリへのセッション送信だけです。設定からいつでも接続を解除できます。"},
    "ko": {"titre": "AI 연결하기", "intro": "AI가 Timer4Coach로 세션을 보내도록 허락을 요청하고 있어요. 휴대폰 앱에서 수락하거나 거절하세요.", "etape1": "휴대폰 카메라를 열고 이 코드를 비추세요.", "etape2": "'Timer4Coach에서 열기'를 탭하세요.", "etape3": "연결을 수락하세요. 이 페이지가 AI로 다시 데려다줍니다.", "ouvrir": "Timer4Coach 열기", "retour": "앱에서 수락한 뒤 여기로 돌아오세요. 연결은 자동으로 완료됩니다.", "attente": "앱에서 응답을 기다리는 중…", "fait": "완료되었습니다. AI로 돌아가는 중…", "expire": "요청이 만료되었습니다. AI에서 다시 연결을 시작하세요.", "manque": "주소가 불완전합니다. AI에서 다시 연결을 시작하세요.", "note": "AI는 앱으로 세션을 보내는 것만 할 수 있어요. 설정에서 언제든지 연결을 해제할 수 있습니다."},
    "zh-Hans": {"titre": "连接你的 AI", "intro": "你的 AI 请求向 Timer4Coach 发送课程。请在手机上的应用中接受或拒绝。", "etape1": "打开手机相机，对准此二维码。", "etape2": "轻点“在 Timer4Coach 中打开”。", "etape3": "接受连接：此页面会带你回到 AI。", "ouvrir": "打开 Timer4Coach", "retour": "在应用中接受后回到这里：连接会自动完成。", "attente": "正在等待你在应用中的回复…", "fait": "已完成。正在返回你的 AI…", "expire": "请求已过期。请从你的 AI 重新发起连接。", "manque": "地址不完整。请从你的 AI 重新发起连接。", "note": "AI 只能向你的应用发送课程。你可以随时在“设置”中断开连接。"},
    "zh-Hant": {"titre": "連接你的 AI", "intro": "你的 AI 請求傳送課程到 Timer4Coach。請在手機上的 App 中接受或拒絕。", "etape1": "打開手機相機，對準此條碼。", "etape2": "點一下「在 Timer4Coach 中打開」。", "etape3": "接受連線：此頁面會帶你回到 AI。", "ouvrir": "打開 Timer4Coach", "retour": "在 App 中接受後回到這裡：連線會自動完成。", "attente": "正在等待你在 App 中的回覆…", "fait": "已完成。正在返回你的 AI…", "expire": "請求已過期。請從你的 AI 重新發起連線。", "manque": "網址不完整。請從你的 AI 重新發起連線。", "note": "AI 只能傳送課程到你的 App。你可以隨時在「設定」中中斷連線。"},
    "ckb": {"titre": "ژیریی دەستکردەکەت ببەستەوە", "intro": "ژیریی دەستکردەکەت داوای ناردنی وانە بۆ Timer4Coach دەکات. لە ئەپەکەی مۆبایلەکەت ڕازی دەبیت یان ڕەتی دەکەیتەوە.", "etape1": "کامێرای مۆبایلەکەت بکەرەوە و ڕووی بکە ئەم کۆدە.", "etape2": "لەسەر «کردنەوە لە Timer4Coach» دابگرە.", "etape3": "پەیوەندییەکە قبووڵ بکە: ئەم پەڕەیە دەتگەڕێنێتەوە بۆ ژیریی دەستکردەکەت.", "ouvrir": "Timer4Coach بکەرەوە", "retour": "لە ئەپەکەدا قبووڵی بکە، پاشان بگەڕێوە ئێرە: پەیوەندییەکە خۆی تەواو دەبێت.", "attente": "چاوەڕێی وەڵامەکەت لە ئەپەکەدا…", "fait": "تەواو بوو. گەڕانەوە بۆ ژیریی دەستکردەکەت…", "expire": "داواکارییەکە بەسەرچوو. پەیوەندییەکە لە ژیریی دەستکردەکەتەوە دووبارە دەست پێ بکەرەوە.", "manque": "ناونیشانەکە ناتەواوە. پەیوەندییەکە لە ژیریی دەستکردەکەتەوە دووبارە دەست پێ بکەرەوە.", "note": "ژیریی دەستکرد تەنها دەتوانێت وانە بنێرێت بۆ ئەپەکەت. هەر کاتێک بتەوێت دەتوانیت لە ڕێکخستنەکاندا پەیوەندییەکەی بپچڕێنیت."},
    "ku": {"titre": "Zekaya xwe ya çêkirî girê bide", "intro": "Zekaya te ya çêkirî destûrê dixwaze ku dersan bişîne Timer4Coach. Tu di sepana telefona xwe de qebûl dikî an red dikî.", "etape1": "Kameraya telefona xwe veke û ber bi vê kodê ve bike.", "etape2": "Li ser «Di Timer4Coach de veke» bitikîne.", "etape3": "Girêdanê qebûl bike: ev rûpel te vedigerîne zekaya te ya çêkirî.", "ouvrir": "Timer4Coach veke", "retour": "Di sepanê de qebûl bike, paşê vegere vir: girêdan bi serê xwe temam dibe.", "attente": "Li benda bersiva te ya di sepanê de…", "fait": "Temam bû. Vegera zekaya te ya çêkirî…", "expire": "Dema daxwazê qediya. Girêdanê ji zekaya xwe ya çêkirî ji nû ve dest pê bike.", "manque": "Navnîşan ne temam e. Girêdanê ji zekaya xwe ya çêkirî ji nû ve dest pê bike.", "note": "Zekaya çêkirî tenê dikare dersan bişîne sepana te. Tu dikarî her dem di Mîhengan de girêdana wê qut bikî."}
  };
  // Langue du navigateur, ramenée aux 27 langues de l'app (même règle que l'écran TV, tv/tv.js).
  function choisirLangue(l) {
    if (!l) return null;
    l = String(l).replace("_", "-");
    if (TEXTES[l]) return l;
    var b = l.split("-")[0].toLowerCase();
    if (b === "zh") return /Hant|TW|HK|MO/i.test(l) ? "zh-Hant" : "zh-Hans";
    if (b === "pt") return /PT/.test(l) ? "pt-PT" : "pt-BR";
    if (b === "no" || b === "nn") return "nb";
    return TEXTES[b] ? b : null;
  }
  var langues = navigator.languages || [navigator.language || ""];
  var langue = null;
  for (var k = 0; k < langues.length && !langue; k++) langue = choisirLangue(langues[k]);
  langue = langue || "en";
  var t = TEXTES[langue];
  document.documentElement.lang = langue;
  if (/^(ar|he|ckb)$/.test(langue)) document.documentElement.dir = "rtl";

  function $(id) { return document.getElementById(id); }
  function texte(id, s) { $(id).textContent = s; }
  function montrer(id, oui) { $(id).className = $(id).className.replace(/\s*\bcache\b/, "") + (oui ? "" : " cache"); }

  texte("titre", t.titre);
  texte("intro", t.intro);
  texte("note", t.note);

  var id = new URLSearchParams(location.search).get("authorization_id") || "";
  if (!/^[A-Za-z0-9_-]{16,128}$/.test(id)) {
    texte("message", t.manque); montrer("message", true);
    return;
  }

  var lien = "timer4coach://autoriser?id=" + encodeURIComponent(id);
  // Téléphone (iPhone ou Android) : bouton qui ouvre l'app ; ordinateur : QR code à viser avec le téléphone.
  var surTelephone = /iPhone|iPod|Android/.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1 && /iPad/.test(navigator.userAgent));
  if (surTelephone) {
    $("ouvrir").href = lien;
    texte("ouvrir", t.ouvrir);
    texte("retour", t.retour);
    montrer("mobile", true);
  } else {
    $("qr").innerHTML = QR.svg(lien, 240);
    texte("etape1", t.etape1); texte("etape2", t.etape2); texte("etape3", t.etape3);
    montrer("ordinateur", true);
  }
  texte("texteAttente", t.attente);
  montrer("attente", true);

  var debut = Date.now(), fini = false, enCours = false, minuteur = null;
  function finir(message) {
    fini = true;
    montrer("attente", false); montrer("ordinateur", false); montrer("mobile", false);
    texte("message", message); montrer("message", true);
  }
  function plusTard(ms) { clearTimeout(minuteur); minuteur = setTimeout(relire, ms); }
  // Sur téléphone, la page est gelée pendant que le coach accepte dans l'app : une lecture en cours peut alors
  // ne jamais aboutir (ni réponse, ni erreur) et la boucle s'arrêtait, la page restant « en attente ».
  // D'où un délai maximal par lecture, et une relecture immédiate quand le coach revient sur la page.
  function relire() {
    if (fini || enCours) return;
    if (Date.now() - debut > DUREE_MAX) { finir(t.expire); return; }
    // Page masquée (onglet en arrière-plan, coach dans l'app) : aucune lecture ; auRetour relance la boucle
    // dès que la page redevient visible, et la limite de 15 minutes s'applique alors.
    if (document.hidden) { clearTimeout(minuteur); return; }
    enCours = true;
    var abandon = typeof AbortController === "function" ? new AbortController() : null;
    var garde = setTimeout(function () { if (abandon) abandon.abort(); }, 8000);
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: CLE },
      body: JSON.stringify({ p_id: id }),
      cache: "no-store",
      signal: abandon ? abandon.signal : undefined
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (url) {
        enCours = false; clearTimeout(garde);
        if (typeof url === "string" && /^https?:\/\//.test(url)) {
          finir(t.fait);
          location.replace(url);
        } else {
          plusTard(2000);
        }
      })
      .catch(function () { enCours = false; clearTimeout(garde); plusTard(4000); });
  }
  function auRetour() {
    if (document.visibilityState === "hidden" || fini) return;
    if (enCours) return; // la garde de 8 s relance la boucle si cette lecture reste bloquée
    clearTimeout(minuteur); relire();
  }
  document.addEventListener("visibilitychange", auRetour);
  window.addEventListener("pageshow", auRetour);
  window.addEventListener("focus", auRetour);
  relire();
})();
