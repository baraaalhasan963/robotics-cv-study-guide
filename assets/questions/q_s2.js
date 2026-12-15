window.Q_S2 = [
  {
    q: "عند عرض صورة رمادية مثل <code>data.coins()</code> عبر <code>plt.imshow(gray)</code> دون تحديد <code>cmap='gray'</code>، ماذا يحدث؟",
    options: [
      "تُعرض بالرمادي تلقائياً لأن المصفوفة ثنائية الأبعاد دون قنوات لونية",
      "تُعرض بألوان زائفة (Colormap افتراضي مثل Viridis)",
      "يرمي Matplotlib خطأ <code>MissingColormapError</code> عند استدعاء <code>show()</code>",
      "تتحول الصورة تلقائياً إلى ثنائية (أبيض وأسود فقط)"
    ],
    answer: 1,
    explain: "كما نبهت الجلسة: عند تحويل صورة لرمادية وعرضها، يجب تحديد <code>cmap='gray'</code> وإلا ستظهر بألوان Matplotlib الافتراضية."
  },
  {
    q: "ما هو السبب المفاهيمي الذي يجعل كواشف الحواف تنتج حوافاً كاذبة عند وجود ضجيج؟",
    options: [
      "لأن الضجيج يغيّر نوع المصفوفة تلقائياً من <code>float</code> إلى <code>uint8</code>",
      "لأن كواشف الحواف تحسب المتوسط الحسابي بدلاً من التدرج اللوني",
      "لأن الحافة تغيّر مفاجئ باللون، والضجيج تغيّر مفاجئ أيضاً",
      "لأن <code>random_noise</code> يضيف خطوطاً مستقيمة متصلة فقط"
    ],
    answer: 2,
    explain: "بالتعريف، الحافة هي انتقال مفاجئ في اللون بين بكسلين، لذا يلتقط كاشف الحواف نقاط الضجيج كحواف حقيقية."
  },
  {
    q: "بمقارنة <code>Sobel</code> و <code>Prewitt</code> و <code>Laplace</code> على صورة مشوشة، أي العبارات التالية دقيقة؟",
    options: [
      "<code>Sobel</code> مشتق ثانٍ أكثر حساسية للضجيج، بينما <code>Laplace</code> مشتق أول أسمك",
      "<code>Prewitt</code> أكثر حساسية للضجيج من <code>Laplace</code> لأنه يدمج المحورين",
      "جميعها مشتقات من الدرجة الأولى وتنتج نفس سماكة الحواف تماماً",
      "<code>Laplace</code> مشتق ثانٍ أكثر حساسية للضجيج وحوافه أنحف"
    ],
    answer: 3,
    explain: "<code>Sobel</code> و <code>Prewitt</code> يعتمدان على المشتق الأول (أقل حساسية وأسمك)، بينما <code>Laplace</code> مشتق ثانٍ (حساس جداً وحوافه أنحف)."
  },
  {
    q: "لماذا نضيف <code>.clip(0, 1)</code> بعد <code>filters.laplace(gray)</code> في كود الجلسة 2؟",
    options: [
      "لأن دالة <code>laplace</code> تحوّل الصورة إلى <code>uint8</code> تلقائياً",
      "لأن المشتق الثاني يولد قيماً سالبة وموجبة خارج <code>[0, 1]</code>",
      "لإزالة ضجيج <code>Salt &amp; Pepper</code> مباشرة من المصفوفة",
      "لتطبيق عتبة <code>Otsu</code> ضمنياً قبل عرض الصورة"
    ],
    answer: 1,
    explain: "ينتج عامل لابلاس قيماً سالبة عند أحد جانبي الحافة وموجبة عند الآخر، لذا نقوم بـ <code>.clip(0, 1)</code> قبل العرض."
  },
  {
    q: "عند استخدام <code>filters.gaussian(g_gray, sigma=2.5)</code> لإزالة الضجيج الغاوسي، ما النتيجة الملاحظة في الجلسة؟",
    options: [
      "تتسرب حبيبات ضجيج وتصبح الصورة أقل حدة",
      "يزيل الضجيج بنسبة 100% مع الحفاظ التام على حدة الحواف الدقيقة",
      "يحوّل الضجيج الغاوسي إلى ضجيج <code>Salt &amp; Pepper</code> نقطي",
      "يجعل الحواف أنحف وأكثر وضوحاً من الصورة الأصلية النظيفة"
    ],
    answer: 0,
    explain: "كما ورد في تفسير النتائج: تبقى بعض حبيبات الضجيج، وكلما زادت قوة المرشح قلت حدة الصورة الناتجة."
  },
  {
    q: "لماذا يتفوق مرشح <code>Median</code> على مرشح <code>Gaussian</code> في إزالة ضجيج <code>Salt &amp; Pepper</code>؟",
    options: [
      "لأن <code>Median</code> يطبق المشتق الثاني لإلغاء النقاط البيضاء فقط",
      "لأن <code>Gaussian</code> لا يعمل مطلقاً على الصور الرمادية ثنائية الأبعاد",
      "لأن <code>Median</code> يأخذ الوسيط ويتجاهل القيم المتطرفة (0 و 1)",
      "لأن <code>Median</code> يزيد من تباين البكسلات المتطرفة قبل حذفها"
    ],
    answer: 2,
    explain: "المتوسط الموزون في Gaussian يتأثر بقوة بالنقاط البيضاء والسوداء (0 و 1)، بينما الوسيط يرتب القيم ويستبعد الأطراف."
  },
  {
    q: "ما هو الأثر الجانبي السلبي عند تكبير نافذة مرشح <code>Median</code> من <code>[3,3]</code> إلى <code>[7,7]</code>؟",
    options: [
      "يزيل قدراً أكبر من الميزات والتفاصيل الدقيقة",
      "يزيد من حدة ضجيج <code>Salt &amp; Pepper</code> في الخلفية",
      "يحوّل الصورة تلقائياً إلى الفضاء اللوني <code>LAB</code>",
      "يقلل أبعاد الصورة الناتجة إلى السُبع تقريباً"
    ],
    answer: 0,
    explain: "رغم نجاح <code>Median</code> في إزالة <code>s&amp;p</code>، فإن تكبير النافذة يطمس ويزيل الكثير من ميزات الصورة (Features)."
  },
  {
    q: "في دالة <code>util.random_noise(gray, mode='gaussian', var=0.01, mean=0.05)</code>، ماذا يحدد المعاملان <code>var</code> و <code>mean</code>؟",
    options: [
      "نسبة البكسلات المتأثرة وحجم النواة المستخدمة",
      "تباين الضجيج ومتوسط الإزاحة اللونية",
      "الحد الأدنى والحد الأقصى لعتبة <code>Otsu</code> الثنائية",
      "نصف قطر القرص المورفولوجي واتصالية البكسلات"
    ],
    answer: 1,
    explain: "التوزيع الغاوسي يتحدد بالمتوسط <code>mean</code> والتباين <code>var</code>؛ زيادة <code>var</code> تزيد قوة الضجيج."
  },
  {
    q: "أي من الخيارات التالية صالحة لمعامل <code>mode</code> في دالة <code>util.random_noise</code> كما وردت في تعليقات الجلسة؟",
    options: [
      "<code>'sobel', 'prewitt', 'laplace', 'canny', 'otsu'</code>",
      "<code>'opening', 'closing', 'erosion', 'dilation'</code>",
      "<code>'gaussian', 'localvar', 'poisson', 'salt', 'pepper', 's&amp;p', 'speckle'</code>",
      "<code>'rgb', 'hsv', 'lab', 'bgr', 'gray'</code>"
    ],
    answer: 2,
    explain: "هذه هي الخيارات السبعة المذكورة نصاً في تعليق الخلية 3 من الجلسة 2."
  },
  {
    q: "كيف تعمل دالة <code>filters.sobel(gray)</code> داخلياً لحساب خريطة الحواف الكاملة؟",
    options: [
      "تطبق مرشح <code>Laplace</code> ثم مرشح <code>Median</code> متتاليين",
      "تحسب عتبة <code>Otsu</code> ثم تطبق <code>Opening</code> المورفولوجي",
      "تحول الصورة إلى مجال الترددات عبر <code>rfft</code> ثم تعكسها",
      "تطبق <code>sobel_h</code> و <code>sobel_v</code> ثم تدمجهما"
    ],
    answer: 3,
    explain: "تدمج <code>sobel</code> (وكذلك <code>prewitt</code>) استجابتي الاتجاه الأفقي والعمودي في قيمة مقدار التدرج."
  },
  {
    q: "في <code>sobel_desnp &gt; filters.threshold_otsu(sobel_desnp)</code>، ما نوع المصفوفة الناتجة؟",
    options: [
      "مصفوفة منطقية ثنائية (<code>bool</code>)",
      "مصفوفة <code>float64</code> تحتوي على قيم التدرج فوق العتبة فقط",
      "قيمة عددية واحدة تمثل عدد الكائنات المكتشفة في الصورة",
      "مصفوفة <code>uint8</code> ثلاثية القنوات صالحة للعرض الملون"
    ],
    answer: 0,
    explain: "عملية المقارنة <code>&gt;</code> تُنتج قناعاً ثنائياً (<code>bool</code>) يُمرر لاحقاً إلى <code>label</code> و <code>morphology</code>."
  },
  {
    q: "أي من الخوارزميات التالية ذُكرت في الجلسة لتجربتها كبدائل لـ <code>Otsu</code>؟",
    options: [
      "<code>slic</code> و <code>grabcut</code> و <code>watershed</code>",
      "<code>li</code> و <code>local</code> و <code>sauvola</code>",
      "<code>gabor</code> و <code>fourier</code> و <code>canny</code>",
      "<code>adam</code> و <code>relu</code> و <code>dropout</code>"
    ],
    answer: 1,
    explain: "في الخلية 14 من الجلسة 2 طُلب تجربة خوارزميات عتبة أخرى مثل <code>li</code> و <code>local</code> و <code>sauvola</code>."
  },
  {
    q: "في دالة <code>skimage.measure.label(binary, connectivity=...)</code> لصورة ثنائية الأبعاد، ما القيم الصحيحة للربط؟",
    options: [
      "<code>connectivity=4</code> تعني 4 جيران، و <code>connectivity=8</code> تعني 8 جيران",
      "<code>connectivity=1</code> تعني 8 جيران، و <code>connectivity=2</code> تعني 4 جيران",
      "<code>connectivity=1</code> تعني 4 جيران، و <code>connectivity=2</code> تعني 8 جيران",
      "<code>connectivity=0</code> تعني 4 جيران، و <code>connectivity=1</code> تعني 8 جيران"
    ],
    answer: 2,
    explain: "في <code>skimage</code> الرقم يمثل أقصى عدد إحداثيات متغيرة (1=متعامد 4 جيران، 2=مع الأقطار 8 جيران)."
  },
  {
    q: "عند الانتقال من <code>connectivity=1</code> إلى <code>connectivity=2</code> على نفس الصورة الثنائية، كيف يتغير عدد الكتل <code>label.max()</code> عادةً؟",
    options: [
      "يزداد دائماً إلى الضعف لأن كل بكسل قطري يُعد مرتين",
      "يبقى مساوياً لمساحة الصورة بالبكسلات دائماً",
      "ينخفض إلى الصفر تلقائياً إذا لم تُملأ الثقوب الداخلية",
      "يقل أو يثبت لأن البكسلات القطرية تندمج"
    ],
    answer: 3,
    explain: "الاتصالية 8 تسمح بربط البكسلات عبر الأقطار، مما يدمج أجزاءً كانت منفصلة في الاتصالية 4."
  },
  {
    q: "ما هو الخطأ الكامن في كتابة <code>x, y = prop.centroid</code> ثم <code>ax.plot(x, y, 'ro')</code>؟",
    options: [
      "سيرمي خطأً برمجياً لأن <code>prop.centroid</code> تعيد ثلاث قيم",
      "تظهر النقاط معكوسة لأن <code>centroid</code> يعيد <code>(y, x)</code>",
      "ستظهر النقاط خارج الصورة دائماً بقيم إحداثيات سالبة",
      "لا يوجد خطأ لأن NumPy و Matplotlib يستخدمان نفس الترتيب تماماً"
    ],
    answer: 1,
    explain: "مصفوفات الصور تُفهرس بـ <code>(row, col) = (y, x)</code>، بينما <code>ax.plot</code> تتوقع <code>(x, y)</code>."
  },
  {
    q: "كيف نطبع عدد الكائنات المكتشفة بعد استدعاء <code>lbl = label(binary)</code>؟",
    options: [
      "<code>lbl.max()</code>",
      "<code>len(lbl)</code>",
      "<code>lbl.sum()</code>",
      "<code>lbl.shape[0]</code>"
    ],
    answer: 0,
    explain: "بما أن الترقيم متسلسل من <code>1</code> إلى <code>N</code> (والخلفية <code>0</code>)، فإن أعلى قيمة <code>lbl.max()</code> تمثل عدد الكتل."
  },
  {
    q: "لماذا كانت نتيجة <code>mp.opening(threshold_gray_snp, mp.disk(3))</code> صورة سوداء فارغة تماماً؟",
    options: [
      "لأن <code>mp.disk(3)</code> عنصر بنائي فارغ يحتوي على أصفار فقط",
      "لأن العملات كانت مملوءة بالكامل فاختفت عند التوسيع الأول",
      "لأن الحواف أنحف من 3 بكسلات فأزالها التآكل الأول",
      "لأن دالة <code>opening</code> تقبل صوراً من نوع <code>float64</code> فقط"
    ],
    answer: 2,
    explain: "تبدأ <code>opening</code> بعملية التآكل <code>erosion</code>؛ وبما أن الحواف أرق من العنصر البنائي <code>disk(3)</code> لم يتبقَّ أي بكسل ليوسّعه الـ <code>dilation</code>."
  },
  {
    q: "ما الفرق الترتيبي والتطبيقي بين <code>mp.opening</code> و <code>mp.closing</code>؟",
    options: [
      "<code>opening</code> = تآكل ثم توسيع؛ <code>closing</code> = توسيع ثم تآكل",
      "<code>opening</code> = توسيع ثم تآكل؛ <code>closing</code> = تآكل ثم توسيع (تزيل النقاط)",
      "كلاهما يطبقان التآكل فقط لكن بأقطار مختلفة للعنصر البنائي",
      "<code>closing</code> تحذف الكائنات الأكبر من العنصر البنائي وتبقي الصغيرة"
    ],
    answer: 0,
    explain: "الفتح (Opening) ينظف الضجيج الخارجي الصغير، والغلق (Closing) يصل الانقطاعات ويسد الثقوب الصغيرة."
  },
  {
    q: "لماذا رفعنا <code>max_size</code> في <code>mp.remove_small_holes(img, connectivity=2, max_size=1024)</code> من القيمة الافتراضية <code>64</code>؟",
    options: [
      "لأن <code>max_size=64</code> تملأ الخلفية بأكملها وتجعل الصورة بيضاء بالكامل",
      "لأن القيمة الافتراضية 64 تعمل مع <code>connectivity=1</code> فقط وترمي خطأً",
      "لتكبير نصف قطر القرص في <code>mp.disk</code> تلقائياً إلى 1024",
      "لأن مساحة ثقوب العملات أكبر من 64 بكسل"
    ],
    answer: 3,
    explain: "تتحقق الدالة من مساحة كل ثقب؛ إذا تجاوزت 64 بكسل تتجاهله، لذا رفعناه إلى <code>1024</code> ليمتلئ داخل العملات."
  },
  {
    q: "ماذا يحدث لو مررنا <code>max_size=1000000</code> (قيمة ضخمة جداً) إلى <code>mp.remove_small_holes</code>؟",
    options: [
      "تتحول جميع النقاط البيضاء المعزولة في الخلفية إلى بكسلات سوداء",
      "يرفض <code>skimage</code> برمجياً أي قيمة أكبر من <code>1024</code> بكسل",
      "قد تُملأ فجوات كبيرة بين كائنات متلاصقة محاطة بحواف",
      "تتوقف الدالة تماماً عن ملء الثقوب الصغيرة داخل العملات"
    ],
    answer: 2,
    explain: "تملأ الدالة أي منطقة سوداء مغلقة مساحتها أقل من <code>max_size</code>، لذا المبالغة بالحد قد تدمج فراغات غير مقصودة."
  },
  {
    q: "ما الفرق بين الدالة <code>mp.remove_small_holes</code> والدالة <code>mp.remove_small_objects</code>؟",
    options: [
      "الأولى تحذف الكتل البيضاء الصغيرة، والثانية تملأ الثقوب السوداء",
      "الأولى تملأ الثقوب السوداء، والثانية تحذف الكتل البيضاء الصغيرة",
      "كلاهما يقومان بنفس الوظيفة تماماً لكن باتصالية مختلفة للبكسل",
      "الأولى مخصصة للصور الرمادية والثانية مخصصة للصور الملونة"
    ],
    answer: 1,
    explain: "<code>remove_small_holes</code> تحوّل الثقوب السوداء (False) إلى بيضاء (True)، والعكس في <code>remove_small_objects</code>."
  },
  {
    q: "أي نوع من العناصر البنائية استُخدم مع <code>filters.median</code> في الجلسة 2، وأيها استُخدم مع <code>opening/closing</code>؟",
    options: [
      "<code>mp.disk(3)</code> مع Median، و <code>mp.footprint_rectangle</code> مع Morphology",
      "<code>mp.diamond</code> مع كليهما لتوحيد الشكل الهندسي للنواة",
      "<code>footprint_rectangle</code> مع Median، و<code>disk</code> مع Morphology",
      "لا تحتاج <code>filters.median</code> إلى تمرير أي عنصر بنائي مطلقاً"
    ],
    answer: 2,
    explain: "في كود الجلسة استُخدمت نوافذ مستطيلة <code>[3,3], [5,5], [7,7]</code> مع Median، وأقراص <code>disk(1,3,5)</code> مع Opening/Closing."
  },
  {
    q: "في خط أنابيب الجلسة 2، ما الترتيب الصحيح للخطوات للوصول إلى عدّ الكائنات (BLOBs) بدقة؟",
    options: [
      "إزالة الضجيج ← الحواف ← Otsu ← ملء الثقوب ← Closing ← <code>label</code>",
      "كشف الحواف ← إزالة الضجيج ← <code>label</code> ← عتبة Otsu ← ملء الثقوب",
      "عتبة Otsu ← إزالة الضجيج ← Opening ← كشف الحواف ← <code>label</code>",
      "<code>label</code> ← ملء الثقوب ← كشف الحواف ← إزالة الضجيج"
    ],
    answer: 0,
    explain: "ننظف الضجيج أولاً حتى لا تظهر حواف كاذبة، ثم نكشف الحواف ونحولها لثنائية بـ Otsu، ثم نملأ الثقوب ونغلق الفجوات ثم نرقّم الكتل."
  },
  {
    q: "إذا كانت لدينا عملتان تتلامسان ببكسل واحد قطرياً فقط، ما نتيجة <code>label(..., connectivity=1)</code> مقابل <code>connectivity=2</code>؟",
    options: [
      "تدمجهما <code>connectivity=1</code> في كتلة واحدة، وتفصلهما <code>connectivity=2</code>",
      "تعدّهما كلتا الطريقتين ككتلة واحدة دائماً دون أي فرق",
      "ترفض كلتا الطريقتين البكسلات القطرية وتعتبرها خلفية صفرية",
      "تفصلهما <code>connectivity=1</code> وتدمجهما <code>connectivity=2</code>"
    ],
    answer: 3,
    explain: "التلامس القطري يُحسب اتصالاً فقط في 8-connectivity (<code>connectivity=2</code>)."
  },
  {
    q: "في الخلية 26 من الجلسة 2، ما الخطأ البرمجي الطفيف الذي وقع في كود العرض مقارنة بـ <code>regionprops(label_8)</code>؟",
    options: [
      "حُسبت الخصائص من <code>label_4</code> وعُرضت <code>label_8</code> في الرسم",
      "حُسبت الخصائص من <code>label_8</code> لكن عُرضت <code>label_4</code>",
      "نُسيت دالة <code>plt.show()</code> فلم يظهر الشكل في المخرجات",
      "مُررت <code>cmap='gray'</code> بدلاً من <code>nipy_spectral</code> في العرض"
    ],
    answer: 1,
    explain: "في الخلية 26 كتب الكود <code>props = regionprops(label_8)</code> ثم في السطر التالي <code>ax.imshow(label_4, cmap='nipy_spectral')</code>."
  }
];
