window.Q_S1 = [
  {
    q: "ما المخرَج الفعلي لـ <code>image.shape</code> و <code>image.dtype</code> عند استدعاء <code>data.astronaut()</code>؟",
    options: [
      "<code>(512, 512, 3)</code> من النوع <code>float64</code>",
      "<code>(512, 512, 3)</code> من النوع <code>uint8</code>",
      "<code>(3, 512, 512)</code> من النوع <code>uint8</code>",
      "<code>(512, 512, 4)</code> من النوع <code>float32</code>"
    ],
    answer: 1,
    explain: "تعيد <code>data.astronaut()</code> مصفوفة NumPy بأبعاد <code>(Height, Width, Channels) = (512, 512, 3)</code> ونوع بيانات صحيح 8-بت <code>uint8</code>."
  },
  {
    q: "إذا نفّذت <code>b = a</code> ثم عدّلت <code>b[:, :, 0] = 0</code> على مصفوفة NumPy، فماذا يحدث للمصفوفة <code>a</code>؟",
    options: [
      "تبقى <code>a</code> دون تغيير لأن NumPy ينسخ البيانات تلقائياً عند التعديل",
      "يرمي Python خطأ <code>ReadOnlyArrayError</code> ما لم تستخدم <code>np.copy</code>",
      "تتعدل القناة الحمراء في <code>a</code> أيضاً (نسخ بالمرجع)",
      "تتحول <code>a</code> إلى النوع <code>float64</code> تلقائياً لتجنب التداخل"
    ],
    answer: 2,
    explain: "لتوفير الذاكرة، ينسخ الإسناد المباشر في NumPy المرجع (Reference) فقط، لذا يجب استخدام <code>np.copy(a)</code> لفصل النسختين."
  },
  {
    q: "لديك بكسل بقيمة <code>0.9</code> في مصفوفة <code>float64</code> وأضفت إليه <code>0.5</code> دون استخدام <code>np.clip</code>؛ ماذا تصبح قيمته الرقمية؟",
    options: [
      "<code>1.0</code> لأن NumPy يقص القيم العشرية تلقائياً",
      "<code>0.4</code> بسبب التفاف البتات (Wrap-around)",
      "<code>255</code> لأن النوع يتحول إلى <code>uint8</code>",
      "<code>1.4</code> (قيمة خارج المجال المسموح <code>[0, 1]</code>)"
    ],
    answer: 3,
    explain: "المصفوفة العشرية لا تلتف ولا تُقص تلقائياً؛ تصبح <code>1.4</code> خارج <code>[0, 1]</code> مما يشوّه العرض عند <code>imshow</code>، لذا نستخدم <code>np.clip(..., 0, 1)</code>."
  },
  {
    q: "لماذا يفشل السطر <code>cv2.cvtColor(util.img_as_float(image), cv2.COLOR_RGB2HSV)</code> بينما ينجح مع <code>img_as_float32</code>؟",
    options: [
      "لأن <code>img_as_float</code> تحول القنوات إلى <code>BGR</code> تلقائياً وتكسر التحويل",
      "لأن <code>img_as_float</code> تُنتج <code>float64</code> و<code>cvtColor</code> تقبل حتى <code>float32</code>",
      "لأن <code>COLOR_RGB2HSV</code> مخصصة للصور الرمادية ذات القناة الواحدة فقط",
      "لأن <code>img_as_float</code> تُرجع قيماً سالبة بين <code>-100</code> و<code>100</code>"
    ],
    answer: 1,
    explain: "دالة <code>util.img_as_float</code> تحوّل الصورة إلى 64-bit float (double)، بينما <code>cv2.cvtColor</code> تدعم حتى 32-bit float (4 بايت) فقط."
  },
  {
    q: "هل تقبل جميع دوال OpenCV نوع <code>float64</code> أم أن المشكلة خاصة بدوال محددة مثل <code>cvtColor</code>؟",
    options: [
      "جميع دوال OpenCV ترفض <code>float64</code> وتقبل <code>uint8</code> فقط دون استثناء",
      "<code>cv2.GaussianBlur</code> تقبل <code>float64</code>، والمشكلة خاصة بـ <code>cvtColor</code>",
      "<code>cv2.GaussianBlur</code> ترفض <code>float64</code> أيضاً وتحتاج <code>float32</code> دائماً",
      "OpenCV تدعم <code>float64</code> في <code>cvtColor</code> فقط وترفضها في المرشحات"
    ],
    answer: 1,
    explain: "كما ورد في الجلسة: <code>cv2.GaussianBlur</code> تتعامل مع <code>image_flt</code> (وهي <code>float64</code>) بنجاح، بينما <code>cv2.cvtColor</code> تشترط حتى <code>float32</code>."
  },
  {
    q: "ماذا يحدث عند تعديل <code>image_hsv[:, :, 2]</code> ثم عرض <code>image_hsv</code> مباشرة بـ <code>plt.imshow</code> دون <code>hsv2rgb</code>؟",
    options: [
      "تعرض Matplotlib الصورة بشكل صحيح لأنها تكتشف HSV تلقائياً",
      "يرمي Matplotlib خطأ <code>UnsupportedColorSpaceError</code> فوراً عند العرض",
      "تظهر الألوان مشوهة لأن Matplotlib يفسرها كـ <code>RGB</code>",
      "تظهر الصورة رمادية تماماً لأن القناة الثالثة تصبح قناة ألفا للشفافية"
    ],
    answer: 2,
    explain: "تتوقع <code>plt.imshow</code> صوراً بنظام <code>RGB</code> أو <code>RGBA</code> فقط، لذا يجب التحويل بـ <code>color.hsv2rgb</code> قبل العرض."
  },
  {
    q: "ماذا يفعل السطر <code>image_hsv[64:384, 64:384, 1] = np.clip(image_hsv[64:384, 64:384, 1] - 0.9, 0, 1)</code>؟",
    options: [
      "يخفض الإشباع اللوني داخل المربع فيقترب من الرمادي",
      "يخفض السطوع داخل مربع مركزي فيصبح أسود داكناً تماماً",
      "يغيّر صبغة اللون (Hue) داخل المربع إلى اللون الأخضر",
      "يقتطع الصورة لتصبح أبعادها الجديدة <code>320×320</code> بكسل"
    ],
    answer: 0,
    explain: "الفهرس <code>1</code> في HSV هو الإشباع <code>Saturation</code>؛ إنقاصه بمقدار <code>0.9</code> داخل المستطيل <code>[64:384, 64:384]</code> يجعل الألوان باهتة/رمادية."
  },
  {
    q: "في فضاء <code>LAB</code>، ما هو المجال الصحيح الذي استُخدم في <code>np.clip</code> عند تعديل قنواته؟",
    options: [
      "من <code>0</code> إلى <code>1</code>",
      "من <code>0</code> إلى <code>255</code>",
      "من <code>-100</code> إلى <code>100</code>",
      "من <code>-1.0</code> إلى <code>1.0</code>"
    ],
    answer: 2,
    explain: "القناة <code>L</code> وقنوات اللون <code>A, B</code> في LAB تمتد ضمن المجال <code>[-100, 100)</code> كما ورد في الجلسة، وليس <code>[0, 1]</code>."
  },
  {
    q: "ماذا يحدث للصورة عند زيادة القناة <code>image_lab[:, :, 1]</code> بمقدار <code>+56</code> ثم التحويل بـ <code>lab2rgb</code>؟",
    options: [
      "تميل الصورة كلياً نحو اللون الأصفر / البرتقالي",
      "تميل الصورة كلياً نحو اللون الأحمر / الأرجواني",
      "تزداد إضاءة الصورة فقط دون أي تغيّر في الألوان",
      "تميل الصورة كلياً نحو اللون الأزرق السماوي الداكن"
    ],
    answer: 1,
    explain: "في <code>LAB</code>: المحور <code>A</code> (index 1) يمتد من الأخضر (سالب) إلى الأحمر/الأرجواني (موجب)، أما المحور <code>B</code> (index 2) فمن الأزرق للأصفر."
  },
  {
    q: "ماذا يحدث للصورة عند زيادة القناة <code>image_lab[:, :, 2]</code> بمقدار <code>+56</code>؟",
    options: [
      "تميل الصورة كلياً نحو اللون الأحمر الداكن",
      "تميل الصورة كلياً نحو اللون الأخضر الفاتح",
      "ينخفض تباين الإضاءة في الصورة بالكامل",
      "تميل الصورة كلياً نحو اللون الأصفر"
    ],
    answer: 3,
    explain: "القناة الثالثة (index 2) هي المحور <code>B</code>؛ القيم الموجبة تدفع نحو الأصفر والسالبة نحو الأزرق."
  },
  {
    q: "عند قراءة صورة ملونة بـ <code>cv2.imread</code> وعرضها مباشرة بـ <code>plt.imshow</code> دون تحويل، لماذا تبدو الوجوه زرقاء؟",
    options: [
      "لأن OpenCV تقرأ بترتيب <code>BGR</code> وMatplotlib يعرض كـ <code>RGB</code>",
      "لأن OpenCV تقرأ الصورة بنظام <code>LAB</code> افتراضياً عند استخدام <code>imread</code>",
      "لأن OpenCV تضرب القناة الزرقاء في <code>255</code> بينما تترك الباقي عشرياً",
      "لأن Matplotlib يعكس ترتيب القنوات اللونية تلقائياً مع صور <code>uint8</code>"
    ],
    answer: 0,
    explain: "تقرأ <code>cv2.imread</code> القناة <code>0</code> كأزرق والقناة <code>2</code> كأحمر (<code>BGR</code>)، فيعكس <code>plt.imshow</code> الأحمر والأزرق."
  },
  {
    q: "ما السبب المذكور في الجلسة لوجود خوارزمية مثل <code>SIFT</code> في <code>opencv-contrib-python</code> وعدم وجودها في <code>scikit-image</code>؟",
    options: [
      "عدم دعم <code>scikit-image</code> لمصفوفات NumPy متعددة الأبعاد",
      "أسباب قانونية (براءات الاختراع)",
      "بطء لغة Python في تنفيذ الخوارزمية دون واجهة C++",
      "اعتماد <code>SIFT</code> على بطاقات GPU وذاكرة CUDA فقط"
    ],
    answer: 1,
    explain: "ذكرت الجلسة نصاً أنه لأسباب قانونية لم تُدرج بعض المفاهيم مثل <code>SIFT</code> في <code>scikit-image</code> بل في <code>opencv-contrib-python</code>."
  },
  {
    q: "ما الفرق العملي عند استدعاء <code>cv2.GaussianBlur(img, (0, 0), 1.8)</code> مقارنة بـ <code>cv2.GaussianBlur(img, (5, 5), 1.8)</code>؟",
    options: [
      "الأولى تلغي التنعيم وتُرجع الصورة الأصلية تماماً دون تغيير",
      "الأولى تطبّق فلتر <code>Median</code> بدلاً من فلتر <code>Gaussian</code>",
      "الأولى تحسب حجم النواة تلقائياً من <code>sigma</code>",
      "الأولى ترفع استثناء <code>ZeroKernelSizeError</code> عند التنفيذ"
    ],
    answer: 2,
    explain: "تمرير <code>(0, 0)</code> كحجم نواة يطلب من OpenCV حساب حجم النواة تلقائياً اعتماداً على قيمة <code>sigma</code>."
  },
  {
    q: "ما الميزة التي يتيحها السطر <code>cv2.GaussianBlur(img, (5, 7), sigmaX=1.8, sigmaY=2.8)</code>؟",
    options: [
      "تطبيق التنعيم على قناة واحدة فقط من الصورة الملونة ثلاثية الأبعاد",
      "تحويل الصورة تلقائياً من <code>RGB</code> إلى <code>HSV</code> أثناء التنعيم",
      "استخدام نواة ثنائية الأبعاد ذات قيم سالبة لكشف الحواف الحادة",
      "تحديد نواة مستطيلة و<code>sigma</code> مستقل لكل محور"
    ],
    answer: 3,
    explain: "تسمح OpenCV بتحديد أبعاد نواة غير متساوية <code>(5, 7)</code> وقيمتي <code>sigmaX</code> و <code>sigmaY</code> مستقلتين."
  },
  {
    q: "لماذا يُفضّل حساب ورسم الـ <code>Histogram</code> على صور من النوع <code>uint8</code> بدلاً من <code>float</code>؟",
    options: [
      "لأن <code>cv2.calcHist</code> و <code>exposure.histogram</code> ترفضان نوع <code>float</code> برمجياً",
      "لأن <code>float</code> يتطلب تحديد الـ Bins يدوياً",
      "لأن الـ Histogram على <code>float</code> يحذف القناة الخضراء من الحساب",
      "لأن <code>uint8</code> يعطي قيماً سالبة تساعد في تطبيع المخطط البياني"
    ],
    answer: 1,
    explain: "في الفضاء الصحيح <code>uint8</code> المستويات محددة بـ 256 قيمة [0..255]، أما في <code>float</code> فيلزم تحديد عدد الـ Bins."
  },
  {
    q: "ماذا تعيد دالة <code>exposure.histogram(image[:, :, i])</code> في <code>scikit-image</code>؟",
    options: [
      "ثنائية <code>(hist, bin_centers)</code> لقناة واحدة فقط",
      "مصفوفة <code>(3, 256)</code> لجميع القنوات الثلاث دفعة واحدة",
      "مصفوفة <code>(256, 1)</code> بدون مراكز الصناديق",
      "قيمة عددية مفردة تمثل متوسط القناة"
    ],
    answer: 0,
    explain: "تقبل <code>exposure.histogram</code> مصفوفة 2D (قناة واحدة) وتعيد زوجاً <code>(counts, bin_centers)</code>."
  },
  {
    q: "إذا مررت مصفوفة RGB كاملة <code>image</code> (ثلاثية الأبعاد) إلى <code>exposure.histogram(image)</code>، ماذا يحدث؟",
    options: [
      "تحسب تلقائياً مصفوفة <code>(3, 256)</code> لكل قناة على حدة دون حلقة",
      "تحوّل الصورة إلى HSV تلقائياً ثم تحسب الـ Histogram لقناة السطوع",
      "تدمج كل القيم في مخطط واحد",
      "ترفع خطأً برمجياً لأنها لا تقبل سوى مصفوفات أحادية البعد"
    ],
    answer: 2,
    explain: "لذلك في كود الجلسة نفّذنا حلقة <code>for i in range(3)</code> ومررنا <code>image[:, :, i]</code> لحساب كل قناة بشكل مستقل."
  },
  {
    q: "في دالة <code>cv2.calcHist([image], [i], None, [256], [0, 256])</code>، ما هي أبعاد المصفوفة المُرجعة وما دور المعامل الثالث؟",
    options: [
      "الأبعاد <code>(256, 1)</code> والمعامل الثالث هو القناع <code>mask</code>",
      "الأبعاد <code>(256,)</code> والمعامل الثالث هو نوع البيانات",
      "الأبعاد <code>(3, 256)</code> والمعامل الثالث هو عدد الـ Bins",
      "الأبعاد <code>(1, 256)</code> والمعامل الثالث هو نطاق القيم"
    ],
    answer: 0,
    explain: "تُرجع <code>calcHist</code> مصفوفة عمودية <code>(256, 1)</code>، والمعاملات الخمسة هي: الصور، القنوات، القناع (<code>None</code> للكل)، الـ Bins، والنطاق."
  },
  {
    q: "ما المشكلة إذا حاولت تخزين خرج <code>cv2.calcHist(...)</code> في <code>hist_cv[i]</code> في إصدارات NumPy الحديثة دون <code>.ravel()</code>؟",
    options: [
      "تغيّر ترتيب القنوات تلقائياً من RGB إلى BGR عند التخزين",
      "تحوّل القيم العشرية إلى أرقام سالبة غير صالحة للرسم",
      "امتلاء مصفوفة الـ Histogram بالأصفار فقط دون أي عدّ",
      "عدم تطابق الشكل: <code>(256, 1)</code> مقابل <code>(256,)</code>"
    ],
    answer: 3,
    explain: "<code>calcHist</code> تعيد <code>(256, 1)</code>، وتسطيحها بـ <code>.ravel()</code> يجعلها <code>(256,)</code> لتطابق صفوف <code>hist_cv</code>."
  },
  {
    q: "في Python، لماذا كُتب في كود الجلسة <code>plt.imshow(image)</code> بدلاً من <code>io.imshow(image)</code>؟",
    options: [
      "لأن <code>io.imshow</code> تدعم الصور الرمادية ثنائية الأبعاد فقط",
      "لأن <code>io.imshow</code> مهملة (deprecated)",
      "لأن <code>io.imshow</code> تحفظ الصورة على القرص بدلاً من عرضها على الشاشة",
      "لأن <code>io.imshow</code> لا تدعم مصفوفات NumPy من نوع <code>uint8</code>"
    ],
    answer: 1,
    explain: "ذكرت التعليقات في الخلية 5 من الجلسة 1 أن <code>io.imshow</code> مهملة (deprecated) لذا نعتمد على <code>plt.imshow</code>."
  },
  {
    q: "ما هو خرج التقطيع <code>image[10:20, 30:50, :]</code> على صورة أبعادها <code>(512, 512, 3)</code>؟",
    options: [
      "مصفوفة بأبعاد <code>(10, 20, 3)</code>",
      "مصفوفة بأبعاد <code>(11, 21, 3)</code>",
      "مصفوفة بأبعاد <code>(20, 50, 3)</code>",
      "مصفوفة بأبعاد <code>(10, 20)</code>"
    ],
    answer: 0,
    explain: "التقطيع <code>a:b</code> يشمل <code>a</code> ويستبعد <code>b</code>، لذا الطول هو <code>b - a</code>: أي <code>20-10=10</code> صفاً و<code>50-30=20</code> عموداً مع القنوات الـ 3."
  },
  {
    q: "أيٌّ مما يلي يُعد فرقاً حقيقياً بين <code>cv2.equalizeHist</code> و <code>cv2.createCLAHE</code> في تعديل الـ Histogram؟",
    options: [
      "الأولى تعمل على الصور الملونة RGB مباشرة، بينما CLAHE للرمادية فقط",
      "الأولى تحذف الضجيج قبل التعديل، بينما CLAHE تضيف ضجيجاً غاوسياً",
      "الأولى تطبّق التعديل عالمياً، وCLAHE محلياً مع حد قص",
      "الأولى تتطلب نوع <code>float64</code>، بينما CLAHE تتطلب نوع <code>float32</code>"
    ],
    answer: 2,
    explain: "<code>equalizeHist</code> تعدّل التباين عالمياً فقد تحرق مناطق الإضاءة، أما <code>CLAHE</code> فتقسم الصورة لـ tiles مع <code>clipLimit</code>."
  },
  {
    q: "ما نوع القيم في <code>image_flt</code> الناتجة عن <code>util.img_as_float(data.astronaut())</code>؟",
    options: [
      "<code>float32</code> في المجال <code>[0.0, 1.0]</code>",
      "<code>float64</code> في المجال <code>[0.0, 255.0]</code>",
      "<code>uint8</code> في المجال <code>[0, 1]</code>",
      "<code>float64</code> في المجال <code>[0.0, 1.0]</code>"
    ],
    answer: 3,
    explain: "تحول <code>util.img_as_float</code> الصورة من <code>uint8</code> [0,255] إلى <code>float64</code> [0.0, 1.0]."
  },
  {
    q: "ما الدالة التي تحوّل صورة <code>RGB</code> إلى <code>Grayscale</code> في <code>OpenCV</code> مقابل <code>scikit-image</code>؟",
    options: [
      "<code>cv2.rgb2gray(img)</code> مقابل <code>color.cvtColor(img)</code>",
      "<code>cv2.cvtColor(img, cv2.COLOR_RGB2GRAY)</code> مقابل <code>color.rgb2gray(img)</code>",
      "<code>cv2.toGray(img)</code> مقابل <code>filters.gray(img)</code>",
      "<code>cv2.cvtColor(img, cv2.GRAY)</code> مقابل <code>util.img_as_gray(img)</code>"
    ],
    answer: 1,
    explain: "تستخدم OpenCV دالة <code>cvtColor</code> مع ثابت التحويل، بينما توفر <code>skimage.color</code> دالة <code>rgb2gray</code>."
  },
  {
    q: "أي من العبارات التالية تصف بدقة العلاقة بين <code>scikit-image</code> و <code>OpenCV</code> في الجلسة 1؟",
    options: [
      "كل مكتبة تستخدم بنية بيانات مستقلة لا تقبل مصفوفات NumPy المشتركة بينهما",
      "<code>scikit-image</code> أسرع وتدعم معاملات أكثر تعقيداً من <code>OpenCV</code> في جميع المرشحات",
      "تشتركان بتمثيل <code>NumPy</code> وتختلفان بترتيب القنوات والأنواع",
      "<code>OpenCV</code> لا تدعم قراءة أو كتابة الصور بدون تثبيت <code>scikit-image</code> في البيئة أولاً"
    ],
    answer: 2,
    explain: "تعتمد المكتبتان على <code>NumPy</code> كتمثيل مشترك، لكن تختلفان في <code>RGB/BGR</code>، ودعم <code>float64</code> في <code>cvtColor</code>، وتفاصيل المرشحات."
  }
];
