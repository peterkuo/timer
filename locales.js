'use strict';

// Each row follows the named fields below. A missing field is a build/test failure.
const fields = [
  'name language auto help close sound test',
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
  'English|Language|Automatic|Help|Close|Alarm sound|Test alarm',
  'Timer|Stopwatch|Min|Sec|Clear|Start|Pause|Resume|Stop|Paused|Time’s up|Limit 99:59',
  'Locking the screen or switching apps may delay or silence the alarm.|Alarm muted. Tap to turn it on.|Audio unavailable. Tap to retry.|No sound? Check silent mode, volume and headphones.',
  'Enter 130 for 1 min 30 sec. Start at zero to count up. Maximum 99:59. Stop recalls the last countdown.|Keep this page open. Time is recalculated from the device clock. Clock changes can affect accuracy. The browser cannot guarantee an audible alarm. For critical reminders, use the system timer.',
  'In Safari, tap Share → Add to Home Screen → Add.|In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.',
  'Download offline HTML|TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.');

locale('zh-TW',
  '繁體中文|語言|自動偵測|使用說明|關閉|提示音|試聽鈴聲',
  '倒數計時|正計時|分|秒|清除|開始|暫停|繼續|停止|已暫停|時間到|上限 99:59',
  '鎖定螢幕或切換 App，可能延遲響鈴或沒有聲音。|提示音已關閉，點此開啟。|無法播放聲音，點此重試。|沒聽到聲音？請檢查靜音模式、音量和耳機。',
  '輸入 130 即為 1 分 30 秒。歸零後按「開始」可正計時，最長 99 分 59 秒。響鈴後按「停止」會帶回原設定。|請保持網頁在前景。計時依裝置時鐘校正，變更系統時間會影響準確度。瀏覽器無法保證一定能聽見鈴聲，重要提醒請使用系統計時器。',
  '在 Safari 點「分享」→「加入主畫面」→「加入」。|在 Chrome 點「⋮」，選擇「安裝」或「加到主畫面」，再依畫面提示操作。',
  '下載離線版 HTML|TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。');

locale('zh-CN',
  '简体中文|语言|自动检测|使用说明|关闭|提示音|试听铃声',
  '倒计时|正计时|分|秒|清除|开始|暂停|继续|停止|已暂停|时间到|上限 99:59',
  '锁屏或切换应用可能导致响铃延迟或没有声音。|提示音已关闭，点击开启。|无法播放声音，点击重试。|没听到声音？请检查静音模式、音量和耳机。',
  '输入 130 即为 1 分 30 秒。从零开始可正计时，最长 99 分 59 秒。响铃后按“停止”可恢复原设置。|请保持网页在前台。计时依据设备时钟校正，调整系统时间会影响准确度。浏览器无法保证能听到铃声，重要提醒请用系统计时器。',
  '在 Safari 中点“分享”→“添加到主屏幕”→“添加”。|在 Chrome 中点按“⋮”，选择“安装”或“添加到主屏幕”，再按提示操作。',
  '下载离线版 HTML|TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。');

locale('ja',
  '日本語|言語|自動|使い方|閉じる|アラーム音|音を試す',
  'タイマー|ストップウォッチ|分|秒|クリア|開始|一時停止|再開|停止|一時停止中|時間です|上限 99:59',
  '画面ロックやアプリの切り替えで、アラームが遅れたり鳴らなかったりします。|消音中。タップして音を有効にします。|音を再生できません。タップして再試行。|音が聞こえない場合は消音モード、音量、イヤホンを確認してください。',
  '130 で1分30秒。ゼロから開始するとカウントアップします。上限は99分59秒。終了後に停止を押すと元の設定に戻ります。|この画面を開いたままにしてください。端末の時計で補正するため、時刻の変更で誤差が生じます。ブラウザでは音が出る保証がないため、大切な用事には端末のタイマーをご利用ください。',
  'Safari で「共有」→「ホーム画面に追加」→「追加」。|Chrome で「⋮」をタップし、「インストール」または「ホーム画面に追加」を選んで画面の指示に従います。',
  'オフライン版 HTML を保存|TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。');

locale('ko',
  '한국어|언어|자동|도움말|닫기|알림음|알림음 테스트',
  '타이머|스톱워치|분|초|초기화|시작|일시 정지|계속|정지|일시 정지됨|시간 종료|최대 99:59',
  '화면을 잠그거나 앱을 전환하면 알림이 늦거나 울리지 않을 수 있습니다.|음소거 상태입니다. 탭하여 소리를 켜세요.|소리를 재생할 수 없습니다. 탭하여 다시 시도하세요.|소리가 들리지 않으면 무음 모드, 음량과 이어폰을 확인하세요.',
  '130을 입력하면 1분 30초입니다. 0에서 시작하면 시간이 늘어납니다. 최대 99분 59초입니다. 종료 후 정지를 누르면 설정이 복원됩니다.|이 화면을 열어 두세요. 기기 시계를 기준으로 계산하므로 시간을 바꾸면 오차가 생깁니다. 브라우저는 알림음을 보장할 수 없으므로 중요한 알림에는 기본 타이머를 사용하세요.',
  'Safari에서 공유 → 홈 화면에 추가 → 추가를 탭하세요.|Chrome에서 ⋮ 메뉴를 열고 설치 또는 홈 화면에 추가를 선택한 다음 화면 안내를 따르세요.',
  '오프라인 HTML 다운로드|TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.');

locale('es',
  'Español|Idioma|Automático|Ayuda|Cerrar|Sonido de alarma|Probar alarma',
  'Temporizador|Cronómetro|Min|Seg|Borrar|Iniciar|Pausa|Reanudar|Parar|En pausa|¡Tiempo!|Máx. 99:59',
  'Al bloquear la pantalla o cambiar de app, la alarma puede retrasarse o no sonar.|Alarma silenciada. Toca para activarla.|Sin audio. Toca para reintentar.|¿No se oye? Revisa el modo silencio, el volumen y los auriculares.',
  'Teclea 130 para 1 min 30 s. Desde cero, el tiempo cuenta hacia arriba. Máximo 99:59. Al parar la alarma se recupera el tiempo inicial.|Mantén abierta esta página. El cálculo usa el reloj del dispositivo. Cambiar la hora afecta a la precisión. El navegador no garantiza el sonido. Para avisos importantes usa el temporizador del sistema.',
  'En Safari, toca Compartir → Añadir a pantalla de inicio → Añadir.|En Chrome, abre el menú ⋮, elige Instalar o Añadir a la pantalla de inicio y sigue las instrucciones.',
  'Descargar HTML sin conexión|TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.');

locale('pt',
  'Português|Idioma|Automático|Ajuda|Fechar|Som do alarme|Testar alarme',
  'Temporizador|Cronômetro|Min|Seg|Limpar|Iniciar|Pausar|Retomar|Parar|Em pausa|Tempo esgotado|Máx. 99:59',
  'Bloquear a tela ou trocar de app pode atrasar ou silenciar o alarme.|Alarme sem som. Toque para ativar.|Áudio indisponível. Toque para tentar de novo.|Sem som? Verifique o modo silencioso, o volume e os fones.',
  'Digite 130 para 1 min 30 s. Comece do zero para contar para cima. Máximo de 99:59. Parar o alarme recupera o tempo inicial.|Mantenha esta página aberta. O cálculo usa o relógio do aparelho. Mudar a hora afeta a precisão. O navegador não garante o som. Para avisos importantes, use o temporizador do sistema.',
  'No Safari, toque em Compartilhar → Adicionar à Tela de Início → Adicionar.|No Chrome, abra o menu ⋮, escolha Instalar ou Adicionar à tela inicial e siga as instruções.',
  'Baixar HTML para uso offline|TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.');

locale('fr',
  'Français|Langue|Automatique|Aide|Fermer|Sonnerie|Tester la sonnerie',
  'Minuteur|Chronomètre|Min|Sec|Effacer|Démarrer|Pause|Reprendre|Arrêter|En pause|Temps écoulé|Max. 99:59',
  'Verrouiller l’écran ou changer d’appli peut retarder ou couper la sonnerie.|Son désactivé. Touchez pour l’activer.|Son indisponible. Touchez pour réessayer.|Aucun son ? Vérifiez le mode silencieux, le volume et les écouteurs.',
  'Tapez 130 pour 1 min 30 s. À zéro, le chronomètre démarre. Maximum 99:59. Arrêter la sonnerie rappelle la durée initiale.|Gardez cette page ouverte. Le calcul utilise l’horloge de l’appareil. Modifier l’heure fausse la mesure. Le navigateur ne garantit pas la sonnerie. Pour un rappel important, utilisez le minuteur du système.',
  'Dans Safari, touchez Partager → Sur l’écran d’accueil → Ajouter.|Dans Chrome, ouvrez le menu ⋮, choisissez Installer ou Ajouter à l’écran d’accueil, puis suivez les instructions.',
  'Télécharger le fichier HTML hors ligne|TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.');

locale('de',
  'Deutsch|Sprache|Automatisch|Hilfe|Schließen|Alarmton|Alarm testen',
  'Timer|Stoppuhr|Min|Sek|Löschen|Start|Pause|Weiter|Stopp|Pausiert|Zeit abgelaufen|Max. 99:59',
  'Bei Bildschirmsperre oder App-Wechsel kann der Alarm verspätet sein oder ausbleiben.|Ton aus. Zum Einschalten tippen.|Kein Ton verfügbar. Zum Wiederholen tippen.|Nichts gehört? Lautlosmodus, Lautstärke und Kopfhörer prüfen.',
  '130 steht für 1 Min. 30 Sek. Bei null startet die Stoppuhr. Maximum 99:59. Nach dem Alarm ruft Stopp die letzte Dauer auf.|Diese Seite geöffnet lassen. Die Zeit wird mit der Geräteuhr berechnet. Änderungen der Uhrzeit verfälschen die Messung. Der Browser garantiert keinen Ton. Für wichtige Termine den Systemtimer verwenden.',
  'In Safari auf Teilen → Zum Home-Bildschirm → Hinzufügen tippen.|Öffne in Chrome das Menü ⋮, wähle „Installieren“ oder „Zum Startbildschirm hinzufügen“ und folge den Anweisungen.',
  'HTML für die Offline-Nutzung laden|TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.');

locale('it',
  'Italiano|Lingua|Automatica|Guida|Chiudi|Suono allarme|Prova allarme',
  'Timer|Cronometro|Min|Sec|Azzera|Avvia|Pausa|Riprendi|Ferma|In pausa|Tempo scaduto|Max 99:59',
  'Se blocchi lo schermo o cambi app, la suoneria può tardare o non partire.|Audio disattivato. Tocca per attivarlo.|Audio non disponibile. Tocca per riprovare.|Non senti nulla? Controlla la modalità silenziosa, il volume e le cuffie.',
  'Digita 130 per 1 min 30 s. Parti da zero per usare il cronometro. Massimo 99:59. Fermando la suoneria recuperi il tempo iniziale.|Tieni aperta questa pagina. Il calcolo usa l’orologio del dispositivo. Cambiare l’ora altera la precisione. Il browser non garantisce il suono. Per avvisi importanti usa il timer di sistema.',
  'In Safari tocca Condividi → Aggiungi alla schermata Home → Aggiungi.|In Chrome, apri il menu ⋮, scegli Installa o Aggiungi a schermata Home e segui le istruzioni.',
  'Scarica HTML per l’uso offline|TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.');

locale('ru',
  'Русский|Язык|Автоматически|Справка|Закрыть|Звук сигнала|Проверить звук',
  'Таймер|Секундомер|Мин|Сек|Сброс|Старт|Пауза|Продолжить|Стоп|На паузе|Время вышло|Макс. 99:59',
  'При блокировке экрана или смене приложения сигнал может опоздать или не прозвучать.|Звук выключен. Нажмите для включения.|Звук недоступен. Нажмите для повтора.|Нет звука? Проверьте беззвучный режим, громкость и наушники.',
  'Введите 130 для 1 мин 30 с. Старт с нуля запускает секундомер. Максимум 99:59. После сигнала «Стоп» вернёт исходное время.|Не закрывайте страницу. Отсчёт зависит от часов устройства. Изменение времени влияет на точность. Браузер не гарантирует звук. Для важных напоминаний используйте системный таймер.',
  'В Safari нажмите «Поделиться» → «На экран Домой» → «Добавить».|В Chrome откройте меню ⋮, выберите «Установить» или «Добавить на главный экран» и следуйте инструкциям.',
  'Скачать HTML для работы офлайн|TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.');

locale('tr',
  'Türkçe|Dil|Otomatik|Yardım|Kapat|Alarm sesi|Alarmı dene',
  'Zamanlayıcı|Kronometre|Dk|Sn|Sıfırla|Başlat|Duraklat|Devam|Durdur|Duraklatıldı|Süre doldu|En fazla 99:59',
  'Ekranı kilitler veya uygulama değiştirirseniz alarm gecikebilir ya da çalmayabilir.|Ses kapalı. Açmak için dokunun.|Ses kullanılamıyor. Tekrar denemek için dokunun.|Ses yok mu? Sessiz modu, ses düzeyini ve kulaklığı kontrol edin.',
  '1 dk 30 sn için 130 girin. Sıfırdan başlatınca kronometre çalışır. Üst sınır 99:59. Alarmı durdurunca ilk süre geri gelir.|Sayfayı açık tutun. Süre cihaz saatine göre hesaplanır. Saati değiştirmek doğruluğu etkiler. Tarayıcı sesi garanti edemez. Önemli uyarılar için sistem zamanlayıcısını kullanın.',
  'Safari’de Paylaş → Ana Ekrana Ekle → Ekle seçeneklerine dokunun.|Chrome’da ⋮ menüsünü açın, Yükle veya Ana ekrana ekle seçeneğine dokunun ve talimatları izleyin.',
  'Çevrimdışı HTML dosyasını indir|TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.');

locale('ar',
  'العربية|اللغة|تلقائي|المساعدة|إغلاق|صوت المنبه|اختبار المنبه',
  'المؤقت|ساعة الإيقاف|دقائق|ثوانٍ|مسح|بدء|إيقاف مؤقت|متابعة|إيقاف|متوقف مؤقتًا|انتهى الوقت|الحد 99:59',
  'قد يتأخر التنبيه أو لا يرن عند قفل الشاشة أو تبديل التطبيق.|الصوت مكتوم. اضغط لتشغيله.|الصوت غير متاح. اضغط لإعادة المحاولة.|لم تسمع شيئًا؟ تحقق من الوضع الصامت ومستوى الصوت وسماعات الرأس.',
  'أدخل 130 لدقيقة و30 ثانية. ابدأ من الصفر للعد التصاعدي. الحد الأقصى 99:59. إيقاف التنبيه يعيد المدة السابقة.|أبقِ الصفحة مفتوحة. يعتمد الحساب على ساعة الجهاز وتغييرها يؤثر على الدقة. لا يضمن المتصفح سماع التنبيه. استخدم مؤقت الجهاز للتذكيرات المهمة.',
  'في Safari اختر مشاركة ← إضافة إلى الشاشة الرئيسية ← إضافة.|في Chrome، افتح قائمة ⋮ واختر «تثبيت» أو «إضافة إلى الشاشة الرئيسية»، ثم اتبع التعليمات.',
  'تنزيل ملف HTML للعمل دون اتصال|يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.');

locale('hi',
  'हिन्दी|भाषा|स्वचालित|सहायता|बंद करें|अलार्म की आवाज़|अलार्म जाँचें',
  'टाइमर|स्टॉपवॉच|मिनट|सेकंड|रीसेट|शुरू करें|रोकें|जारी रखें|बंद करें|रुका हुआ|समय पूरा|सीमा 99:59',
  'स्क्रीन लॉक करने या ऐप बदलने से अलार्म देर से बज सकता है या नहीं भी बज सकता।|आवाज़ बंद है। चालू करने के लिए टैप करें।|आवाज़ उपलब्ध नहीं है। फिर से कोशिश करने के लिए टैप करें।|आवाज़ नहीं आई? साइलेंट मोड, वॉल्यूम और हेडफ़ोन जाँचें।',
  '1 मिनट 30 सेकंड के लिए 130 दर्ज करें। शून्य से शुरू करने पर स्टॉपवॉच चलेगी। अधिकतम 99:59। अलार्म बंद करने पर पिछला समय लौट आता है।|पेज खुला रखें। गणना डिवाइस की घड़ी से होती है। समय बदलने पर गिनती गलत हो सकती है। ब्राउज़र में अलार्म बजने की गारंटी नहीं है। ज़रूरी अलार्म के लिए फ़ोन का टाइमर इस्तेमाल करें।',
  'Safari में शेयर करें → होम स्क्रीन पर जोड़ें → जोड़ें पर टैप करें।|Chrome में ⋮ मेन्यू खोलें, इंस्टॉल करें या होम स्क्रीन पर जोड़ें चुनें और निर्देशों का पालन करें।',
  'ऑफ़लाइन इस्तेमाल के लिए HTML डाउनलोड करें|TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।');

locale('bn',
  'বাংলা|ভাষা|স্বয়ংক্রিয়|সহায়তা|বন্ধ করুন|অ্যালার্মের শব্দ|অ্যালার্ম পরীক্ষা করুন',
  'টাইমার|স্টপওয়াচ|মিনিট|সেকেন্ড|মুছুন|শুরু|বিরতি|চালিয়ে যান|বন্ধ|বিরতি চলছে|সময় শেষ|সীমা 99:59',
  'স্ক্রিন লক করলে বা অ্যাপ বদলালে অ্যালার্ম দেরিতে বাজতে পারে বা নাও বাজতে পারে।|শব্দ বন্ধ। চালু করতে ট্যাপ করুন।|শব্দ নেই। আবার চেষ্টা করতে ট্যাপ করুন।|শুনতে পাননি? সাইলেন্ট মোড, ভলিউম ও হেডফোন পরীক্ষা করুন।',
  '১ মিনিট ৩০ সেকেন্ডের জন্য 130 লিখুন। শূন্য থেকে শুরু করলে স্টপওয়াচ চলবে। সর্বোচ্চ 99:59। অ্যালার্ম থামালে আগের সময় ফিরে আসবে।|পেজটি খোলা রাখুন। হিসাব ডিভাইসের ঘড়ির ওপর নির্ভর করে। ঘড়ি বদলালে সময় ভুল হতে পারে। ব্রাউজারে অ্যালার্ম বাজবেই এমন নিশ্চয়তা নেই। জরুরি কাজে ফোনের টাইমার ব্যবহার করুন।',
  'Safari-তে শেয়ার → হোম স্ক্রিনে যোগ করুন → যোগ করুন চাপুন।|Chrome-এ ⋮ মেনু খুলুন, ইনস্টল করুন বা হোম স্ক্রিনে যোগ করুন বেছে নিন এবং নির্দেশনা অনুসরণ করুন।',
  'অফলাইনে ব্যবহারের জন্য HTML ডাউনলোড করুন|TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।');

locale('id',
  'Bahasa Indonesia|Bahasa|Otomatis|Bantuan|Tutup|Suara alarm|Uji alarm',
  'Timer|Stopwatch|Menit|Detik|Hapus|Mulai|Jeda|Lanjutkan|Stop|Dijeda|Waktu habis|Maks. 99:59',
  'Saat layar terkunci atau Anda beralih aplikasi, alarm bisa terlambat atau tidak berbunyi.|Alarm dibisukan. Ketuk untuk mengaktifkan.|Audio tidak tersedia. Ketuk untuk mencoba lagi.|Tidak terdengar? Periksa mode senyap, volume, dan headphone.',
  'Masukkan 130 untuk 1 menit 30 detik. Mulai dari nol untuk menghitung maju. Maksimum 99:59. Hentikan alarm untuk memulihkan durasi awal.|Biarkan halaman ini terbuka. Waktu dihitung menurut jam perangkat. Mengubah jam memengaruhi akurasi. Browser tidak menjamin alarm berbunyi. Gunakan timer sistem untuk pengingat penting.',
  'Di Safari, ketuk Bagikan → Tambah ke Layar Utama → Tambah.|Di Chrome, buka menu ⋮, pilih Instal atau Tambahkan ke layar utama, lalu ikuti petunjuknya.',
  'Unduh HTML untuk penggunaan offline|TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.');

locale('vi',
  'Tiếng Việt|Ngôn ngữ|Tự động|Hướng dẫn|Đóng|Âm báo|Thử âm báo',
  'Hẹn giờ|Bấm giờ|Phút|Giây|Xóa|Bắt đầu|Tạm dừng|Tiếp tục|Dừng|Đã tạm dừng|Hết giờ|Tối đa 99:59',
  'Khóa màn hình hoặc đổi ứng dụng có thể khiến chuông reo trễ hoặc không reo.|Đã tắt âm báo. Chạm để bật.|Không phát được âm thanh. Chạm để thử lại.|Không nghe thấy? Kiểm tra chế độ im lặng, âm lượng và tai nghe.',
  'Nhập 130 cho 1 phút 30 giây. Bắt đầu từ 0 để đếm lên. Tối đa 99:59. Dừng chuông để lấy lại thời gian đã đặt.|Hãy giữ trang này mở. Thời gian được tính theo đồng hồ thiết bị. Đổi giờ có thể làm sai kết quả. Trình duyệt không đảm bảo chuông sẽ reo. Hãy dùng bộ hẹn giờ của máy cho việc quan trọng.',
  'Trong Safari, chạm Chia sẻ → Thêm vào MH chính → Thêm.|Trong Chrome, mở trình đơn ⋮, chọn Cài đặt hoặc Thêm vào màn hình chính rồi làm theo hướng dẫn.',
  'Tải tệp HTML dùng ngoại tuyến|TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.');

locale('th',
  'ไทย|ภาษา|อัตโนมัติ|วิธีใช้|ปิด|เสียงเตือน|ทดสอบเสียง',
  'นับถอยหลัง|จับเวลา|นาที|วินาที|ล้าง|เริ่ม|หยุดพัก|ทำต่อ|หยุด|หยุดชั่วคราว|หมดเวลา|สูงสุด 99:59',
  'เมื่อล็อกหน้าจอหรือสลับแอป เสียงเตือนอาจดังช้าหรือไม่ดังเลย|ปิดเสียงอยู่ แตะเพื่อเปิดเสียง|เล่นเสียงไม่ได้ แตะเพื่อลองอีกครั้ง|ไม่ได้ยินเสียงใช่ไหม ตรวจสอบโหมดปิดเสียง ระดับเสียง และหูฟัง',
  'กด 130 เพื่อตั้งเวลา 1 นาที 30 วินาที เริ่มจากศูนย์เพื่อนับขึ้น สูงสุด 99:59 เมื่อหยุดเสียงเตือน เวลาที่ตั้งไว้จะกลับมา|เปิดหน้านี้ค้างไว้ เวลาคำนวณจากนาฬิกาของอุปกรณ์ การปรับนาฬิกาอาจทำให้เวลาคลาดเคลื่อน เบราว์เซอร์ไม่รับประกันว่าเสียงจะดัง หากเป็นเรื่องสำคัญให้ใช้ตัวจับเวลาของระบบ',
  'ใน Safari แตะแชร์ → เพิ่มไปยังหน้าจอโฮม → เพิ่ม|ใน Chrome ให้เปิดเมนู ⋮ เลือกติดตั้งหรือเพิ่มลงในหน้าจอหลัก แล้วทำตามคำแนะนำ',
  'ดาวน์โหลด HTML สำหรับใช้ออฟไลน์|TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย');

const updateLabels = {
  "en": {
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online."
  },
  "zh-TW": {
    "browserUpdates": "連網開啟或重新載入時，瀏覽器會自動檢查並套用新版。",
    "updates": "主畫面版只在你按「檢查更新並安裝」時更新，下次開啟時生效。",
    "downloadHelp": "另存目前版本為離線 HTML。下載不會更新主畫面版。要用新版，請更新後再下載。",
    "fixedVersion": "離線 HTML 即使連網也不會自動更新。想用新版時，請重新下載。",
    "checkUpdate": "檢查更新並安裝",
    "checking": "檢查中…",
    "latest": "已是最新版。",
    "updated": "新版已下載，下次開啟時生效。",
    "updateFailed": "更新失敗，請確認連線後再試。"
  },
  "zh-CN": {
    "browserUpdates": "浏览器每次打开时自动检查并更新。",
    "updates": "主屏幕版仅在你点击“检查更新并安装”时更新，下次打开时生效。",
    "downloadHelp": "将当前版本另存为离线 HTML。下载不会更新已安装的应用。更新后请重新下载。",
    "fixedVersion": "离线 HTML 即使联网也不会自动更新。想用新版时，请重新下载。",
    "checkUpdate": "检查更新并安装",
    "checking": "检查中…",
    "latest": "已是最新版。",
    "updated": "新版已下载，下次打开时生效。",
    "updateFailed": "更新失败，请检查网络后重试。"
  },
  "ja": {
    "browserUpdates": "ブラウザでは開くたびに更新を確認します。",
    "updates": "インストール版は「更新を確認してインストール」を押したときだけ更新され、次回起動時に反映されます。",
    "downloadHelp": "現在の版をオフライン用 HTML として保存します。インストール版は更新されません。更新後に再度ダウンロードしてください。",
    "fixedVersion": "HTML ファイルはオンラインでも自動更新されません。新版を使うには再度ダウンロードしてください。",
    "checkUpdate": "更新を確認してインストール",
    "checking": "確認中…",
    "latest": "最新のバージョンです。",
    "updated": "次回起動時に新しいバージョンが適用されます。",
    "updateFailed": "更新できませんでした。接続を確認して再試行してください。"
  },
  "ko": {
    "browserUpdates": "브라우저에서는 열 때마다 업데이트를 확인합니다.",
    "updates": "설치된 앱은 ‘업데이트 확인 및 설치’를 누를 때만 업데이트됩니다. 다음 실행부터 적용됩니다.",
    "downloadHelp": "현재 버전을 오프라인 HTML로 저장합니다. 설치된 앱은 업데이트되지 않습니다. 업데이트 후 다시 다운로드하세요.",
    "fixedVersion": "HTML 파일은 인터넷에 연결해도 자동으로 업데이트되지 않습니다. 새 버전은 다시 다운로드하세요.",
    "checkUpdate": "업데이트 확인 및 설치",
    "checking": "확인 중…",
    "latest": "최신 버전입니다.",
    "updated": "새 버전은 다음에 열 때 적용됩니다.",
    "updateFailed": "업데이트에 실패했습니다. 연결을 확인하고 다시 시도하세요."
  },
  "es": {
    "browserUpdates": "El navegador busca actualizaciones al abrir la página.",
    "updates": "Para actualizar la aplicación instalada, pulsa «Buscar e instalar actualizaciones». El cambio se aplicará al volver a abrirla.",
    "downloadHelp": "Guarda la versión actual como HTML sin conexión. La descarga no actualiza la aplicación instalada. Vuelve a descargar el archivo tras actualizar.",
    "fixedVersion": "El archivo HTML no se actualiza automáticamente, ni siquiera con conexión. Vuelve a descargarlo para obtener una versión nueva.",
    "checkUpdate": "Buscar e instalar actualizaciones",
    "checking": "Buscando…",
    "latest": "Ya tienes la última versión.",
    "updated": "La actualización se aplicará la próxima vez que abras la aplicación.",
    "updateFailed": "No se pudo actualizar. Comprueba la conexión y vuelve a intentarlo."
  },
  "pt": {
    "browserUpdates": "O navegador procura atualizações ao abrir a página.",
    "updates": "Para atualizar o aplicativo instalado, toque em “Verificar e instalar atualizações”. A nova versão será usada na próxima abertura.",
    "downloadHelp": "Salva a versão atual como HTML offline. O download não atualiza o aplicativo instalado. Baixe o arquivo novamente após atualizar.",
    "fixedVersion": "O arquivo HTML não se atualiza sozinho, mesmo com internet. Baixe-o novamente para obter uma versão mais recente.",
    "checkUpdate": "Verificar e instalar atualizações",
    "checking": "Verificando…",
    "latest": "Você já tem a versão mais recente.",
    "updated": "A nova versão será aplicada na próxima vez que abrir o app.",
    "updateFailed": "Falha ao atualizar. Confira a conexão e tente novamente."
  },
  "fr": {
    "browserUpdates": "Le navigateur recherche les mises à jour à chaque ouverture.",
    "updates": "Pour mettre à jour l’application installée, choisissez « Rechercher et installer les mises à jour ». La mise à jour prendra effet à la prochaine ouverture.",
    "downloadHelp": "Enregistre la version actuelle en HTML hors ligne sans mettre à jour l’application installée. Téléchargez à nouveau le fichier après la mise à jour.",
    "fixedVersion": "Le fichier HTML ne se met jamais à jour automatiquement, même en ligne. Téléchargez-le à nouveau pour obtenir une version plus récente.",
    "checkUpdate": "Rechercher et installer les mises à jour",
    "checking": "Vérification…",
    "latest": "La version est à jour.",
    "updated": "La mise à jour s’appliquera à la prochaine ouverture.",
    "updateFailed": "Échec de la mise à jour. Vérifiez la connexion et réessayez."
  },
  "de": {
    "browserUpdates": "Der Browser sucht bei jedem Öffnen nach Updates.",
    "updates": "Zum Aktualisieren der installierten App „Updates suchen und installieren“ wählen. Die neue Version wird beim nächsten Öffnen aktiv.",
    "downloadHelp": "Speichert die aktuelle Version als Offline-HTML. Die installierte App bleibt unverändert. Nach einem Update die Datei erneut herunterladen.",
    "fixedVersion": "Die HTML-Datei wird auch mit Internetverbindung nicht automatisch aktualisiert. Lade sie für eine neuere Version erneut herunter.",
    "checkUpdate": "Updates suchen und installieren",
    "checking": "Suche läuft…",
    "latest": "Die Version ist aktuell.",
    "updated": "Das Update wird beim nächsten Öffnen wirksam.",
    "updateFailed": "Update fehlgeschlagen. Prüfe die Verbindung und versuche es erneut."
  },
  "it": {
    "browserUpdates": "Il browser cerca aggiornamenti a ogni apertura.",
    "updates": "Per aggiornare l’app installata, seleziona «Cerca e installa aggiornamenti». La nuova versione sarà attiva alla prossima apertura.",
    "downloadHelp": "Salva la versione attuale come HTML offline senza aggiornare l’app installata. Scarica di nuovo il file dopo l’aggiornamento.",
    "fixedVersion": "Il file HTML non si aggiorna da solo, nemmeno online. Scaricalo di nuovo per ottenere una versione più recente.",
    "checkUpdate": "Cerca e installa aggiornamenti",
    "checking": "Verifica in corso…",
    "latest": "Hai già la versione più recente.",
    "updated": "L’aggiornamento sarà applicato alla prossima apertura.",
    "updateFailed": "Aggiornamento non riuscito. Verifica la connessione e riprova."
  },
  "ru": {
    "browserUpdates": "При каждом открытии браузер проверяет обновления.",
    "updates": "Чтобы обновить установленное приложение, нажмите «Проверить и установить обновления». Новая версия откроется при следующем запуске.",
    "downloadHelp": "Сохраните текущую версию в автономный HTML-файл. Скачивание не обновляет установленное приложение. После обновления скачайте файл снова.",
    "fixedVersion": "HTML-файл не обновляется автоматически даже при подключении к интернету. Чтобы получить новую версию, скачайте файл ещё раз.",
    "checkUpdate": "Проверить и установить обновления",
    "checking": "Проверка…",
    "latest": "У вас последняя версия.",
    "updated": "Новая версия будет доступна при следующем запуске.",
    "updateFailed": "Не удалось обновить. Проверьте подключение и повторите попытку."
  },
  "tr": {
    "browserUpdates": "Tarayıcı her açılışta güncellemeleri denetler.",
    "updates": "Yüklü uygulamayı güncellemek için “Güncellemeleri denetle ve yükle” seçeneğine dokunun. Yeni sürüm bir sonraki açılışta etkinleşir.",
    "downloadHelp": "Geçerli sürümü çevrimdışı HTML olarak kaydeder. Yüklü uygulama güncellenmez. Güncellemeden sonra dosyayı yeniden indirin.",
    "fixedVersion": "HTML dosyası internete bağlıyken bile otomatik olarak güncellenmez. Yeni sürüm için dosyayı yeniden indirin.",
    "checkUpdate": "Güncellemeleri denetle ve yükle",
    "checking": "Kontrol ediliyor…",
    "latest": "Sürüm güncel.",
    "updated": "Güncelleme bir sonraki açılışta uygulanacak.",
    "updateFailed": "Güncelleme başarısız. Bağlantıyı kontrol edip tekrar deneyin."
  },
  "ar": {
    "browserUpdates": "يتحقق المتصفح من التحديثات عند كل فتح.",
    "updates": "لتحديث التطبيق المثبّت، اختر «التحقق من التحديثات وتثبيتها». يسري التحديث عند فتح التطبيق مجددًا.",
    "downloadHelp": "احفظ الإصدار الحالي كملف HTML للاستخدام دون اتصال. لا يؤدي التنزيل إلى تحديث التطبيق المثبّت. نزّل الملف مجددًا بعد التحديث.",
    "fixedVersion": "لا يتحدّث ملف HTML تلقائيًا حتى عند الاتصال بالإنترنت. نزّله مرة أخرى للحصول على إصدار أحدث.",
    "checkUpdate": "التحقق من التحديثات وتثبيتها",
    "checking": "جارٍ التحقّق…",
    "latest": "لديك أحدث إصدار.",
    "updated": "سيُطبَّق التحديث عند فتح التطبيق في المرة القادمة.",
    "updateFailed": "تعذّر التحديث. تحقّق من الاتصال وحاول مجددًا."
  },
  "hi": {
    "browserUpdates": "ब्राउज़र हर बार खोलने पर अपडेट जाँचता है।",
    "updates": "इंस्टॉल किए गए ऐप को अपडेट करने के लिए “अपडेट देखें और इंस्टॉल करें” चुनें। अगली बार खोलने पर नया संस्करण चलेगा।",
    "downloadHelp": "मौजूदा संस्करण को ऑफ़लाइन HTML फ़ाइल में सहेजें। डाउनलोड से इंस्टॉल किया गया ऐप अपडेट नहीं होगा। अपडेट के बाद फ़ाइल फिर डाउनलोड करें।",
    "fixedVersion": "इंटरनेट से जुड़े होने पर भी HTML फ़ाइल अपने आप अपडेट नहीं होती। नए संस्करण के लिए इसे दोबारा डाउनलोड करें।",
    "checkUpdate": "अपडेट देखें और इंस्टॉल करें",
    "checking": "जाँच जारी है…",
    "latest": "आपके पास नवीनतम संस्करण है।",
    "updated": "अगली बार ऐप खोलने पर नया संस्करण लागू होगा।",
    "updateFailed": "अपडेट नहीं हुआ। कनेक्शन जाँचकर फिर प्रयास करें।"
  },
  "bn": {
    "browserUpdates": "ব্রাউজার প্রতিবার খোলার সময় আপডেট খোঁজে।",
    "updates": "ইনস্টল করা অ্যাপ আপডেট করতে “আপডেট খুঁজুন ও ইনস্টল করুন” বেছে নিন। পরের বার খুললে নতুন সংস্করণ চালু হবে।",
    "downloadHelp": "বর্তমান সংস্করণ অফলাইন HTML ফাইল হিসেবে রাখুন। ডাউনলোড করলে ইনস্টল করা অ্যাপ আপডেট হয় না। আপডেটের পর আবার ডাউনলোড করুন।",
    "fixedVersion": "ইন্টারনেট সংযোগ থাকলেও HTML ফাইল নিজে থেকে আপডেট হয় না। নতুন সংস্করণের জন্য আবার ডাউনলোড করুন।",
    "checkUpdate": "আপডেট খুঁজুন ও ইনস্টল করুন",
    "checking": "যাচাই চলছে…",
    "latest": "আপনার কাছে সর্বশেষ সংস্করণ আছে।",
    "updated": "পরের বার অ্যাপ খুললে নতুন সংস্করণ চালু হবে।",
    "updateFailed": "আপডেট হয়নি। সংযোগ দেখে আবার চেষ্টা করুন।"
  },
  "id": {
    "browserUpdates": "Browser memeriksa pembaruan setiap kali dibuka.",
    "updates": "Untuk memperbarui aplikasi terinstal, pilih “Periksa dan instal pembaruan”. Versi baru berlaku saat aplikasi dibuka kembali.",
    "downloadHelp": "Simpan versi saat ini sebagai HTML luring. Unduhan tidak memperbarui aplikasi terinstal. Unduh kembali setelah memperbarui aplikasi.",
    "fixedVersion": "File HTML tidak diperbarui otomatis meskipun terhubung ke internet. Unduh lagi untuk mendapatkan versi yang lebih baru.",
    "checkUpdate": "Periksa dan instal pembaruan",
    "checking": "Memeriksa…",
    "latest": "Versi sudah terbaru.",
    "updated": "Pembaruan akan diterapkan saat aplikasi dibuka kembali.",
    "updateFailed": "Pembaruan gagal. Periksa koneksi dan coba lagi."
  },
  "vi": {
    "browserUpdates": "Trình duyệt kiểm tra cập nhật mỗi khi mở.",
    "updates": "Để cập nhật ứng dụng đã cài, chọn “Kiểm tra và cài đặt bản cập nhật”. Phiên bản mới có hiệu lực vào lần mở tiếp theo.",
    "downloadHelp": "Lưu phiên bản hiện tại dưới dạng HTML ngoại tuyến. Việc tải xuống không cập nhật ứng dụng đã cài. Hãy tải lại tệp sau khi cập nhật.",
    "fixedVersion": "Tệp HTML không tự cập nhật ngay cả khi có mạng. Hãy tải lại để dùng phiên bản mới hơn.",
    "checkUpdate": "Kiểm tra và cài đặt bản cập nhật",
    "checking": "Đang kiểm tra…",
    "latest": "Bạn đang dùng phiên bản mới nhất.",
    "updated": "Bản cập nhật sẽ có hiệu lực khi mở ứng dụng lần tới.",
    "updateFailed": "Không thể cập nhật. Hãy kiểm tra kết nối và thử lại."
  },
  "th": {
    "browserUpdates": "เบราว์เซอร์จะตรวจสอบการอัปเดตทุกครั้งที่เปิด",
    "updates": "หากต้องการอัปเดตแอปที่ติดตั้ง ให้เลือก “ตรวจสอบและติดตั้งการอัปเดต” เวอร์ชันใหม่จะมีผลเมื่อเปิดครั้งถัดไป",
    "downloadHelp": "บันทึกเวอร์ชันปัจจุบันเป็นไฟล์ HTML ออฟไลน์ การดาวน์โหลดจะไม่อัปเดตแอปที่ติดตั้ง โปรดดาวน์โหลดไฟล์อีกครั้งหลังอัปเดต",
    "fixedVersion": "ไฟล์ HTML จะไม่อัปเดตอัตโนมัติแม้จะเชื่อมต่ออินเทอร์เน็ต หากต้องการเวอร์ชันใหม่ ให้ดาวน์โหลดอีกครั้ง",
    "checkUpdate": "ตรวจสอบและติดตั้งการอัปเดต",
    "checking": "กำลังตรวจสอบ…",
    "latest": "คุณใช้เวอร์ชันล่าสุดแล้ว",
    "updated": "เวอร์ชันใหม่จะมีผลเมื่อเปิดแอปครั้งถัดไป",
    "updateFailed": "อัปเดตไม่สำเร็จ โปรดตรวจสอบการเชื่อมต่อแล้วลองอีกครั้ง"
  }
};
for (const [code, labels] of Object.entries(updateLabels)) Object.assign(messages[code], labels);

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

// Version history in Help.
for (const [code, labels] of Object.entries({
  "en": {
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry."
  },
  "zh-TW": {
    "pastTitle": "歷史版本",
    "pastCurrent": "目前版本",
    "pastHint": "開啟舊版會另開分頁，版本固定、設定分開保存，不影響目前版本。也可下載單檔 HTML。",
    "openPast": "開啟",
    "savePast": "下載",
    "pastAll": "顯示全部版本",
    "pastLoading": "載入中…",
    "pastEmpty": "目前沒有可用的舊版。",
    "pastUnavailable": "無法載入。請確認網路連線後重新展開歷史版本。"
  },
  "zh-CN": {
    "pastTitle": "历史版本",
    "pastCurrent": "当前版本",
    "pastHint": "旧版会在新标签页中打开，版本固定，设置单独保存，不影响当前版本。也可下载单个 HTML 文件。",
    "openPast": "打开",
    "savePast": "下载",
    "pastAll": "显示全部版本",
    "pastLoading": "正在加载…",
    "pastEmpty": "暂无可用的旧版。",
    "pastUnavailable": "加载失败。请联网后重新展开历史版本。"
  },
  "ja": {
    "pastTitle": "バージョン履歴",
    "pastCurrent": "現在のバージョン",
    "pastHint": "旧版は別のタブで開きます。自動更新はなく、設定は別に保存されます。現在の版には影響しません。HTML ファイルもダウンロードできます。",
    "openPast": "開く",
    "savePast": "ダウンロード",
    "pastAll": "すべてのバージョンを表示",
    "pastLoading": "読み込み中…",
    "pastEmpty": "利用できる旧版はありません。",
    "pastUnavailable": "接続を確認して履歴を開き直してください。"
  },
  "ko": {
    "pastTitle": "버전 기록",
    "pastCurrent": "현재 버전",
    "pastHint": "이전 버전은 새 탭에서 열리며 자동으로 업데이트되지 않습니다. 설정은 별도로 저장되며 현재 버전에는 영향을 주지 않습니다. HTML 파일도 받을 수 있습니다.",
    "openPast": "열기",
    "savePast": "다운로드",
    "pastAll": "모든 버전 표시",
    "pastLoading": "불러오는 중…",
    "pastEmpty": "사용 가능한 이전 버전이 없습니다.",
    "pastUnavailable": "인터넷 연결을 확인하고 버전 기록을 다시 여세요."
  },
  "es": {
    "pastTitle": "Historial de versiones",
    "pastCurrent": "Versión actual",
    "pastHint": "Abre una versión fija en otra pestaña con ajustes independientes o descarga el archivo HTML. La versión actual no cambia.",
    "openPast": "Abrir",
    "savePast": "Descargar",
    "pastAll": "Ver todas las versiones",
    "pastLoading": "Cargando…",
    "pastEmpty": "No hay versiones anteriores disponibles.",
    "pastUnavailable": "Comprueba la conexión y vuelve a abrir el historial."
  },
  "pt": {
    "pastTitle": "Histórico de versões",
    "pastCurrent": "Versão atual",
    "pastHint": "Abra uma versão fixa em outra aba com configurações separadas ou baixe o arquivo HTML. A versão atual não muda.",
    "openPast": "Abrir",
    "savePast": "Baixar",
    "pastAll": "Ver todas as versões",
    "pastLoading": "Carregando…",
    "pastEmpty": "Não há versões anteriores disponíveis.",
    "pastUnavailable": "Confira a conexão e abra o histórico novamente."
  },
  "fr": {
    "pastTitle": "Historique des versions",
    "pastCurrent": "Version actuelle",
    "pastHint": "Ouvrez une version fixe dans un nouvel onglet avec ses propres réglages ou téléchargez le fichier HTML. La version actuelle reste inchangée.",
    "openPast": "Ouvrir",
    "savePast": "Télécharger",
    "pastAll": "Voir toutes les versions",
    "pastLoading": "Chargement…",
    "pastEmpty": "Aucune version antérieure disponible.",
    "pastUnavailable": "Vérifiez votre connexion et rouvrez l’historique."
  },
  "de": {
    "pastTitle": "Versionsverlauf",
    "pastCurrent": "Aktuelle Version",
    "pastHint": "Öffne eine feste Version mit eigenen Einstellungen in einem neuen Tab oder lade die HTML-Datei herunter. Die aktuelle Version bleibt unverändert.",
    "openPast": "Öffnen",
    "savePast": "Herunterladen",
    "pastAll": "Alle Versionen anzeigen",
    "pastLoading": "Wird geladen…",
    "pastEmpty": "Keine älteren Versionen verfügbar.",
    "pastUnavailable": "Prüfe die Internetverbindung und öffne den Versionsverlauf erneut."
  },
  "it": {
    "pastTitle": "Cronologia versioni",
    "pastCurrent": "Versione attuale",
    "pastHint": "Apri una versione fissa in una nuova scheda con impostazioni separate o scarica il file HTML. La versione attuale non cambia.",
    "openPast": "Apri",
    "savePast": "Scarica",
    "pastAll": "Mostra tutte le versioni",
    "pastLoading": "Caricamento…",
    "pastEmpty": "Nessuna versione precedente disponibile.",
    "pastUnavailable": "Controlla la connessione e riapri la cronologia."
  },
  "ru": {
    "pastTitle": "История версий",
    "pastCurrent": "Текущая версия",
    "pastHint": "Откройте версию без автообновлений в новой вкладке с отдельными настройками или скачайте HTML-файл. Текущая версия не изменится.",
    "openPast": "Открыть",
    "savePast": "Скачать",
    "pastAll": "Все версии",
    "pastLoading": "Загрузка…",
    "pastEmpty": "Нет доступных предыдущих версий.",
    "pastUnavailable": "Проверьте подключение и снова откройте историю версий."
  },
  "tr": {
    "pastTitle": "Sürüm geçmişi",
    "pastCurrent": "Geçerli sürüm",
    "pastHint": "Ayarları ayrı tutulan sabit bir sürümü yeni sekmede açın veya HTML dosyasını indirin. Geçerli sürüm değişmez.",
    "openPast": "Aç",
    "savePast": "İndir",
    "pastAll": "Tüm sürümleri göster",
    "pastLoading": "Yükleniyor…",
    "pastEmpty": "Önceki sürüm yok.",
    "pastUnavailable": "Bağlantıyı kontrol edip sürüm geçmişini yeniden açın."
  },
  "ar": {
    "pastTitle": "سجل الإصدارات",
    "pastCurrent": "الإصدار الحالي",
    "pastHint": "افتح إصدارًا ثابتًا بإعدادات مستقلة في علامة تبويب جديدة أو نزّل ملف HTML. لن يتغير الإصدار الحالي.",
    "openPast": "فتح",
    "savePast": "تنزيل",
    "pastAll": "عرض كل الإصدارات",
    "pastLoading": "جارٍ التحميل…",
    "pastEmpty": "لا توجد إصدارات سابقة متاحة.",
    "pastUnavailable": "تحقق من الاتصال بالإنترنت وافتح سجل الإصدارات مجددًا."
  },
  "hi": {
    "pastTitle": "संस्करण इतिहास",
    "pastCurrent": "मौजूदा संस्करण",
    "pastHint": "अलग सेटिंग वाला पुराना संस्करण नए टैब में खोलें या HTML फ़ाइल डाउनलोड करें। यह अपने आप अपडेट नहीं होगा और मौजूदा संस्करण नहीं बदलेगा।",
    "openPast": "खोलें",
    "savePast": "डाउनलोड करें",
    "pastAll": "सभी संस्करण दिखाएँ",
    "pastLoading": "लोड हो रहा है…",
    "pastEmpty": "कोई पुराना संस्करण उपलब्ध नहीं है।",
    "pastUnavailable": "इंटरनेट कनेक्शन जाँचें और इतिहास फिर से खोलें।"
  },
  "bn": {
    "pastTitle": "সংস্করণের ইতিহাস",
    "pastCurrent": "বর্তমান সংস্করণ",
    "pastHint": "আলাদা সেটিংসসহ পুরোনো সংস্করণ নতুন ট্যাবে খুলুন বা HTML ফাইল ডাউনলোড করুন। এটি নিজে থেকে আপডেট হবে না এবং বর্তমান সংস্করণ বদলাবে না।",
    "openPast": "খুলুন",
    "savePast": "ডাউনলোড",
    "pastAll": "সব সংস্করণ দেখুন",
    "pastLoading": "লোড হচ্ছে…",
    "pastEmpty": "কোনো পুরোনো সংস্করণ নেই।",
    "pastUnavailable": "ইন্টারনেট সংযোগ দেখে আবার ইতিহাস খুলুন।"
  },
  "id": {
    "pastTitle": "Riwayat versi",
    "pastCurrent": "Versi saat ini",
    "pastHint": "Buka versi tetap di tab baru dengan pengaturan terpisah atau unduh file HTML. Versi saat ini tidak berubah.",
    "openPast": "Buka",
    "savePast": "Unduh",
    "pastAll": "Tampilkan semua versi",
    "pastLoading": "Memuat…",
    "pastEmpty": "Belum ada versi sebelumnya.",
    "pastUnavailable": "Periksa koneksi internet dan buka kembali riwayat versi."
  },
  "vi": {
    "pastTitle": "Lịch sử phiên bản",
    "pastCurrent": "Phiên bản hiện tại",
    "pastHint": "Mở phiên bản cố định trong thẻ mới với cài đặt riêng hoặc tải tệp HTML. Phiên bản hiện tại không thay đổi.",
    "openPast": "Mở",
    "savePast": "Tải xuống",
    "pastAll": "Hiện tất cả phiên bản",
    "pastLoading": "Đang tải…",
    "pastEmpty": "Chưa có phiên bản cũ.",
    "pastUnavailable": "Kiểm tra kết nối rồi mở lại lịch sử phiên bản."
  },
  "th": {
    "pastTitle": "ประวัติเวอร์ชัน",
    "pastCurrent": "เวอร์ชันปัจจุบัน",
    "pastHint": "เปิดเวอร์ชันเก่าที่ไม่อัปเดตอัตโนมัติในแท็บใหม่โดยแยกการตั้งค่า หรือดาวน์โหลดไฟล์ HTML เวอร์ชันปัจจุบันจะไม่เปลี่ยนแปลง",
    "openPast": "เปิด",
    "savePast": "ดาวน์โหลด",
    "pastAll": "แสดงทุกเวอร์ชัน",
    "pastLoading": "กำลังโหลด…",
    "pastEmpty": "ไม่มีเวอร์ชันเก่าให้ใช้",
    "pastUnavailable": "ตรวจสอบการเชื่อมต่อแล้วเปิดประวัติเวอร์ชันอีกครั้ง"
  }
})) Object.assign(messages[code],labels);

// Public directory link in Help footer (R042).
for (const [code, labels] of Object.entries({
  "en": {
    "moreApps": "See more apps by TaiOne ↗",
    "moreAppsLabel": "See more apps by TaiOne (opens in a new tab)"
  },
  "zh-TW": {
    "moreApps": "查看 TaiOne 的其他應用程式 ↗",
    "moreAppsLabel": "查看 TaiOne 的其他應用程式（另開新分頁）"
  },
  "zh-CN": {
    "moreApps": "查看 TaiOne 的其他应用 ↗",
    "moreAppsLabel": "查看 TaiOne 的其他应用（在新标签页中打开）"
  },
  "ja": {
    "moreApps": "TaiOne のほかのアプリを見る ↗",
    "moreAppsLabel": "TaiOne のほかのアプリを見る（新しいタブで開きます）"
  },
  "ko": {
    "moreApps": "TaiOne의 다른 앱 보기 ↗",
    "moreAppsLabel": "TaiOne의 다른 앱 보기(새 탭에서 열림)"
  },
  "es": {
    "moreApps": "Ver más apps de TaiOne ↗",
    "moreAppsLabel": "Ver más apps de TaiOne (se abre en una pestaña nueva)"
  },
  "pt": {
    "moreApps": "Ver mais apps de TaiOne ↗",
    "moreAppsLabel": "Ver mais apps de TaiOne (abre em uma nova aba)"
  },
  "fr": {
    "moreApps": "Voir plus d’apps de TaiOne ↗",
    "moreAppsLabel": "Voir plus d’apps de TaiOne (s’ouvre dans un nouvel onglet)"
  },
  "de": {
    "moreApps": "Weitere Apps von TaiOne ansehen ↗",
    "moreAppsLabel": "Weitere Apps von TaiOne ansehen (öffnet in neuem Tab)"
  },
  "it": {
    "moreApps": "Vedi altre app di TaiOne ↗",
    "moreAppsLabel": "Vedi altre app di TaiOne (si apre in una nuova scheda)"
  },
  "ru": {
    "moreApps": "Другие приложения TaiOne ↗",
    "moreAppsLabel": "Другие приложения TaiOne (откроется в новой вкладке)"
  },
  "tr": {
    "moreApps": "TaiOne’ın diğer uygulamaları ↗",
    "moreAppsLabel": "TaiOne’ın diğer uygulamaları (yeni sekmede açılır)"
  },
  "ar": {
    "moreApps": "عرض تطبيقات TaiOne الأخرى ↗",
    "moreAppsLabel": "عرض تطبيقات TaiOne الأخرى (يفتح في علامة تبويب جديدة)"
  },
  "hi": {
    "moreApps": "TaiOne के अन्य ऐप देखें ↗",
    "moreAppsLabel": "TaiOne के अन्य ऐप देखें (नए टैब में खुलता है)"
  },
  "bn": {
    "moreApps": "TaiOne-এর অন্যান্য অ্যাপ দেখুন ↗",
    "moreAppsLabel": "TaiOne-এর অন্যান্য অ্যাপ দেখুন (নতুন ট্যাবে খুলবে)"
  },
  "id": {
    "moreApps": "Lihat aplikasi TaiOne lainnya ↗",
    "moreAppsLabel": "Lihat aplikasi TaiOne lainnya (terbuka di tab baru)"
  },
  "vi": {
    "moreApps": "Xem thêm ứng dụng của TaiOne ↗",
    "moreAppsLabel": "Xem thêm ứng dụng của TaiOne (mở trong tab mới)"
  },
  "th": {
    "moreApps": "ดูแอปอื่น ๆ ของ TaiOne ↗",
    "moreAppsLabel": "ดูแอปอื่น ๆ ของ TaiOne (เปิดในแท็บใหม่)"
  }
})) Object.assign(messages[code], labels);

// Share button in Help (R053) and segmented bold help copy (R034).
for (const [code, labels] of Object.entries({
  "en": {
    "share": "Share this timer",
    "shareCopied": "Link copied.",
    "shareManual": "Copy the link below to share.",
    "how": "Enter **130** for 1 min 30 sec, then press **Start**. Maximum **99:59**.\nStart at zero to **count up**. Press **Stop** after the alarm to recall the last countdown.",
    "details": "**Keep this page open.** Time is recalculated from the device clock, so clock changes can affect accuracy.\nThe browser cannot guarantee an audible alarm. For critical reminders, use the **system timer**."
  },
  "zh-TW": {
    "share": "分享計時器",
    "shareCopied": "已複製連結。",
    "shareManual": "請複製下方連結分享。",
    "how": "輸入 **130** 即為 1 分 30 秒，再按 **開始**；最長 **99 分 59 秒**。\n歸零後按 **開始** 可**正計時**；響鈴後按 **停止** 會帶回原設定。",
    "details": "**請保持網頁在前景。**計時依裝置時鐘校正，變更系統時間會影響準確度。\n瀏覽器無法保證一定能聽見鈴聲，重要提醒請使用**系統計時器**。"
  },
  "zh-CN": {
    "share": "分享计时器",
    "shareCopied": "已复制链接。",
    "shareManual": "请复制下方链接分享。",
    "how": "输入 **130** 即为 1 分 30 秒，再按 **开始**；最长 **99 分 59 秒**。\n从零按 **开始** 可**正计时**；响铃后按 **停止** 可恢复原设置。",
    "details": "**请保持网页在前台。**计时依据设备时钟校正，调整系统时间会影响准确度。\n浏览器无法保证能听到铃声，重要提醒请使用**系统计时器**。"
  },
  "ja": {
    "share": "このタイマーを共有",
    "shareCopied": "リンクをコピーしました。",
    "shareManual": "下のリンクをコピーして共有してください。",
    "how": "**130** で1分30秒を入力し、**開始**を押します。上限は **99分59秒** です。\nゼロから**開始**すると**カウントアップ**します。終了後に**停止**を押すと元の設定に戻ります。",
    "details": "**この画面を開いたままにしてください。**端末の時計で補正するため、時刻の変更で誤差が生じます。\nブラウザでは音が出る保証がないため、大切な用事には**端末のタイマー**をご利用ください。"
  },
  "ko": {
    "share": "타이머 공유",
    "shareCopied": "링크를 복사했습니다.",
    "shareManual": "아래 링크를 복사해 공유하세요.",
    "how": "**130**을 입력해 1분 30초를 맞춘 뒤 **시작**을 누르세요. 최대 **99분 59초**입니다.\n0에서 **시작**하면 **스톱워치**로 작동합니다. 종료 후 **정지**를 누르면 이전 설정이 복원됩니다.",
    "details": "**이 화면을 열어 두세요.** 기기 시계를 기준으로 계산하므로 시간을 바꾸면 오차가 생깁니다.\n브라우저는 알림음을 보장할 수 없으므로 중요한 알림에는 **기본 타이머**를 사용하세요."
  },
  "es": {
    "share": "Compartir este temporizador",
    "shareCopied": "Enlace copiado.",
    "shareManual": "Copia el siguiente enlace para compartir.",
    "how": "Teclea **130** para 1 min 30 s y pulsa **Iniciar**. Máximo **99:59**.\nDesde cero, el tiempo **cuenta hacia arriba**. Al **parar** la alarma se recupera el tiempo inicial.",
    "details": "**Mantén abierta esta página.** El cálculo usa el reloj del dispositivo y cambiar la hora afecta a la precisión.\nEl navegador no garantiza el sonido. Para avisos importantes usa el **temporizador del sistema**."
  },
  "pt": {
    "share": "Compartilhar este temporizador",
    "shareCopied": "Link copiado.",
    "shareManual": "Copie o link abaixo para compartilhar.",
    "how": "Digite **130** para 1 min 30 s e toque em **Iniciar**. Máximo de **99:59**.\nComece do zero para **contar para cima**. **Parar** o alarme recupera o tempo inicial.",
    "details": "**Mantenha esta página aberta.** O cálculo usa o relógio do aparelho e mudar a hora afeta a precisão.\nO navegador não garante o som. Para avisos importantes, use o **temporizador do sistema**."
  },
  "fr": {
    "share": "Partager ce minuteur",
    "shareCopied": "Lien copié.",
    "shareManual": "Copiez le lien ci-dessous pour partager.",
    "how": "Tapez **130** pour 1 min 30 s puis appuyez sur **Démarrer**. Maximum **99:59**.\nÀ zéro, le **chronomètre** démarre. **Arrêter** la sonnerie rappelle la durée initiale.",
    "details": "**Gardez cette page ouverte.** Le calcul utilise l’horloge de l’appareil et modifier l’heure fausse la mesure.\nLe navigateur ne garantit pas la sonnerie. Pour un rappel important, utilisez le **minuteur du système**."
  },
  "de": {
    "share": "Timer teilen",
    "shareCopied": "Link kopiert.",
    "shareManual": "Link unten zum Teilen kopieren.",
    "how": "**130** steht für 1 Min. 30 Sek., dann **Start** drücken. Maximum **99:59**.\nBei null startet die **Stoppuhr**. Nach dem Alarm ruft **Stopp** die letzte Dauer auf.",
    "details": "**Diese Seite geöffnet lassen.** Die Zeit wird mit der Geräteuhr berechnet; Änderungen der Uhrzeit verfälschen die Messung.\nDer Browser garantiert keinen Ton. Für wichtige Termine den **Systemtimer** verwenden."
  },
  "it": {
    "share": "Condividi questo timer",
    "shareCopied": "Link copiato.",
    "shareManual": "Copia il link qui sotto per condividere.",
    "how": "Digita **130** per 1 min 30 s e premi **Avvia**. Massimo **99:59**.\nParti da zero per usare il **cronometro**. **Fermando** la suoneria recuperi il tempo iniziale.",
    "details": "**Tieni aperta questa pagina.** Il calcolo usa l’orologio del dispositivo e cambiare l’ora altera la precisione.\nIl browser non garantisce il suono. Per avvisi importanti usa il **timer di sistema**."
  },
  "ru": {
    "share": "Поделиться таймером",
    "shareCopied": "Ссылка скопирована.",
    "shareManual": "Скопируйте ссылку ниже, чтобы поделиться.",
    "how": "Введите **130** для 1 мин 30 с и нажмите **Старт**. Максимум **99:59**.\nСтарт с нуля запускает **секундомер**. После сигнала **Стоп** вернёт исходное время.",
    "details": "**Не закрывайте страницу.** Отсчёт зависит от часов устройства; изменение времени влияет на точность.\nБраузер не гарантирует звук. Для важных напоминаний используйте **системный таймер**."
  },
  "tr": {
    "share": "Bu zamanlayıcıyı paylaş",
    "shareCopied": "Bağlantı kopyalandı.",
    "shareManual": "Paylaşmak için aşağıdaki bağlantıyı kopyalayın.",
    "how": "1 dk 30 sn için **130** girin ve **Başlat**’a basın. Üst sınır **99:59**.\nSıfırdan başlatınca **kronometre** çalışır. Alarmı **durdurunca** ilk süre geri gelir.",
    "details": "**Sayfayı açık tutun.** Süre cihaz saatine göre hesaplanır; saati değiştirmek doğruluğu etkiler.\nTarayıcı sesi garanti edemez. Önemli uyarılar için **sistem zamanlayıcısını** kullanın."
  },
  "ar": {
    "share": "مشاركة المؤقت",
    "shareCopied": "تم نسخ الرابط.",
    "shareManual": "انسخ الرابط أدناه للمشاركة.",
    "how": "أدخل **130** لدقيقة و30 ثانية ثم اضغط **بدء**. الحد الأقصى **99:59**.\nابدأ من الصفر **للعد التصاعدي**. **إيقاف** التنبيه يعيد المدة السابقة.",
    "details": "**أبقِ الصفحة مفتوحة.** يعتمد الحساب على ساعة الجهاز وتغييرها يؤثر على الدقة.\nلا يضمن المتصفح سماع التنبيه. استخدم **مؤقت الجهاز** للتذكيرات المهمة."
  },
  "hi": {
    "share": "यह टाइमर शेयर करें",
    "shareCopied": "लिंक कॉपी हो गया।",
    "shareManual": "शेयर करने के लिए नीचे दिया लिंक कॉपी करें।",
    "how": "1 मिनट 30 सेकंड के लिए **130** दर्ज करें और **शुरू** दबाएँ। अधिकतम **99:59**।\nशून्य से शुरू करने पर **स्टॉपवॉच** चलेगी। अलार्म **बंद** करने पर पिछला समय लौट आता है।",
    "details": "**पेज खुला रखें।** गणना डिवाइस की घड़ी से होती है और समय बदलने पर गिनती गलत हो सकती है।\nब्राउज़र में अलार्म बजने की गारंटी नहीं है। ज़रूरी अलार्म के लिए **फ़ोन का टाइमर** इस्तेमाल करें।"
  },
  "bn": {
    "share": "এই টাইমারটি শেয়ার করুন",
    "shareCopied": "লিঙ্ক কপি হয়েছে।",
    "shareManual": "শেয়ার করতে নিচের লিঙ্কটি কপি করুন।",
    "how": "১ মিনিট ৩০ সেকেন্ডের জন্য **130** লিখুন এবং **শুরু** চাপুন। সর্বোচ্চ **99:59**।\nশূন্য থেকে শুরু করলে **স্টপওয়াচ** চলবে। অ্যালার্ম **থামালে** আগের সময় ফিরে আসবে।",
    "details": "**পেজটি খোলা রাখুন।** হিসাব ডিভাইসের ঘড়ির ওপর নির্ভর করে; ঘড়ি বদলালে সময় ভুল হতে পারে।\nব্রাউজারে অ্যালার্ম বাজবেই এমন নিশ্চয়তা নেই। জরুরি কাজে **ফোনের টাইমার** ব্যবহার করুন।"
  },
  "id": {
    "share": "Bagikan pewaktu ini",
    "shareCopied": "Tautan disalin.",
    "shareManual": "Salin tautan di bawah untuk berbagi.",
    "how": "Masukkan **130** untuk 1 menit 30 detik lalu tekan **Mulai**. Maksimum **99:59**.\nMulai dari nol untuk **menghitung maju**. **Hentikan** alarm untuk memulihkan durasi awal.",
    "details": "**Biarkan halaman ini terbuka.** Waktu dihitung menurut jam perangkat; mengubah jam memengaruhi akurasi.\nBrowser tidak menjamin alarm berbunyi. Gunakan **timer sistem** untuk pengingat penting."
  },
  "vi": {
    "share": "Chia sẻ hẹn giờ này",
    "shareCopied": "Đã sao chép liên kết.",
    "shareManual": "Sao chép liên kết bên dưới để chia sẻ.",
    "how": "Nhập **130** cho 1 phút 30 giây rồi nhấn **Bắt đầu**. Tối đa **99:59**.\nBắt đầu từ 0 để **đếm lên**. **Dừng** chuông để lấy lại thời gian đã đặt.",
    "details": "**Hãy giữ trang này mở.** Thời gian được tính theo đồng hồ thiết bị; đổi giờ có thể làm sai kết quả.\nTrình duyệt không đảm bảo chuông sẽ reo. Hãy dùng **bộ hẹn giờ của máy** cho việc quan trọng."
  },
  "th": {
    "share": "แชร์ตัวจับเวลานี้",
    "shareCopied": "คัดลอกลิงก์แล้ว",
    "shareManual": "คัดลอกลิงก์ด้านล่างเพื่อแชร์",
    "how": "กด **130** เพื่อตั้งเวลา 1 นาที 30 วินาที แล้วกด **เริ่ม** สูงสุด **99:59**\nเริ่มจากศูนย์เพื่อ**นับขึ้น** เมื่อ**หยุด**เสียงเตือน เวลาที่ตั้งไว้จะกลับมา",
    "details": "**เปิดหน้านี้ค้างไว้** เวลาคำนวณจากนาฬิกาของอุปกรณ์ การปรับนาฬิกาอาจทำให้เวลาคลาดเคลื่อน\nเบราว์เซอร์ไม่รับประกันว่าเสียงจะดัง หากเป็นเรื่องสำคัญให้ใช้**ตัวจับเวลาของระบบ**"
  }
})) Object.assign(messages[code], labels);

// Recovery banner labels for unexpected runtime errors (18 languages).
for (const [code, labels] of Object.entries({
  "en": { "errorNotice": "Something went wrong.", "reloadApp": "Reload", "resetApp": "Reset settings" },
  "zh-TW": { "errorNotice": "發生未預期的錯誤。", "reloadApp": "重新載入", "resetApp": "重設設定" },
  "zh-CN": { "errorNotice": "发生未预期的错误。", "reloadApp": "重新加载", "resetApp": "重置设置" },
  "ja": { "errorNotice": "予期しないエラーが発生しました。", "reloadApp": "再読み込み", "resetApp": "設定をリセット" },
  "ko": { "errorNotice": "예기치 않은 오류가 발생했습니다.", "reloadApp": "새로고침", "resetApp": "설정 초기화" },
  "es": { "errorNotice": "Se ha producido un error inesperado.", "reloadApp": "Recargar", "resetApp": "Restablecer ajustes" },
  "pt": { "errorNotice": "Ocorreu um erro inesperado.", "reloadApp": "Recarregar", "resetApp": "Redefinir ajustes" },
  "fr": { "errorNotice": "Une erreur inattendue est survenue.", "reloadApp": "Recharger", "resetApp": "Réinitialiser" },
  "de": { "errorNotice": "Ein unerwarteter Fehler ist aufgetreten.", "reloadApp": "Neu laden", "resetApp": "Zurücksetzen" },
  "it": { "errorNotice": "Si è verificato un errore imprevisto.", "reloadApp": "Ricarica", "resetApp": "Ripristina impostazioni" },
  "ru": { "errorNotice": "Произошла непредвиденная ошибка.", "reloadApp": "Перезагрузить", "resetApp": "Сбросить настройки" },
  "tr": { "errorNotice": "Beklenmeyen bir hata oluştu.", "reloadApp": "Yeniden yükle", "resetApp": "Ayarları sıfırla" },
  "ar": { "errorNotice": "حدث خطأ غير متوقع.", "reloadApp": "إعادة التحميل", "resetApp": "إعادة ضبط الإعدادات" },
  "hi": { "errorNotice": "एक अप्रत्याशित त्रुटि हुई।", "reloadApp": "फिर से लोड करें", "resetApp": "सेटिंग्स रीसेट करें" },
  "bn": { "errorNotice": "একটি অপ্রত্যাশিত ত্রুটি হয়েছে।", "reloadApp": "রিলোড করুন", "resetApp": "সেটিংস রিসেট করুন" },
  "id": { "errorNotice": "Terjadi kesalahan tak terduga.", "reloadApp": "Muat ulang", "resetApp": "Reset pengaturan" },
  "vi": { "errorNotice": "Đã xảy ra lỗi ngoài ý muốn.", "reloadApp": "Tải lại", "resetApp": "Đặt lại cài đặt" },
  "th": { "errorNotice": "เกิดข้อผิดพลาดที่ไม่คาดคิด", "reloadApp": "โหลดใหม่", "resetApp": "รีเซ็ตการตั้งค่า" }
})) Object.assign(messages[code], labels);

// Collapsible maintenance section in Help and undo toast after clearing an active timer (18 languages).
for (const [code, labels] of Object.entries({
  "en": { "moreInfo": "Offline copy, updates & versions", "clearedNotice": "Timer cleared.", "undo": "Undo" },
  "zh-TW": { "moreInfo": "離線保存、更新與版本紀錄", "clearedNotice": "已清除計時。", "undo": "復原" },
  "zh-CN": { "moreInfo": "离线保存、更新与版本记录", "clearedNotice": "已清除计时。", "undo": "撤销" },
  "ja": { "moreInfo": "オフライン保存・更新・履歴", "clearedNotice": "タイマーをクリアしました。", "undo": "元に戻す" },
  "ko": { "moreInfo": "오프라인 저장, 업데이트 및 버전", "clearedNotice": "타이머를 초기화했습니다.", "undo": "되돌리기" },
  "es": { "moreInfo": "Copia sin conexión, actualizaciones y versiones", "clearedNotice": "Temporizador borrado.", "undo": "Deshacer" },
  "pt": { "moreInfo": "Cópia offline, atualizações e versões", "clearedNotice": "Temporizador limpo.", "undo": "Desfazer" },
  "fr": { "moreInfo": "Copie hors ligne, mises à jour et versions", "clearedNotice": "Minuteur effacé.", "undo": "Annuler" },
  "de": { "moreInfo": "Offline-Kopie, Updates & Versionen", "clearedNotice": "Timer gelöscht.", "undo": "Rückgängig" },
  "it": { "moreInfo": "Copia offline, aggiornamenti e versioni", "clearedNotice": "Timer azzerato.", "undo": "Annulla" },
  "ru": { "moreInfo": "Офлайн-копия, обновления и версии", "clearedNotice": "Таймер сброшен.", "undo": "Отменить" },
  "tr": { "moreInfo": "Çevrimdışı kopya, güncellemeler ve sürümler", "clearedNotice": "Zamanlayıcı temizlendi.", "undo": "Geri al" },
  "ar": { "moreInfo": "النسخة دون اتصال والتحديثات والإصدارات", "clearedNotice": "تم مسح المؤقت.", "undo": "تراجع" },
  "hi": { "moreInfo": "ऑफ़लाइन कॉपी, अपडेट और संस्करण", "clearedNotice": "टाइमर साफ़ हो गया।", "undo": "पूर्ववत करें" },
  "bn": { "moreInfo": "অফলাইন কপি, আপডেট ও সংস্করণ", "clearedNotice": "টাইমার মুছে ফেলা হয়েছে।", "undo": "পূর্বাবস্থায় ফেরান" },
  "id": { "moreInfo": "Salinan luring, pembaruan & versi", "clearedNotice": "Pewaktu dibersihkan.", "undo": "Urungkan" },
  "vi": { "moreInfo": "Bản ngoại tuyến, cập nhật & phiên bản", "clearedNotice": "Đã xóa hẹn giờ.", "undo": "Hoàn tác" },
  "th": { "moreInfo": "สำเนาออฟไลน์ อัปเดต และเวอร์ชัน", "clearedNotice": "ล้างตัวจับเวลาแล้ว", "undo": "เลิกทำ" }
})) Object.assign(messages[code], labels);
