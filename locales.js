'use strict';

// Each row follows the named fields below. A missing field is a build/test failure.
const fields = [
  'name language auto help close sound erase test',
  'timer up minutes seconds clear start pause resume stop paused done limit',
  'warning muted blocked heard',
  'how details',
  'installApple installAndroid',
  'download author'
];
const messages = {};
function locale(code, ...rows) {
  const dictionary = {};
  fields.forEach((field, i) => {
    const names = field.split(' ');
    const values = rows[i].split('|');
    if (names.length !== values.length || values.includes('')) throw Error(code + ': ' + field);
    names.forEach((key, j) => dictionary[key] = values[j]);
  });
  messages[code] = dictionary;
}

locale('en',
  'English|Language|Automatic|Help|Close|Alarm sound|Backspace|Test alarm',
  'Timer|Stopwatch|Min|Sec|Clear|Start|Pause|Resume|Stop|Paused|Time’s up|Limit 99:59',
  'Locking the screen or switching apps may delay or silence the alarm.|Alarm muted. Tap to turn it on.|Audio unavailable. Tap to retry.|No sound? Check silent mode, volume and headphones.',
  'Enter 130 for 1 min 30 sec. Start at zero to count up. Maximum 99:59. Stop recalls the last countdown.|Keep this page open. Time is recalculated from the device clock. Clock changes can affect accuracy. The browser cannot guarantee an audible alarm. For critical reminders, use the system timer.',
  'In Safari, tap Share → Add to Home Screen → Add.|In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.',
  'Download offline HTML|TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.');

locale('zh-TW',
  '繁體中文|語言|自動偵測|使用說明|關閉|提示音|刪除一位|試聽鈴聲',
  '倒數計時|正計時|分|秒|清除|開始|暫停|繼續|停止|已暫停|時間到|上限 99:59',
  '鎖定螢幕或切換 App，可能延遲響鈴或沒有聲音。|提示音已關閉，點此開啟。|無法播放聲音，點此重試。|沒聽到聲音？請檢查靜音模式、音量和耳機。',
  '輸入 130 即為 1 分 30 秒。歸零後按「開始」可正計時，最長 99 分 59 秒。響鈴後按「停止」會帶回原設定。|請保持網頁在前景。計時依裝置時鐘校正，變更系統時間會影響準確度。瀏覽器無法保證一定能聽見鈴聲，重要提醒請使用系統計時器。',
  '在 Safari 點「分享」→「加入主畫面」→「加入」。|在 Chrome 點「⋮」，選擇「安裝」或「加到主畫面」，再依畫面提示操作。',
  '下載離線版 HTML|TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。');

locale('zh-CN',
  '简体中文|语言|自动检测|使用说明|关闭|提示音|删除一位|试听铃声',
  '倒计时|正计时|分|秒|清除|开始|暂停|继续|停止|已暂停|时间到|上限 99:59',
  '锁屏或切换应用可能导致响铃延迟或没有声音。|提示音已关闭，点击开启。|无法播放声音，点击重试。|没听到声音？请检查静音模式、音量和耳机。',
  '输入 130 即为 1 分 30 秒。从零开始可正计时，最长 99 分 59 秒。响铃后按“停止”可恢复原设置。|请保持网页在前台。计时依据设备时钟校正，调整系统时间会影响准确度。浏览器无法保证能听到铃声，重要提醒请用系统计时器。',
  '在 Safari 中点“分享”→“添加到主屏幕”→“添加”。|在 Chrome 中点按“⋮”，选择“安装”或“添加到主屏幕”，再按提示操作。',
  '下载离线版 HTML|TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。');

locale('ja',
  '日本語|言語|自動|使い方|閉じる|アラーム音|一桁削除|音を試す',
  'タイマー|ストップウォッチ|分|秒|クリア|開始|一時停止|再開|停止|一時停止中|時間です|上限 99:59',
  '画面ロックやアプリの切り替えで、アラームが遅れたり鳴らなかったりします。|消音中。タップして音を有効にします。|音を再生できません。タップして再試行。|音が聞こえない場合は消音モード、音量、イヤホンを確認してください。',
  '130 で1分30秒。ゼロから開始するとカウントアップします。上限は99分59秒。終了後に停止を押すと元の設定に戻ります。|この画面を開いたままにしてください。端末の時計で補正するため、時刻の変更で誤差が生じます。ブラウザでは音が出る保証がないため、大切な用事には端末のタイマーをご利用ください。',
  'Safari で「共有」→「ホーム画面に追加」→「追加」。|Chrome で「⋮」をタップし、「インストール」または「ホーム画面に追加」を選んで画面の指示に従います。',
  'オフライン版 HTML を保存|TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。');

locale('ko',
  '한국어|언어|자동|도움말|닫기|알림음|한 자리 지우기|알림음 테스트',
  '타이머|스톱워치|분|초|초기화|시작|일시 정지|계속|정지|일시 정지됨|시간 종료|최대 99:59',
  '화면을 잠그거나 앱을 전환하면 알림이 늦거나 울리지 않을 수 있습니다.|음소거 상태입니다. 탭하여 소리를 켜세요.|소리를 재생할 수 없습니다. 탭하여 다시 시도하세요.|소리가 들리지 않으면 무음 모드, 음량과 이어폰을 확인하세요.',
  '130을 입력하면 1분 30초입니다. 0에서 시작하면 시간이 늘어납니다. 최대 99분 59초입니다. 종료 후 정지를 누르면 설정이 복원됩니다.|이 화면을 열어 두세요. 기기 시계를 기준으로 계산하므로 시간을 바꾸면 오차가 생깁니다. 브라우저는 알림음을 보장할 수 없으므로 중요한 알림에는 기본 타이머를 사용하세요.',
  'Safari에서 공유 → 홈 화면에 추가 → 추가를 탭하세요.|Chrome에서 ⋮ 메뉴를 열고 설치 또는 홈 화면에 추가를 선택한 다음 화면 안내를 따르세요.',
  '오프라인 HTML 다운로드|TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.');

locale('es',
  'Español|Idioma|Automático|Ayuda|Cerrar|Sonido de alarma|Borrar una cifra|Probar alarma',
  'Temporizador|Cronómetro|Min|Seg|Borrar|Iniciar|Pausa|Reanudar|Parar|En pausa|¡Tiempo!|Máx. 99:59',
  'Al bloquear la pantalla o cambiar de app, la alarma puede retrasarse o no sonar.|Alarma silenciada. Toca para activarla.|Sin audio. Toca para reintentar.|¿No se oye? Revisa el modo silencio, el volumen y los auriculares.',
  'Teclea 130 para 1 min 30 s. Desde cero, el tiempo cuenta hacia arriba. Máximo 99:59. Al parar la alarma se recupera el tiempo inicial.|Mantén abierta esta página. El cálculo usa el reloj del dispositivo. Cambiar la hora afecta a la precisión. El navegador no garantiza el sonido. Para avisos importantes usa el temporizador del sistema.',
  'En Safari, toca Compartir → Añadir a pantalla de inicio → Añadir.|En Chrome, abre el menú ⋮, elige Instalar o Añadir a la pantalla de inicio y sigue las instrucciones.',
  'Descargar HTML sin conexión|TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.');

locale('pt',
  'Português|Idioma|Automático|Ajuda|Fechar|Som do alarme|Apagar um dígito|Testar alarme',
  'Temporizador|Cronômetro|Min|Seg|Limpar|Iniciar|Pausar|Retomar|Parar|Em pausa|Tempo esgotado|Máx. 99:59',
  'Bloquear a tela ou trocar de app pode atrasar ou silenciar o alarme.|Alarme sem som. Toque para ativar.|Áudio indisponível. Toque para tentar de novo.|Sem som? Verifique o modo silencioso, o volume e os fones.',
  'Digite 130 para 1 min 30 s. Comece do zero para contar para cima. Máximo de 99:59. Parar o alarme recupera o tempo inicial.|Mantenha esta página aberta. O cálculo usa o relógio do aparelho. Mudar a hora afeta a precisão. O navegador não garante o som. Para avisos importantes, use o temporizador do sistema.',
  'No Safari, toque em Compartilhar → Adicionar à Tela de Início → Adicionar.|No Chrome, abra o menu ⋮, escolha Instalar ou Adicionar à tela inicial e siga as instruções.',
  'Baixar HTML para uso offline|TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.');

locale('fr',
  'Français|Langue|Automatique|Aide|Fermer|Sonnerie|Effacer un chiffre|Tester la sonnerie',
  'Minuteur|Chronomètre|Min|Sec|Effacer|Démarrer|Pause|Reprendre|Arrêter|En pause|Temps écoulé|Max. 99:59',
  'Verrouiller l’écran ou changer d’appli peut retarder ou couper la sonnerie.|Son désactivé. Touchez pour l’activer.|Son indisponible. Touchez pour réessayer.|Aucun son ? Vérifiez le mode silencieux, le volume et les écouteurs.',
  'Tapez 130 pour 1 min 30 s. À zéro, le chronomètre démarre. Maximum 99:59. Arrêter la sonnerie rappelle la durée initiale.|Gardez cette page ouverte. Le calcul utilise l’horloge de l’appareil. Modifier l’heure fausse la mesure. Le navigateur ne garantit pas la sonnerie. Pour un rappel important, utilisez le minuteur du système.',
  'Dans Safari, touchez Partager → Sur l’écran d’accueil → Ajouter.|Dans Chrome, ouvrez le menu ⋮, choisissez Installer ou Ajouter à l’écran d’accueil, puis suivez les instructions.',
  'Télécharger le fichier HTML hors ligne|TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.');

locale('de',
  'Deutsch|Sprache|Automatisch|Hilfe|Schließen|Alarmton|Ziffer löschen|Alarm testen',
  'Timer|Stoppuhr|Min|Sek|Löschen|Start|Pause|Weiter|Stopp|Pausiert|Zeit abgelaufen|Max. 99:59',
  'Bei Bildschirmsperre oder App-Wechsel kann der Alarm verspätet sein oder ausbleiben.|Ton aus. Zum Einschalten tippen.|Kein Ton verfügbar. Zum Wiederholen tippen.|Nichts gehört? Lautlosmodus, Lautstärke und Kopfhörer prüfen.',
  '130 steht für 1 Min. 30 Sek. Bei null startet die Stoppuhr. Maximum 99:59. Nach dem Alarm ruft Stopp die letzte Dauer auf.|Diese Seite geöffnet lassen. Die Zeit wird mit der Geräteuhr berechnet. Änderungen der Uhrzeit verfälschen die Messung. Der Browser garantiert keinen Ton. Für wichtige Termine den Systemtimer verwenden.',
  'In Safari auf Teilen → Zum Home-Bildschirm → Hinzufügen tippen.|Öffne in Chrome das Menü ⋮, wähle „Installieren“ oder „Zum Startbildschirm hinzufügen“ und folge den Anweisungen.',
  'HTML für die Offline-Nutzung laden|TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.');

locale('it',
  'Italiano|Lingua|Automatica|Guida|Chiudi|Suono allarme|Cancella cifra|Prova allarme',
  'Timer|Cronometro|Min|Sec|Azzera|Avvia|Pausa|Riprendi|Ferma|In pausa|Tempo scaduto|Max 99:59',
  'Se blocchi lo schermo o cambi app, la suoneria può tardare o non partire.|Audio disattivato. Tocca per attivarlo.|Audio non disponibile. Tocca per riprovare.|Non senti nulla? Controlla la modalità silenziosa, il volume e le cuffie.',
  'Digita 130 per 1 min 30 s. Parti da zero per usare il cronometro. Massimo 99:59. Fermando la suoneria recuperi il tempo iniziale.|Tieni aperta questa pagina. Il calcolo usa l’orologio del dispositivo. Cambiare l’ora altera la precisione. Il browser non garantisce il suono. Per avvisi importanti usa il timer di sistema.',
  'In Safari tocca Condividi → Aggiungi alla schermata Home → Aggiungi.|In Chrome, apri il menu ⋮, scegli Installa o Aggiungi a schermata Home e segui le istruzioni.',
  'Scarica HTML per l’uso offline|TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.');

locale('ru',
  'Русский|Язык|Автоматически|Справка|Закрыть|Звук сигнала|Удалить цифру|Проверить звук',
  'Таймер|Секундомер|Мин|Сек|Сброс|Старт|Пауза|Продолжить|Стоп|На паузе|Время вышло|Макс. 99:59',
  'При блокировке экрана или смене приложения сигнал может опоздать или не прозвучать.|Звук выключен. Нажмите для включения.|Звук недоступен. Нажмите для повтора.|Нет звука? Проверьте беззвучный режим, громкость и наушники.',
  'Введите 130 для 1 мин 30 с. Старт с нуля запускает секундомер. Максимум 99:59. После сигнала «Стоп» вернёт исходное время.|Не закрывайте страницу. Отсчёт зависит от часов устройства. Изменение времени влияет на точность. Браузер не гарантирует звук. Для важных напоминаний используйте системный таймер.',
  'В Safari нажмите «Поделиться» → «На экран Домой» → «Добавить».|В Chrome откройте меню ⋮, выберите «Установить» или «Добавить на главный экран» и следуйте инструкциям.',
  'Скачать HTML для работы офлайн|TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.');

locale('tr',
  'Türkçe|Dil|Otomatik|Yardım|Kapat|Alarm sesi|Rakam sil|Alarmı dene',
  'Zamanlayıcı|Kronometre|Dk|Sn|Sıfırla|Başlat|Duraklat|Devam|Durdur|Duraklatıldı|Süre doldu|En fazla 99:59',
  'Ekranı kilitler veya uygulama değiştirirseniz alarm gecikebilir ya da çalmayabilir.|Ses kapalı. Açmak için dokunun.|Ses kullanılamıyor. Tekrar denemek için dokunun.|Ses yok mu? Sessiz modu, ses düzeyini ve kulaklığı kontrol edin.',
  '1 dk 30 sn için 130 girin. Sıfırdan başlatınca kronometre çalışır. Üst sınır 99:59. Alarmı durdurunca ilk süre geri gelir.|Sayfayı açık tutun. Süre cihaz saatine göre hesaplanır. Saati değiştirmek doğruluğu etkiler. Tarayıcı sesi garanti edemez. Önemli uyarılar için sistem zamanlayıcısını kullanın.',
  'Safari’de Paylaş → Ana Ekrana Ekle → Ekle seçeneklerine dokunun.|Chrome’da ⋮ menüsünü açın, Yükle veya Ana ekrana ekle seçeneğine dokunun ve talimatları izleyin.',
  'Çevrimdışı HTML dosyasını indir|TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.');

locale('ar',
  'العربية|اللغة|تلقائي|المساعدة|إغلاق|صوت المنبه|حذف رقم|اختبار المنبه',
  'المؤقت|ساعة الإيقاف|دقائق|ثوانٍ|مسح|بدء|إيقاف مؤقت|متابعة|إيقاف|متوقف مؤقتًا|انتهى الوقت|الحد 99:59',
  'قد يتأخر التنبيه أو لا يرن عند قفل الشاشة أو تبديل التطبيق.|الصوت مكتوم. اضغط لتشغيله.|الصوت غير متاح. اضغط لإعادة المحاولة.|لم تسمع شيئًا؟ تحقق من الوضع الصامت ومستوى الصوت وسماعات الرأس.',
  'أدخل 130 لدقيقة و30 ثانية. ابدأ من الصفر للعد التصاعدي. الحد الأقصى 99:59. إيقاف التنبيه يعيد المدة السابقة.|أبقِ الصفحة مفتوحة. يعتمد الحساب على ساعة الجهاز وتغييرها يؤثر على الدقة. لا يضمن المتصفح سماع التنبيه. استخدم مؤقت الجهاز للتذكيرات المهمة.',
  'في Safari اختر مشاركة ← إضافة إلى الشاشة الرئيسية ← إضافة.|في Chrome، افتح قائمة ⋮ واختر «تثبيت» أو «إضافة إلى الشاشة الرئيسية»، ثم اتبع التعليمات.',
  'تنزيل ملف HTML للعمل دون اتصال|يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.');

locale('hi',
  'हिन्दी|भाषा|स्वचालित|सहायता|बंद करें|अलार्म की आवाज़|एक अंक हटाएँ|अलार्म जाँचें',
  'टाइमर|स्टॉपवॉच|मिनट|सेकंड|रीसेट|शुरू करें|रोकें|जारी रखें|बंद करें|रुका हुआ|समय पूरा|सीमा 99:59',
  'स्क्रीन लॉक करने या ऐप बदलने से अलार्म देर से बज सकता है या नहीं भी बज सकता।|आवाज़ बंद है। चालू करने के लिए टैप करें।|आवाज़ उपलब्ध नहीं है। फिर से कोशिश करने के लिए टैप करें।|आवाज़ नहीं आई? साइलेंट मोड, वॉल्यूम और हेडफ़ोन जाँचें।',
  '1 मिनट 30 सेकंड के लिए 130 दर्ज करें। शून्य से शुरू करने पर स्टॉपवॉच चलेगी। अधिकतम 99:59। अलार्म बंद करने पर पिछला समय लौट आता है।|पेज खुला रखें। गणना डिवाइस की घड़ी से होती है। समय बदलने पर गिनती गलत हो सकती है। ब्राउज़र में अलार्म बजने की गारंटी नहीं है। ज़रूरी अलार्म के लिए फ़ोन का टाइमर इस्तेमाल करें।',
  'Safari में शेयर करें → होम स्क्रीन पर जोड़ें → जोड़ें पर टैप करें।|Chrome में ⋮ मेन्यू खोलें, इंस्टॉल करें या होम स्क्रीन पर जोड़ें चुनें और निर्देशों का पालन करें।',
  'ऑफ़लाइन इस्तेमाल के लिए HTML डाउनलोड करें|TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।');

locale('bn',
  'বাংলা|ভাষা|স্বয়ংক্রিয়|সহায়তা|বন্ধ করুন|অ্যালার্মের শব্দ|একটি অঙ্ক মুছুন|অ্যালার্ম পরীক্ষা করুন',
  'টাইমার|স্টপওয়াচ|মিনিট|সেকেন্ড|মুছুন|শুরু|বিরতি|চালিয়ে যান|বন্ধ|বিরতি চলছে|সময় শেষ|সীমা 99:59',
  'স্ক্রিন লক করলে বা অ্যাপ বদলালে অ্যালার্ম দেরিতে বাজতে পারে বা নাও বাজতে পারে।|শব্দ বন্ধ। চালু করতে ট্যাপ করুন।|শব্দ নেই। আবার চেষ্টা করতে ট্যাপ করুন।|শুনতে পাননি? সাইলেন্ট মোড, ভলিউম ও হেডফোন পরীক্ষা করুন।',
  '১ মিনিট ৩০ সেকেন্ডের জন্য 130 লিখুন। শূন্য থেকে শুরু করলে স্টপওয়াচ চলবে। সর্বোচ্চ 99:59। অ্যালার্ম থামালে আগের সময় ফিরে আসবে।|পেজটি খোলা রাখুন। হিসাব ডিভাইসের ঘড়ির ওপর নির্ভর করে। ঘড়ি বদলালে সময় ভুল হতে পারে। ব্রাউজারে অ্যালার্ম বাজবেই এমন নিশ্চয়তা নেই। জরুরি কাজে ফোনের টাইমার ব্যবহার করুন।',
  'Safari-তে শেয়ার → হোম স্ক্রিনে যোগ করুন → যোগ করুন চাপুন।|Chrome-এ ⋮ মেনু খুলুন, ইনস্টল করুন বা হোম স্ক্রিনে যোগ করুন বেছে নিন এবং নির্দেশনা অনুসরণ করুন।',
  'অফলাইনে ব্যবহারের জন্য HTML ডাউনলোড করুন|TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।');

locale('id',
  'Bahasa Indonesia|Bahasa|Otomatis|Bantuan|Tutup|Suara alarm|Hapus angka|Uji alarm',
  'Timer|Stopwatch|Menit|Detik|Hapus|Mulai|Jeda|Lanjutkan|Stop|Dijeda|Waktu habis|Maks. 99:59',
  'Saat layar terkunci atau Anda beralih aplikasi, alarm bisa terlambat atau tidak berbunyi.|Alarm dibisukan. Ketuk untuk mengaktifkan.|Audio tidak tersedia. Ketuk untuk mencoba lagi.|Tidak terdengar? Periksa mode senyap, volume, dan headphone.',
  'Masukkan 130 untuk 1 menit 30 detik. Mulai dari nol untuk menghitung maju. Maksimum 99:59. Hentikan alarm untuk memulihkan durasi awal.|Biarkan halaman ini terbuka. Waktu dihitung menurut jam perangkat. Mengubah jam memengaruhi akurasi. Browser tidak menjamin alarm berbunyi. Gunakan timer sistem untuk pengingat penting.',
  'Di Safari, ketuk Bagikan → Tambah ke Layar Utama → Tambah.|Di Chrome, buka menu ⋮, pilih Instal atau Tambahkan ke layar utama, lalu ikuti petunjuknya.',
  'Unduh HTML untuk penggunaan offline|TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.');

locale('vi',
  'Tiếng Việt|Ngôn ngữ|Tự động|Hướng dẫn|Đóng|Âm báo|Xóa một số|Thử âm báo',
  'Hẹn giờ|Bấm giờ|Phút|Giây|Xóa|Bắt đầu|Tạm dừng|Tiếp tục|Dừng|Đã tạm dừng|Hết giờ|Tối đa 99:59',
  'Khóa màn hình hoặc đổi ứng dụng có thể khiến chuông reo trễ hoặc không reo.|Đã tắt âm báo. Chạm để bật.|Không phát được âm thanh. Chạm để thử lại.|Không nghe thấy? Kiểm tra chế độ im lặng, âm lượng và tai nghe.',
  'Nhập 130 cho 1 phút 30 giây. Bắt đầu từ 0 để đếm lên. Tối đa 99:59. Dừng chuông để lấy lại thời gian đã đặt.|Hãy giữ trang này mở. Thời gian được tính theo đồng hồ thiết bị. Đổi giờ có thể làm sai kết quả. Trình duyệt không đảm bảo chuông sẽ reo. Hãy dùng bộ hẹn giờ của máy cho việc quan trọng.',
  'Trong Safari, chạm Chia sẻ → Thêm vào MH chính → Thêm.|Trong Chrome, mở trình đơn ⋮, chọn Cài đặt hoặc Thêm vào màn hình chính rồi làm theo hướng dẫn.',
  'Tải tệp HTML dùng ngoại tuyến|TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.');

locale('th',
  'ไทย|ภาษา|อัตโนมัติ|วิธีใช้|ปิด|เสียงเตือน|ลบตัวเลข|ทดสอบเสียง',
  'นับถอยหลัง|จับเวลา|นาที|วินาที|ล้าง|เริ่ม|หยุดพัก|ทำต่อ|หยุด|หยุดชั่วคราว|หมดเวลา|สูงสุด 99:59',
  'เมื่อล็อกหน้าจอหรือสลับแอป เสียงเตือนอาจดังช้าหรือไม่ดังเลย|ปิดเสียงอยู่ แตะเพื่อเปิดเสียง|เล่นเสียงไม่ได้ แตะเพื่อลองอีกครั้ง|ไม่ได้ยินเสียงใช่ไหม ตรวจสอบโหมดปิดเสียง ระดับเสียง และหูฟัง',
  'กด 130 เพื่อตั้งเวลา 1 นาที 30 วินาที เริ่มจากศูนย์เพื่อนับขึ้น สูงสุด 99:59 เมื่อหยุดเสียงเตือน เวลาที่ตั้งไว้จะกลับมา|เปิดหน้านี้ค้างไว้ เวลาคำนวณจากนาฬิกาของอุปกรณ์ การปรับนาฬิกาอาจทำให้เวลาคลาดเคลื่อน เบราว์เซอร์ไม่รับประกันว่าเสียงจะดัง หากเป็นเรื่องสำคัญให้ใช้ตัวจับเวลาของระบบ',
  'ใน Safari แตะแชร์ → เพิ่มไปยังหน้าจอโฮม → เพิ่ม|ใน Chrome ให้เปิดเมนู ⋮ เลือกติดตั้งหรือเพิ่มลงในหน้าจอหลัก แล้วทำตามคำแนะนำ',
  'ดาวน์โหลด HTML สำหรับใช้ออฟไลน์|TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย');

function matchLanguage(tag) {
  if (!tag) return;
  const [base, ...parts] = tag.toLowerCase().replaceAll('_', '-').split('-');
  if (base === 'zh') {
    if (parts.includes('hant')) return 'zh-TW';
    if (parts.includes('hans')) return 'zh-CN';
    return parts.some(part => ['tw', 'hk', 'mo'].includes(part)) ? 'zh-TW' : 'zh-CN';
  }
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
