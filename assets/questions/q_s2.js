window.Q_S2 = [
  {
    q: "عند عرض صورة رمادية مثل <code>data.coins()</code> عبر <code>plt.imshow(gray)</code> دون تحديد <code>cmap='gray'</code>، ماذا يحدث؟",
    options: [
      "تُعرض الصورة بألوان زائفة (Colormap افتراضي مثل Viridis) وليس بالرمادي",
      "تُعرض بالرمادي تلقائياً لأن المصفوفة ثنائية الأبعاد",
      "يرمي Matplotlib خطأ <code>MissingColormapError</code>",
      "تتحول الصورة إلى ثنائية (أبيض وأسود فقط)"
    ],
    answer: 0,
    explain: "كما نبهت الجلسة: عند تحويل صورة لرمادية وعرضها، يجب تحديد <code>cmap='gray'</code> وإلا ستظهر بألوان Matplotlib الافتراضية."
  },
  {
    q: "ما هو السبب المفاهيمي الذي يجعل كواشف الحواف تنتج حوافاً كاذبة عند وجود ضجيج؟",
    options: [
      "لأن الحافة هي تغيّر مفاجئ في الشدة اللونية، والضجيج يمثل تغيّراً مفاجئاً أيضاً",
      "لأن الضجيج يغيّر نوع المصفوفة من <code>float</code> إلى <code>uint8</code>",
      "لأن كواشف الحواف تحسب المتوسط الحسابي بدلاً من التدرج",
      "لأن <code>random_noise</code> يضيف خطوطاً مستقيمة فقط"
    ],
    answer: 0,
    explain: "بالتعريف، الحافة هي انتقال مفاجئ في اللون بين بكسلين، لذا يلتقط كاشف الحواف نقاط الضجيج كحواف حقيقية."
  },
  {
    q: "بمقارنة <code>Sobel</code> و <code>Prewitt</code> و <code>Laplace</code> على صورة مشوشة، أي العبارات التالية دقيقة؟",
    options: [
      "<code>Laplace</code> مشتق ثانٍ أكثر حساسية للضجيج، لكنه ينتج حوافاً أنحف من <code>Sobel</code> و <code>Prewitt</code>",
      "<code>Sobel</code> مشتق ثانٍ أكثر حساسية للضجيج، بينما <code>Laplace</code> مشتق أول أسمك",
      "<code>Prewitt</code> أكثر حساسية للضجيج من <code>Laplace</code> لأنه يدمج المحورين",
      "جميعها مشتقات من الدرجة الأولى وتنتج نفس سماكة الحواف"
    ],
    answer: 0,
    explain: "<code>Sobel</code> و <code>Prewitt</code> يعتمدان على المشتق الأول (أقل حساسية وأسمك)، بينما <code>Laplace</code> مشتق ثانٍ (حساس جداً وحوافه أنحف)."
  },
  {
    q: "لماذا نضيف <code>.clip(0, 1)</code> بعد <code>filters.laplace(gray)</code> في كود الجلسة 2؟",
    options: [
      "لأن المشتق الثاني يولد قيماً سالبة وموجبة خارج المجال <code>[0, 1]</code>",
      "لأن دالة <code>laplace</code> تحوّل الصورة إلى <code>uint8</code> تلقائياً",
      "لإزالة ضجيج <code>Salt &amp; Pepper</code> مباشرة",
      "لتطبيق عتبة <code>Otsu</code> ضمنياً"
    ],
    answer: 0,
    explain: "ينتج عامل لابلاس قيماً سالبة عند أحد جانبي الحافة وموجبة عند الآخر، لذا نقوم بـ <code>.clip(0, 1)</code> قبل العرض."
  },
  {
    q: "عند استخدام <code>filters.gaussian(g_gray, sigma=2.5)</code> لإزالة الضجيج الغاوسي، ما النتيجة الملاحظة في الجلسة؟",
    options: [
      "لا يزيل الضجيج بالكامل (تتسرب حبيبات) وتصبح الصورة أكثر ضبابية وأقل حدة",
      "يزيل الضجيج بنسبة 100% مع الحفاظ التام على حدة الحواف",
      "يحوّل الضجيج الغاوسي إلى ضجيج <code>Salt &amp; Pepper</code>",
      "يجعل الحواف أنحف وأكثر وضوحاً من الصورة الأصلية"
    ],
    answer: 0,
    explain: "كما ورد في تفسير النتائج: تبقى بعض حبيبات الضجيج، وكلما زادت قوة المرشح قلت حدة الصورة الناتجة."
  },
  {
    q: "لماذا يتفوق مرشح <code>Median</code> على مرشح <code>Gaussian</code> في إزالة ضجيج <code>Salt &amp; Pepper</code>؟",
    options: [
      "لأن <code>Median</code> يأخذ القيمة الوسطى فيتجاهل القيم المتطرفة (0 و 1) دون خلطها بالجيران",
      "لأن <code>Median</code> يطبق المشتق الثاني لإلغاء النقاط البيضاء",
      "لأن <code>Gaussian</code> لا يعمل على الصور الرمادية",
      "لأن <code>Median</code> يزيد من تباين البكسلات المتطرفة"
    ],
    answer: 0,
    explain: "المتوسط الموزون في Gaussian يتأثر بقوة بالنقاط البيضاء والسوداء (0 و 1)، بينما الوسيط يرتب القيم ويستبعد الأطراف."
  },
  {
    q: "ما هو الأثر الجانبي السلبي عند تكبير نافذة مرشح <code>Median</code> من <code>[3,3]</code> إلى <code>[7,7]</code>؟",
    options: [
      "يزيل قدراً أكبر من الميزات والتفاصيل الدقيقة في الصورة",
      "يزيد من حدة ضجيج <code>Salt &amp; Pepper</code>",
      "يحوّل الصورة إلى فضاء <code>LAB</code>",
      "يقلل أبعاد الصورة إلى السُبع"
    ],
    answer: 0,
    explain: "رغم نجاح <code>Median</code> في إزالة <code>s&amp;p</code>، فإن تكبير النافذة يطمس ويزيل الكثير من ميزات الصورة (Features)."
  },
  {
    q: "في دالة <code>util.random_noise(gray, mode='gaussian', var=0.01, mean=0.05)</code>، ماذا يحدد المعاملان <code>var</code> و <code>mean</code>؟",
    options: [
      "تباين الضجيج (شدته) ومتوسط الإزاحة اللونية المضافة",
      "نسبة البكسلات المتأثرة وحجم النواة",
      "الحد الأدنى والحد الأقصى لعتبة <code>Otsu</code>",
      "نصف قطر القرص المورفولوجي واتصاليته"
    ],
    answer: 0,
    explain: "التوزيع الغاوسي يتحدد بالمتوسط <code>mean</code> والتباين <code>var</code>؛ زيادة <code>var</code> تزيد قوة الضجيج."
  },
  {
    q: "أي من الخيارات التالية صالحة لمعامل <code>mode</code> في دالة <code>util.random_noise</code> كما وردت في تعليقات الجلسة؟",
    options: [
      "<code>'gaussian', 'localvar', 'poisson', 'salt', 'pepper', 's&amp;p', 'speckle'</code>",
      "<code>'sobel', 'prewitt', 'laplace', 'canny', 'otsu'</code>",
      "<code>'opening', 'closing', 'erosion', 'dilation'</code>",
      "<code>'rgb', 'hsv', 'lab', 'bgr', 'gray'</code>"
    ],
    answer: 0,
    explain: "هذه هي الخيارات السبعة المذكورة نصاً في تعليق الخلية 3 من الجلسة 2."
  },
  {
    q: "كيف تعمل دالة <code>filters.sobel(gray)</code> داخلياً لحساب خريطة الحواف الكاملة؟",
    options: [
      "تطبق المرشح الأفقي <code>sobel_h</code> والعمودي <code>sobel_v</code> ثم تدمجهما معاً",
      "تطبق مرشح <code>Laplace</code> ثم مرشح <code>Median</code>",
      "تحسب عتبة <code>Otsu</code> ثم تطبق <code>Opening</code>",
      "تحول الصورة إلى الترددات عبر <code>rfft</code>"
    ],
    answer: 0,
    explain: "تدمج <code>sobel</code> (وكذلك <code>prewitt</code>) استجابتي الاتجاه الأفقي والعمودي في قيمة مقدار التدرج."
  },
  {
    q: "في <code>sobel_desnp &gt; filters.threshold_otsu(sobel_desnp)</code>، ما نوع المصفوفة الناتجة؟",
    options: [
      "مصفوفة منطقية ثنائية (<code>bool</code>: <code>True</code> للحواف و <code>False</code> للخلفية)",
      "مصفوفة <code>float64</code> تحتوي على قيم التدرج فوق العتبة",
      "قيمة عددية واحدة تمثل عدد الكائنات",
      "مصفوفة <code>uint8</code> ثلاثية القنوات"
    ],
    answer: 0,
    explain: "عملية المقارنة <code>&gt;</code> تُنتج قناعاً ثنائياً (<code>bool</code>) يُمرر لاحقاً إلى <code>label</code> و <code>morphology</code>."
  },
  {
    q: "أي من الخوارزميات التالية ذُكرت في الجلسة لتجربتها كبدائل محلية أو إنتروبية لـ <code>Otsu</code>؟",
    options: [
      "<code>li</code> و <code>local</code> و <code>sauvola</code>",
      "<code>slic</code> و <code>grabcut</code> و <code>watershed</code>",
      "<code>gabor</code> و <code>fourier</code> و <code>canny</code>",
      "<code>adam</code> و <code>relu</code> و <code>dropout</code>"
    ],
    answer: 0,
    explain: "في الخلية 14 من الجلسة 2 طُلب تجربة خوارزميات عتبة أخرى مثل <code>li</code> و <code>local</code> و <code>sauvola</code>."
  },
  {
    q: "في دالة <code>skimage.measure.label(binary, connectivity=...)</code> لصورة ثنائية الأبعاد، ما القيم الصحيحة للربط؟",
    options: [
      "<code>connectivity=1</code> تعني 4 جيران، و <code>connectivity=2</code> تعني 8 جيران",
      "<code>connectivity=4</code> تعني 4 جيران، و <code>connectivity=8</code> تعني 8 جيران",
      "<code>connectivity=1</code> تعني 8 جيران، و <code>connectivity=2</code> تعني 4 جيران",
      "<code>connectivity=0</code> تعني 4 جيران، و <code>connectivity=1</code> تعني 8 جيران"
    ],
    answer: 0,
    explain: "في <code>skimage</code> الرقم يمثل أقصى عدد إحداثيات متغيرة (1=متعامد 4 جيران، 2=مع الأقطار 8 جيران)."
  },
  {
    q: "عند الانتقال من <code>connectivity=1</code> إلى <code>connectivity=2</code> على نفس الصورة الثنائية، كيف يتغير عدد الكتل <code>label.max()</code> عادةً؟",
    options: [
      "يقل أو يبقى متساوياً لأن البكسلات المتلامسة قطرياً تندمج في كتلة واحدة",
      "يزداد دائماً إلى الضعف لأن كل بكسل يُعد مرتين",
      "يبقى مساوياً لمساحة الصورة دائماً",
      "ينخفض إلى الصفر إذا لم تُملأ الثقوب"
    ],
    answer: 0,
    explain: "الاتصالية 8 تسمح بربط البكسلات عبر الأقطار، مما يدمج أجزاءً كانت منفصلة في الاتصالية 4."
  },
  {
    q: "ما هو الخطأ الكامن في كتابة <code>x, y = prop.centroid</code> ثم <code>ax.plot(x, y, 'ro')</code>؟",
    options: [
      "ستظهر النقاط في مواقع معكوسة لأن <code>prop.centroid</code> تعيد <code>(y, x)</code> (الصف ثم العمود)",
      "سيرمي خطأً لأن <code>prop.centroid</code> تعيد ثلاث قيم",
      "ستظهر النقاط خارج الصورة دائماً بقيم سالبة",
      "لا يوجد خطأ لأن NumPy و Matplotlib يستخدمان نفس الترتيب"
    ],
    answer: 0,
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
      "لأن حواف العملات أنحف من 3 بكسلات فأزالها التآكل (Erosion) الأول بالكامل",
      "لأن <code>mp.disk(3)</code> عنصر بنائي فارغ من القيم",
      "لأن العملات كانت مملوءة بالكامل فاختفت بالتوسيع",
      "لأن <code>opening</code> تقبل صوراً <code>float64</code> فقط"
    ],
    answer: 0,
    explain: "تبدأ <code>opening</code> بعملية التآكل <code>erosion</code>؛ وبما أن الحواف أرق من العنصر البنائي <code>disk(3)</code> لم يتبقَّ أي بكسل ليوسّعه الـ <code>dilation</code>."
  },
  {
    q: "ما الفرق الترتيبي والتطبيقي بين <code>mp.opening</code> و <code>mp.closing</code>؟",
    options: [
      "<code>opening</code> = تآكل ثم توسيع (تزيل النقاط الصغيرة)؛ <code>closing</code> = توسيع ثم تآكل (تسد الفجوات)",
      "<code>opening</code> = توسيع ثم تآكل (تسد الفجوات)؛ <code>closing</code> = تآكل ثم توسيع (تزيل النقاط)",
      "كلاهما يطبقان التآكل فقط بأقطار مختلفة",
      "<code>closing</code> تحذف الكائنات الأكبر من العنصر البنائي"
    ],
    answer: 0,
    explain: "الفتح (Opening) ينظف الضجيج الخارجي الصغير، والغلق (Closing) يصل الانقطاعات ويسد الثقوب الصغيرة."
  },
  {
    q: "لماذا رفعنا <code>max_size</code> في <code>mp.remove_small_holes(img, connectivity=2, max_size=1024)</code> من القيمة الافتراضية <code>64</code>؟",
    options: [
      "لأن مساحة الثقوب داخل العملات أكبر من 64 بكسل ولن تُملأ بالقيمة الافتراضية",
      "لأن <code>max_size=64</code> تملأ الخلفية بأكملها وتجعل الصورة بيضاء",
      "لأن القيمة الافتراضية 64 تعمل مع <code>connectivity=1</code> فقط",
      "لتكبير نصف قطر القرص في <code>mp.disk</code> تلقائياً"
    ],
    answer: 0,
    explain: "تتحقق الدالة من مساحة كل ثقب؛ إذا تجاوزت 64 بكسل تتجاهله، لذا رفعناه إلى <code>1024</code> ليمتلئ داخل العملات."
  },
  {
    q: "ماذا يحدث لو مررنا <code>max_size=1000000</code> (قيمة ضخمة جداً) إلى <code>mp.remove_small_holes</code>؟",
    options: [
      "قد تُملأ فجوات كبيرة بين الكائنات المتلاصقة إذا كانت محاطة بحواف مغلقة",
      "تتحول جميع النقاط البيضاء المعزولة إلى سوداء",
      "يرفض <code>skimage</code> أي قيمة أكبر من 1024",
      "تتوقف الدالة عن ملء الثقوب الصغيرة"
    ],
    answer: 0,
    explain: "تملأ الدالة أي منطقة سوداء مغلقة مساحتها أقل من <code>max_size</code>، لذا المبالغة بالحد قد تدمج فراغات غير مقصودة."
  },
  {
    q: "ما الفرق بين الدالة <code>mp.remove_small_holes</code> والدالة <code>mp.remove_small_objects</code>؟",
    options: [
      "الأولى تملأ الثقوب السوداء داخل الكائنات، والثانية تحذف الكتل البيضاء الصغيرة المعزولة",
      "الأولى تحذف الكتل البيضاء الصغيرة، والثانية تملأ الثقوب السوداء",
      "كلاهما يقومان بنفس الوظيفة لكن باتصالية مختلفة",
      "الأولى للصور الرمادية والثانية للصور الملونة"
    ],
    answer: 0,
    explain: "<code>remove_small_holes</code> تحوّل الثقوب السوداء (False) إلى بيضاء (True)، والعكس في <code>remove_small_objects</code>."
  },
  {
    q: "أي نوع من العناصر البنائية استُخدم مع <code>filters.median</code> في الجلسة 2، وأيها استُخدم مع <code>opening/closing</code>؟",
    options: [
      "<code>mp.footprint_rectangle([3,3])</code> مع Median، و <code>mp.disk(1/3/5)</code> مع Morphology",
      "<code>mp.disk(3)</code> مع Median، و <code>mp.footprint_rectangle</code> مع Morphology",
      "<code>mp.diamond</code> مع كليهما",
      "لا تحتاج <code>filters.median</code> إلى أي عنصر بنائي"
    ],
    answer: 0,
    explain: "في كود الجلسة استُخدمت نوافذ مستطيلة <code>[3,3], [5,5], [7,7]</code> مع Median، وأقراص <code>disk(1,3,5)</code> مع Opening/Closing."
  },
  {
    q: "في خط أنابيب الجلسة 2، ما الترتيب الصحيح للخطوات للوصول إلى عدّ الكائنات (BLOBs) بدقة؟",
    options: [
      "إزالة الضجيج ← كشف الحواف ← عتبة Otsu ← ملء الثقوب ← Closing ← <code>label</code>",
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
      "تعدّهما <code>connectivity=1</code> ككتلتين منفصلتين، بينما تدمجهما <code>connectivity=2</code> في كتلة واحدة",
      "تدمجهما <code>connectivity=1</code> في كتلة واحدة، وتفصلهما <code>connectivity=2</code>",
      "تعدّهما كلتا الطريقتين ككتلة واحدة دائماً",
      "ترفض كلتا الطريقتين البكسلات القطرية"
    ],
    answer: 0,
    explain: "التلامس القطري يُحسب اتصالاً فقط في 8-connectivity (<code>connectivity=2</code>)."
  },
  {
    q: "في الخلية 26 من الجلسة 2، ما الخطأ البرمجي الطفيف الذي وقع في كود العرض مقارنة بـ <code>regionprops(label_8)</code>؟",
    options: [
      "حُسبت الخصائص من <code>label_8</code> لكن عُرضت مصفوفة <code>label_4</code> في <code>ax.imshow</code>",
      "حُسبت الخصائص من <code>label_4</code> وعُرضت <code>label_8</code>",
      "نُسيت دالة <code>plt.show()</code>",
      "مُررت <code>cmap='gray'</code> بدلاً من <code>nipy_spectral</code>"
    ],
    answer: 0,
    explain: "في الخلية 26 كتب الكود <code>props = regionprops(label_8)</code> ثم في السطر التالي <code>ax.imshow(label_4, cmap='nipy_spectral')</code>."
  }
];
