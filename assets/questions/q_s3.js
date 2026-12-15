window.Q_S3 = [
  {
    q: "ما هو المدخل والمخرج الفعلي لدالة <code>skimage.segmentation.active_contour</code>؟",
    options: [
      "تأخذ قناعاً ثنائياً (<code>bool</code>) وتُعيد صورة مقسّمة ثنائية بنفس أبعاد الصورة",
      "تأخذ إحداثيات <code>(N, 2)</code> وتُعيد إحداثيات خط التقسيم <code>(N, 2)</code>",
      "تأخذ صورة ملونة وتُعيد خريطة <code>labels</code> بأرقام الكائنات المنفصلة",
      "تأخذ مستطيل <code>rect</code> رباعي الأبعاد وتُعيد قناعاً بقيم <code>0,1,2,3</code>"
    ],
    answer: 1,
    explain: "بعكس MATLAB، تعتمد <code>scikit-image</code> على تمرير إحداثيات النقاط الابتدائية وإرجاع إحداثيات المحيط النهائي، لذا نستخدم <code>polygon2mask</code>."
  },
  {
    q: "لماذا نستخدم <code>polygon2mask(image.shape, image_ac_d)</code> بعد <code>active_contour</code>؟",
    options: [
      "لتنعيم حواف الصورة قبل تشغيل خوارزمية <code>active_contour</code>",
      "لتوليد النقاط الدائرية حول العملة تلقائياً دون معادلات مثلثية",
      "لتحويل إحداثيات المحيط النهائي إلى قناع ثنائي للعرض",
      "لحساب معاملات <code>alpha</code> و <code>beta</code> المثلى تلقائياً"
    ],
    answer: 2,
    explain: "خرج <code>active_contour</code> هو إحداثيات نقاط، فتقوم <code>polygon2mask</code> بملء المضلع كقناع ثنائي."
  },
  {
    q: "في كود <code>Active Contours</code>، لماذا كتبنا <code>axis[1].plot(image_ac_d[:, 1], image_ac_d[:, 0])</code> بهذا الترتيب؟",
    options: [
      "لأن العمود <code>0</code> يمثل اللون والعمود <code>1</code> يمثل درجة الشفافية",
      "لأن الصورة في <code>scikit-image</code> مدورة 90 درجة عن الافتراضي",
      "لقلب القناع من أفقي إلى عمودي فقط لتسهيل القراءة",
      "لأن الخرج <code>(row, col)</code> و<code>plot</code> تتوقع <code>(x, y)</code>"
    ],
    answer: 3,
    explain: "العمود <code>1</code> هو الإحداثي الأفقي <code>x</code> (col)، والعمود <code>0</code> هو الإحداثي العمودي <code>y</code> (row)."
  },
  {
    q: "في <code>active_contour(image, mask, alpha=1.3, beta=0.3)</code>، ماذا يمثل المعاملان <code>alpha</code> و <code>beta</code>؟",
    options: [
      "<code>alpha</code> يتحكم بالشد (المرونة) و<code>beta</code> بالصلابة",
      "<code>alpha</code> يحدد عدد الـ Superpixels و <code>beta</code> يحدد حجم القرص البنائي",
      "<code>alpha</code> يحدد عتبة Otsu و <code>beta</code> يحدد قوة مرشح Gaussian",
      "<code>alpha</code> يتحكم بزاوية غابور و <code>beta</code> بالتردد المكاني للموجة"
    ],
    answer: 0,
    explain: "زيادة <code>alpha</code> تزيد طاقة الشد فينكمش المحيط أسرع، وزيادة <code>beta</code> تزيد الصلابة فتمنع الانحناءات الحادة."
  },
  {
    q: "كيف بنينا القناع الدائري حول عملة واحدة في <code>Active Contours</code> (الخلية 8)؟",
    options: [
      "باستخدام <code>draw.disk((125, 205), 25)</code> ثم تمريره مباشرة لـ <code>active_contour</code>",
      "بحساب <code>sin/cos</code> للزوايا ثم <code>np.array([r, c]).T</code>",
      "باستخدام <code>cv2.rectangle</code> وتمريره كقناع ثنائي مملوء",
      "باستخدام <code>slic</code> مع <code>n_segments=1</code> لعزل العملة"
    ],
    answer: 1,
    explain: "بما أن <code>active_contour</code> تتطلب مصفوفة نقاط <code>(N, 2)</code>، تم توليد 400 نقطة على محيط الدائرة بالمعادلات البارامترية."
  },
  {
    q: "لماذا أعطى <code>watershed(laplace(image), markers=markers)</code> تقسيماً سيئاً ومقطعاً مقارنة بـ <code>Sobel</code>؟",
    options: [
      "لأن <code>watershed</code> لا تقبل إلا قيماً موجبة و<code>Sobel</code> موجبة بينما <code>Laplace</code> أصفار",
      "لأن <code>Laplace</code> تحوّل الصورة إلى <code>uint8</code> تلقائياً قبل التنفيذ",
      "لحساسية Laplace للضجيج وفقدان الاتجاهية (Over-segmentation)",
      "لأن مصفوفة <code>markers</code> في <code>watershed</code> لا تعمل مع المشتق الثاني"
    ],
    answer: 2,
    explain: "يضخم المشتق الثاني الضجيج في كل الاتجاهات معاً ويخلق تقاطعات صفرية وقيعاناً محلية كثيرة تؤدي إلى <code>Over-segmentation</code>."
  },
  {
    q: "ما هو السبب الرياضي المذكور في الجلسة لـ 'فقدان الاتجاهية' في عامل <code>Laplace</code> مقارنة بـ <code>Sobel</code>؟",
    options: [
      "يعمل <code>Laplace</code> على المحور الأفقي فقط ويهمل التدرج العمودي",
      "يحسب <code>Laplace</code> الزاوية <code>theta</code> فقط دون حساب المقدار",
      "يعتمد <code>Laplace</code> على الفضاء اللوني <code>LAB</code> دون الصور الرمادية",
      "يعمل في كل الاتجاهات معاً (<code>d²/dx² + d²/dy²</code>)"
    ],
    answer: 3,
    explain: "<code>Sobel</code> تدرج اتجاهي من الدرجة الأولى يلتقط الانحدارات بسلاسة، بينما <code>Laplace</code> يجمع المشتقات الثانية في كل الاتجاهات."
  },
  {
    q: "كيف حسّنّا نتيجة <code>Watershed</code> باستخدام <code>Laplace</code> في الخلية 13 من الجلسة 3؟",
    options: [
      "بتطبيق <code>LoG</code>: <code>gaussian</code> أولاً ثم <code>laplace</code>",
      "بتطبيق <code>laplace</code> مرتين متتاليتين لزيادة سماكة الحواف المكتشفة",
      "بتطبيق <code>mp.opening</code> على <code>elevation_map</code> قبل استدعاء <code>watershed</code>",
      "بحذف مصفوفة <code>markers</code> وترك <code>watershed</code> تحدد البذور تلقائياً"
    ],
    answer: 0,
    explain: "مرشح LoG (Laplacian of Gaussian) ينعّم الضجيج أولاً بـ Gaussian ثم يكشف الحواف النظيفة بـ Laplace."
  },
  {
    q: "في كود <code>Watershed</code>، كيف تم تحديد البذور <code>markers</code> للخلفية والمقدمة؟",
    options: [
      "<code>markers[image &lt; 0.2] = 1</code> للخلفية و <code>markers[image &gt; 0.8] = 2</code> للكائن",
      "<code>markers[image &lt; 0.5] = 0</code> للخلفية و <code>markers[image &gt; 0.5] = 1</code> للكائن",
      "عبر مستطيل <code>rect</code> محيط بالصورة مثل <code>GrabCut</code>",
      "باستخدام <code>regionprops</code> بعد <code>threshold_otsu</code>"
    ],
    answer: 0,
    explain: "تُترك البكسلات بين 0.2 و 0.8 بقيمة <code>0</code> (غير محددة) لتغمرها الخوارزمية وتحدد حدودها."
  },
  {
    q: "في <code>cv2.grabCut</code>، ما هي الأبعاد والنوع الإلزاميان لمصفوفتي <code>bgdModel</code> و <code>fgdModel</code>؟",
    options: [
      "<code>np.zeros(img.shape[:2], np.uint8)</code>",
      "<code>np.zeros((1, 65), np.float64)</code>",
      "<code>np.zeros((3, 256), np.float32)</code>",
      "<code>np.zeros((1, 4), np.int32)</code>"
    ],
    answer: 1,
    explain: "تتطلب OpenCV تمرير مصفوفتين مؤقتتين بالحجم <code>(1, 65)</code> من نوع <code>float64</code> لتخزين نماذج الخلط الغاوسي."
  },
  {
    q: "في <code>cv2.grabCut</code>، ما دلالة القيم الأربع داخل مصفوفة <code>mask</code> بعد تنفيذ الخوارزمية؟",
    options: [
      "<code>0</code>: مقدمة مؤكدة، <code>1</code>: خلفية مؤكدة، <code>2</code>: حافة، <code>3</code>: ضجيج",
      "<code>0</code>: غير محدد، <code>1</code>: خلفية، <code>2</code>: مقدمة، <code>3</code>: ظل",
      "<code>0</code>: خلفية، <code>1</code>: مقدمة، <code>2</code>: خلفية محتملة، <code>3</code>: مقدمة محتملة",
      "<code>0</code>: أحمر، <code>1</code>: أخضر، <code>2</code>: أزرق، <code>3</code>: ألفا"
    ],
    answer: 2,
    explain: "بناءً على هذه القيم كتبنا <code>np.where((mask == 2) | (mask == 0), 0, 1)</code> لدمج الخلفيتين في <code>0</code> والمقدمتين في <code>1</code>."
  },
  {
    q: "لماذا كتبنا <code>segmented_image = img * mask_binary[:, :, np.newaxis]</code> في <code>GrabCut</code>؟",
    options: [
      "لتحويل الصورة من <code>RGB</code> إلى <code>BGR</code> قبل العرض النهائي",
      "لحساب المسافة الإقليدية عبر القنوات اللونية الثلاث معاً",
      "لإزالة محاور الأرقام تلقائياً قبل عرض الصورة في Matplotlib",
      "لإضافة بُعد ثالث للقناع ليتوافق مع القنوات الثلاث"
    ],
    answer: 3,
    explain: "بثّ NumPy (Broadcasting) يتطلب توافق الأبعاد، فإضافة <code>np.newaxis</code> تجعل القناع يضرب القنوات الثلاث معاً."
  },
  {
    q: "عند التهيئة باستخدام <code>mode=cv2.GC_INIT_WITH_RECT</code> في <code>GrabCut</code>، كيف تُصنّف البكسلات خارج <code>rect</code>؟",
    options: [
      "تُعتبر خلفية مؤكدة بالكامل",
      "تُعتبر مقدمة محتملة وتُختبر في كل دورة",
      "تُترك غير مصنفة بقيمة <code>-1</code>",
      "يتم قصها وحذفها من أبعاد الصورة الناتجة"
    ],
    answer: 0,
    explain: "كل ما يقع خارج المستطيل المحدد <code>rect</code> يُعامل تلقائياً كخلفية مؤكدة."
  },
  {
    q: "في <code>cv2.grabCut</code>، ماذا يحدد المعامل <code>iterCount=5</code>؟",
    options: [
      "عدد الكائنات المسموح بعزلها في الصورة دفعة واحدة",
      "عدد دورات التحسين التكرارية للخوارزمية",
      "نصف قطر التنعيم الغاوسي المطبق قبل عملية التقسيم",
      "عدد القنوات اللونية المستخدمة في حساب النماذج"
    ],
    answer: 1,
    explain: "يعيد <code>grabCut</code> تحديث نماذج الألوان وتقسيم الرسم البياني <code>iterCount</code> مرة لتحسين الحدود."
  },
  {
    q: "تحت الغطاء (Under the hood)، إلى أي فضاء لوني تحوّل دالة <code>slic</code> في <code>scikit-image</code> الصورة تلقائياً؟",
    options: [
      "<code>HSV</code>",
      "<code>BGR</code>",
      "<code>CIE LAB</code>",
      "<code>Grayscale</code>"
    ],
    answer: 2,
    explain: "تستخدم <code>SLIC</code> فضاء <code>CIE LAB</code> تلقائياً لأن المسافة الإقليدية فيه متوافقة مع الإدراك البشري للألوان."
  },
  {
    q: "في <code>slic(img, n_segments=250, compactness=10, start_label=1)</code>، ماذا يحدث لو رفعنا <code>compactness</code> إلى <code>100</code>؟",
    options: [
      "تصبح الرقع شديدة التعرج وتتبع أدق تفاصيل الحدود اللونية فقط",
      "يتضاعف عدد الرقع الناتجة تلقائياً ليصبح <code>500</code> رقعة",
      "تبدأ أرقام الرقع الناتجة من <code>0</code> بدلاً من البدء من <code>1</code>",
      "تصبح الرقع أكثر انتظاماً ومربعة الشكل"
    ],
    answer: 3,
    explain: "يرجّح معامل <code>compactness</code> القرب المكاني على القرب اللوني، فيجعل الرقع أقرب للمربعات المنتظمة."
  },
  {
    q: "لماذا قد يختلف عدد الرقع الفعلي <code>len(np.unique(segments))</code> قليلاً عن <code>n_segments=250</code>؟",
    options: [
      "لأن <code>n_segments</code> هدف تقريبي وقد تندمج الرقع لضمان الترابط",
      "لأن <code>start_label=1</code> يضيف رقعة إضافية فارغة دائماً في الخلفية",
      "لأن <code>slic</code> تحذف الرقع الموجودة على حواف الصورة الخارجية",
      "لأن دالة <code>mark_boundaries</code> تقلل عدد الرقع عند رسم الحدود"
    ],
    answer: 0,
    explain: "تم تصميم <code>n_segments</code> كهدف تقريبي، وخطوة فرض الترابط في SLIC قد تغير العدد الفعلي قليلاً."
  },
  {
    q: "في خوارزمية <code>Frequency-Tuned Visual Saliency</code>، لماذا نحسب <code>gaussian(lab_img, sigma=5)</code> قبل حساب المسافة؟",
    options: [
      "لتحويل الصورة من الفضاء اللوني <code>LAB</code> إلى <code>RGB</code>",
      "لقمع الضجيج والنسيج الدقيق (Fine textures)",
      "لزيادة حساسية الخوارزمية للضجيج الدقيق والتفاصيل الصغيرة",
      "لتطبيق عتبة <code>Otsu</code> تلقائياً على الصورة الملونة"
    ],
    answer: 1,
    explain: "كما ورد في تعليق الكود: نطبق مرشح غاوس لإزالة الضجيج والتفاصيل الدقيقة فتظهر <code>I_whc</code> نظيفة."
  },
  {
    q: "ماذا يحسب السطر <code>mean_lab = np.mean(lab_img, axis=(0, 1))</code> في خوارزمية البروز البصري؟",
    options: [
      "متوسط كل صف على حدة كصورة طولية أحادية العمود",
      "الحد الأقصى لبروز كل بكسل في القنوات الثلاث",
      "متوسط قنوات <code>(L, A, B)</code> للصورة كاملة",
      "المسافة الإقليدية لكل قناة لونية على حدة"
    ],
    answer: 2,
    explain: "تجميع المتوسط على المحورين <code>(0, 1)</code> (الارتفاع والعرض) يعطي متجهاً من 3 قيم يمثل اللون المتوسط العام."
  },
  {
    q: "كيف تُحسب خريطة البروز <code>saliency_map</code> في خوارزمية Frequency-Tuned Saliency؟",
    options: [
      "<code>np.abs(smoothed_lab - mean_lab)</code>",
      "<code>filters.sobel(smoothed_lab)</code>",
      "<code>np.mean(smoothed_lab - mean_lab, axis=0)</code>",
      "<code>np.linalg.norm(smoothed_lab - mean_lab, axis=-1)</code>"
    ],
    answer: 3,
    explain: "تحسب الخوارزمية المعيار الإقليدي (L2 norm) للفرق بين المتجه اللوني الموضعي المنعّم والمتوسط العام."
  },
  {
    q: "ما الهدف من السطر <code>(saliency_map - saliency_map.min()) / (saliency_map.max() - saliency_map.min())</code>؟",
    options: [
      "تطبيع الخريطة إلى المجال <code>[0, 1]</code>",
      "تحويل الخريطة إلى أعداد صحيحة <code>uint8</code> بين 0 و 255",
      "حساب عتبة <code>2 * mean</code> تلقائياً من القيم العظمى",
      "عكس الألوان بين المقدمة والخلفية قبل العرض"
    ],
    answer: 0,
    explain: "التطبيع يجعل الخريطة واضحة ومقيدة بين 0 و 1 بغض النظر عن شدة الفروق اللونية المطلقة."
  },
  {
    q: "ما هي قيمة العتبة المستخدمة لعزل الكائن البارز في خوارزمية <code>Visual Saliency</code> بالجلسة 3؟",
    options: [
      "<code>th = filters.threshold_otsu(saliency_map)</code>",
      "<code>th = 2 * saliency_map.mean()</code>",
      "<code>th = 0.5 * saliency_map.max()</code>",
      "<code>th = saliency_map.std()</code>"
    ],
    answer: 1,
    explain: "في الخلية 19 من الجلسة 3 استُخدمت العتبة <code>2 * saliency_map.mean()</code> ثم <code>saliency_map &gt; th</code>."
  },
  {
    q: "أي من الخوارزميات الأربع في الجلسة 3 لا تُرجع صورة مقسّمة مباشرة بل إحداثيات نقاط محيط الكائن؟",
    options: [
      "<code>Watershed</code>",
      "<code>GrabCut</code>",
      "<code>Active Contours</code>",
      "<code>SLIC Superpixels</code>"
    ],
    answer: 2,
    explain: "<code>Watershed</code> و <code>SLIC</code> ترجعان مصفوفات labels، و<code>GrabCut</code> تعدّل <code>mask</code> ثنائي الأبعاد، بينما <code>active_contour</code> ترجع إحداثيات."
  },
  {
    q: "إذا أردنا تقسيم صورة عالية الضجيج باستخدام <code>Watershed</code>، أي خريطتي تضاريس تمنح نتيجة أنظف؟",
    options: [
      "<code>laplace(image)</code> الخام دون أي تنعيم مسبق بالمرشح الغاوسي",
      "استخدام الصورة الأصلية مباشرة مع إزالة مصفوفة <code>markers</code>",
      "استخدام <code>laplace</code> على ضجيج <code>Salt &amp; Pepper</code> مباشرة",
      "<code>sobel(image)</code> أو <code>LoG</code>"
    ],
    answer: 3,
    explain: "المشتق الأول (Sobel/Prewitt) أو LoG يقللان القيعان الوهمية ويمنعان التقسيم المفرط في Watershed."
  },
  {
    q: "عند إنشاء <code>mask</code> المستطيل في <code>Active Contours</code> بـ <code>n_points=400</code>، لماذا نقسم على 4 ونبني 4 حواف؟",
    options: [
      "لتتبع محيط الصورة بالترتيب كمحيط مغلق متصل",
      "لأن <code>active_contour</code> ترفض أي عدد نقاط لا يساوي 400 بالضبط",
      "لتوليد 4 كائنات منفصلة ومعزولة في الصورة تلقائياً",
      "لتقسيم الصورة إلى 4 رقع متساوية مثل خوارزمية SLIC"
    ],
    answer: 0,
    explain: "يجب أن تكون نقاط المحيط الابتدائي مرتبة على طول الحدود لتشكيل حلقة متصلة تنكمش نحو الكائنات."
  }
];
