window.Q_EXTRA25 = [
  {
    q: "[شامل] أي من الثنائيات التالية في <code>scikit-image</code> و <code>OpenCV</code> تتطابق في الترتيب الافتراضي لقنوات الألوان؟",
    options: [
      "تتطابقان: كلتاهما تقرأ <code>RGB</code> افتراضياً دون تحويل",
      "لا تتطابقان: <code>skimage</code> تقرأ <code>RGB</code> و<code>cv2</code> تقرأ <code>BGR</code>",
      "تتطابقان: كلتاهما تقرأ <code>BGR</code> افتراضياً عند التحميل",
      "<code>skimage</code> تقرأ <code>HSV</code> بينما <code>OpenCV</code> تقرأ <code>RGB</code>"
    ],
    answer: 1,
    explain: "هذا أشهر فرق بين المكتبتين: <code>skimage</code> تعتمد <code>RGB</code> و<code>OpenCV</code> تعتمد <code>BGR</code>."
  },
  {
    q: "[شامل] ما ناتج تنفيذ <code>np.clip(np.array([0.8, 1.3, -0.2]), 0, 1)</code>؟",
    options: [
      "<code>array([0.8, 1.0, 0.0])</code>",
      "<code>array([0.8, 0.3, 0.8])</code>",
      "<code>array([0.0, 1.0, 0.0])</code>",
      "<code>array([1.0, 1.0, 0.0])</code>"
    ],
    answer: 0,
    explain: "تقص <code>np.clip</code> القيمة <code>1.3</code> إلى الحد الأعلى <code>1.0</code> والقيمة <code>-0.2</code> إلى الحد الأدنى <code>0.0</code>."
  },
  {
    q: "[شامل] إذا طبقت <code>cv2.cvtColor(util.img_as_float(data.astronaut()), cv2.COLOR_RGB2LAB)</code>، ماذا يحدث؟",
    options: [
      "ينجح الكود ويحول الصورة إلى LAB في المجال [-100, 100]",
      "ينجح الكود لكنه يعكس القناة الحمراء والقناة الزرقاء",
      "يفشل الكود لأن <code>cvtColor</code> لا تدعم <code>float64</code>",
      "ينتج مصفوفة رمادية ثنائية الأبعاد فقط بدون ألوان"
    ],
    answer: 2,
    explain: "أي تحويل ألوان عبر <code>cv2.cvtColor</code> يفشل مع <code>float64</code> ويتطلب <code>util.img_as_float32</code> أو <code>uint8</code>."
  },
  {
    q: "[شامل] متى نستخدم <code>filters.median</code> بدلاً من <code>filters.gaussian</code> في معالجة الصور؟",
    options: [
      "عندما نريد تنعيماً غير خطي يحفظ الضجيج الغاوسي كما هو",
      "عندما نريد حساب المشتق الثاني للصورة الرمادية",
      "عندما تكون الصورة ثنائية الأبعاد من نوع <code>bool</code> فقط",
      "مع الضجيج النقطي <code>Salt &amp; Pepper</code>"
    ],
    answer: 3,
    explain: "مرشح <code>Median</code> متفوق على <code>Gaussian</code> ضد ضجيج <code>s&amp;p</code> لأنه لا يخلط القيم المتطرفة بالمتوسط."
  },
  {
    q: "[شامل] في المورفولوجيا، لدينا حلقة بيضاء سمكها <code>2</code> بكسل، وطبقنا عليها <code>mp.opening(img, mp.disk(3))</code>؛ ماذا نتوقع؟",
    options: [
      "تختفي الحلقة بالكامل لأن التآكل يمحو الحواف الأرق",
      "تتحول الحلقة إلى قرص أبيض ممتلئ بالكامل من الداخل",
      "يتضاعف سمك الحلقة ليصبح 6 بكسلات بعد الدمج",
      "تبقى الحلقة كما هي دون أي تغيير في شكلها"
    ],
    answer: 0,
    explain: "نفس مبدأ سؤال الجلسة 2 (Why Opening Is empty?): التآكل الأول يمحو الحواف الرقيقة."
  },
  {
    q: "[شامل] ما النتيجة إذا طبقنا <code>mp.closing(img, mp.disk(3))</code> على حلقة بيضاء فيها ثغرة صغيرة عرضها بكسلان؟",
    options: [
      "يُغلق التوسيع الثغرة ثم يحافظ التآكل على الحلقة",
      "تختفي الحلقة بالكامل كما حدث في عملية <code>opening</code>",
      "تتحول الحلقة الدائرية إلى مربع ممتلئ بالكامل",
      "تُحذف جميع البكسلات البيضاء وتصبح الصورة سوداء"
    ],
    answer: 0,
    explain: "<code>Closing</code> تبدأ بـ <code>Dilation</code> فتغلق الفجوات الصغيرة وتصل الحواف المتقطعة."
  },
  {
    q: "[شامل] أي خوارزمية تقسيم من الجلسة 3 تتطلب مصفوفتي <code>bgdModel</code> و <code>fgdModel</code> بحجم <code>(1, 65)</code> من نوع <code>float64</code>؟",
    options: [
      "<code>cv2.grabCut</code>",
      "<code>skimage.segmentation.watershed</code>",
      "<code>skimage.segmentation.active_contour</code>",
      "<code>skimage.segmentation.slic</code>"
    ],
    answer: 0,
    explain: "تحتاج <code>cv2.grabCut</code> هاتين المصفوفتين لتخزين نماذج الخلط الغاوسي للمقدمة والخلفية."
  },
  {
    q: "[شامل] أي خوارزمية تقسيم تعتمد على غمر خريطة التضاريس <code>elevation_map</code> انطلاقاً من بذور <code>markers</code>؟",
    options: [
      "<code>Watershed</code>",
      "<code>Active Contours</code>",
      "<code>SLIC</code>",
      "<code>Frequency-Tuned Saliency</code>"
    ],
    answer: 0,
    explain: "تعامل <code>Watershed</code> تدرج الصورة كجبال ووديان وتغمرها من مواقع <code>markers</code>."
  },
  {
    q: "[شامل] في كل من <code>SLIC</code> و <code>Frequency-Tuned Saliency</code>، ما الفضاء اللوني المشترك الذي تعتمده الخوارزميتان؟",
    options: [
      "<code>CIE LAB</code>",
      "<code>HSV</code>",
      "<code>BGR</code>",
      "<code>Grayscale</code>"
    ],
    answer: 0,
    explain: "تعتمد كلتا الخوارزميتين على فضاء <code>CIE LAB</code> لأن المسافات الإقليدية فيه متوافقة مع رؤية العين البشرية."
  },
  {
    q: "[شامل] في أي دالة من الدوال التالية يُتوقع إرجاع إحداثيات <code>(row, col)</code> بدلاً من <code>(x, y)</code>؟",
    options: [
      "دالة <code>ax.plot</code> في Matplotlib وإحداثيات <code>cv2.grabCut</code> rect",
      "<code>prop.centroid</code> و <code>active_contour</code> و <code>find_contours</code>",
      "دالة <code>plt.Rectangle</code> و <code>ax.text</code> للرسم على المحاور",
      "لا توجد أي دالة في <code>skimage</code> تعيد الترتيب <code>(row, col)</code>"
    ],
    answer: 1,
    explain: "تلتزم <code>scikit-image</code> بترتيب مصفوفات NumPy <code>(row, col) = (y, x)</code> بعكس دوال الرسم في Matplotlib."
  },
  {
    q: "[شامل] لديك شكل مثلثي؛ قمت بتدويره 45° وتكبيره 2x ونقله لزاوية الصورة؛ ماذا يحدث لواصف فورييه؟",
    options: [
      "يتضاعف بمقدار 2x لأن حجم المثلث قد تضاعف",
      "تتغير قيمته كلياً بسبب النقل والابتعاد عن المركز (0,0)",
      "يبقى شبه ثابت (فروق طفيفة لتقريب البكسلات)",
      "تنقلب إشارات جميع المعاملات إلى قيم سالبة"
    ],
    answer: 2,
    explain: "واصف فورييه المطبّع بمركز الثقل والتردد الصفري والمطال ثابت أمام النقل والحجم والدوران."
  },
  {
    q: "[شامل] إذا عكسنا شكل حرف غير متناظر مثل 'L' في المرآة، هل يميّز واصف فورييه المدروس في الجلسة 4 بينهما؟",
    options: [
      "نعم، لأن التردد الصفري <code>spectrum[0]</code> يتغير كلياً بالانعكاس",
      "نعم، لأن المسافة من مركز الثقل تتغير كلياً عند القلب",
      "نعم، لأن <code>rfft</code> تحفظ اتجاه الدوران وعكسه بالمرآة",
      "لا، لأن <code>np.abs</code> يفقد الطور فلا يميز المرآة"
    ],
    answer: 3,
    explain: "يُعد عدم التمييز عن الصورة المعكوسة بالمرآة من القيود الصريحة المذكورة في الجلسة 4."
  },
  {
    q: "[شامل] عند تدوير قناع ثنائي بواسطة <code>transform.rotate(mask.astype(float), 37, order=0, preserve_range=True)</code>، ماذا لو وضعنا <code>order=1</code>؟",
    options: [
      "تنتج قيم عشرية وسيطة على الحواف (Bilinear)",
      "تختفي الصورة بالكامل وتصبح أصفاراً",
      "يرفض <code>scikit-image</code> الزاوية 37° مع <code>order=1</code>",
      "يتغير فضاء الألوان تلقائياً إلى <code>HSV</code>"
    ],
    answer: 0,
    explain: "<code>order=0</code> (Nearest-neighbor) يحافظ على ثنائية القناع {0, 1}، أما <code>order=1</code> فيولد قيماً رمادية وسيطة."
  },
  {
    q: "[شامل] في بنك مرشحات غابور: إذا استعملنا 4 ترددات و 6 اتجاهات، وحسبنا <code>mean</code> و <code>std</code> لكل استجابة، ما طول المتجه الناتج؟",
    options: [
      "<code>48</code>",
      "<code>24</code>",
      "<code>10</code>",
      "<code>12</code>"
    ],
    answer: 0,
    explain: "<code>4 frequencies × 6 orientations × 2 statistics = 48</code>."
  },
  {
    q: "[شامل] أي من المشاكل التالية تحلها طبقات <code>Dropout(0.5)</code> و <code>RandomHorizontalFlip()</code> في الجلسة 6؟",
    options: [
      "مشكلة <code>Underfitting</code> (بساطة النموذج الزائدة)",
      "مشكلة <code>Overfitting</code> وضعف التعميم",
      "مشكلة عدم تطابق أجهزة CPU و GPU عند التنفيذ",
      "مشكلة ضجيج <code>Salt &amp; Pepper</code> في <code>CIFAR-10</code>"
    ],
    answer: 1,
    explain: "كلاهما (Dropout و Data Augmentation) من التقنيات الأساسية لمكافحة Overfitting."
  },
  {
    q: "[شامل] إذا استبدلنا <code>transform_train</code> بـ <code>transform_validation</code> (أي حذفنا الـ Augmentation)، ما الخطر المحتمل؟",
    options: [
      "حدوث خطأ برمجي لأن <code>DataLoader</code> يشترط وجود <code>RandomCrop</code>",
      "توقف دالة الخسارة <code>CrossEntropyLoss</code> عن العمل",
      "زيادة احتمالية <code>Overfitting</code> لتكرار نفس الصور",
      "تحول الصور تلقائياً إلى أبعاد <code>(32, 32)</code>"
    ],
    answer: 2,
    explain: "بدون تنويع البيانات (Augmentation) يسهل على الشبكة الكبيرة حفظ صور التدريب."
  },
  {
    q: "[شامل] إذا كان لديك تنسور خرج من <code>group5</code> بأبعاد <code>(128, 256, 6, 6)</code>، ما ناتج <code>x.reshape(x.size(0), -1).shape</code>؟",
    options: [
      "<code>(256, 4608)</code>",
      "<code>(128, 36)</code>",
      "<code>(9216, 128)</code>",
      "<code>(128, 9216)</code>"
    ],
    answer: 3,
    explain: "<code>x.size(0) = 128</code>، و <code>256 × 6 × 6 = 9216</code>، وهو بالضبط دخل الطبقة <code>nn.Linear(9216, 4096)</code>!"
  },
  {
    q: "[شامل] في الجلسة 6، لماذا كان حجم الدخل <code>Resize((227, 227))</code> مهماً لـ <code>nn.Linear(9216, 4096)</code>؟",
    options: [
      "لينتج بعد Conv/MaxPool بالضبط <code>256×6×6 = 9216</code> ميزة",
      "لأن مجموعة <code>CIFAR-10</code> أصلاً صورها بأبعاد <code>227×227</code>",
      "لأن <code>BatchNorm2d</code> في PyTorch لا تقبل إلا الرقم <code>227</code>",
      "لأن المحسّن <code>Adam</code> يتطلب حجم صورة فردياً دائماً"
    ],
    answer: 0,
    explain: "صور CIFAR-10 الأصلية <code>32×32</code>، وقد تم تكبيرها إلى <code>227×227</code> لتطابق أبعاد شبكة AlexNet بحيث يخرج <code>6×6×256=9216</code>."
  },
  {
    q: "[شامل] ما الفرق بين <code>filters.gaussian(img, 1.8)</code> في الجلسة 1 و <code>gaussian(lab_img, sigma=5)</code> في Saliency؟",
    options: [
      "الأولى تعمل على <code>LAB</code> والثانية تعمل على <code>HSV</code> فقط",
      "<code>sigma=5</code> تنعّم بقوة أكبر لقمع النسيج الدقيق بـ Saliency",
      "الأولى تزيل <code>Salt &amp; Pepper</code> بالكامل بينما الثانية تكشف الحواف",
      "لا يوجد أي فرق لأن قيمة <code>sigma</code> لا تؤثر على النتيجة"
    ],
    answer: 1,
    explain: "زيادة <code>sigma</code> من <code>1.8</code> إلى <code>5</code> توسّع نطاق التنعيم لإزالة تفاصيل النسيج الدقيقة في خوارزمية البروز."
  },
  {
    q: "[شامل] أي من هذه العمليات تغيّر البيانات في المكان (In-place) أو تتشارك المرجع في الذاكرة؟",
    options: [
      "دالة <code>util.img_as_float</code> تعيد دائماً مرجعاً للمصفوفة الأصلية",
      "دالة <code>filters.sobel</code> تعدّل المصفوفة المدخلة في مكانها مباشرة",
      "الإسناد المباشر في NumPy وتمرير <code>mask</code> لـ <code>cv2.grabCut</code>",
      "دالة <code>color.rgb2hsv</code> تعدّل المصفوفة الأصلية في مكانها"
    ],
    answer: 2,
    explain: "الإسناد في NumPy ينسخ المرجع، كما أن <code>cv2.grabCut</code> تعدّل مصفوفة <code>mask</code> (و<code>bgdModel/fgdModel</code>) مباشرة."
  },
  {
    q: "[شامل] إذا ظهر الخطأ <code>Input type (FloatTensor) and weight type (cuda.FloatTensor) should be the same</code>، فما السبب؟",
    options: [
      "استخدام دالة الخسارة <code>CrossEntropyLoss</code> مع المحسّن <code>Adam</code>",
      "نسيان استدعاء <code>optimizer.zero_grad()</code> قبل التحديث",
      "عدم مطابقة أبعاد <code>nn.Linear(9216, 4096)</code> مع الدخل",
      "وجود <code>model</code> و <code>images</code> على جهازين مختلفين (CPU/GPU)"
    ],
    answer: 3,
    explain: "يجب نقل كل من النموذج <code>model.to('cuda')</code> وتنسورات البيانات <code>images.to('cuda')</code> إلى نفس الجهاز."
  },
  {
    q: "[شامل] في الجلسة 2، لماذا استعملنا <code>sobel_degauss</code> في <code>threshold_otsu</code> بدلاً من <code>sobel_gauss</code>؟",
    options: [
      "لتجنب تحويل حواف الضجيج الكاذبة لكتل ثنائية بـ Otsu",
      "لأن <code>threshold_otsu</code> ترفض مصفوفات ناتجة من صور مشوشة",
      "لأن <code>sobel_gauss</code> تحتوي على 3 قنوات لونية غير صالحة",
      "لزيادة عدد الكتل المكتشفة في <code>BLOB Detection</code> عمداً"
    ],
    answer: 0,
    explain: "عتبة Otsu على صورة حواف مشوشة ستُبقي الكثير من نقاط الضجيج ككائنات بيضاء."
  },
  {
    q: "[شامل] أي عبارة مما يلي صحيحة حول العلاقة بين <code>Train Accuracy</code> و <code>Validation Accuracy</code>؟",
    options: [
      "إذا انخفضت كلتاهما معاً وبقيت الخسارة عالية فهذا <code>Overfitting</code>",
      "تفوق التدريب المستمر مع تراجع التحقق يعني <code>Overfitting</code>",
      "يجب أن تكون <code>Validation Accuracy</code> أعلى من <code>Train Accuracy</code> دائماً",
      "لا توجد أي علاقة تشخيصية بين المنحنيين أثناء تدريب الشبكات"
    ],
    answer: 1,
    explain: "الفجوة المتزايدة بين تفوق التدريب وتراجع التحقق هي التعريف الكلاسيكي للـ Overfitting."
  },
  {
    q: "[شامل] ما الناتج المتوقع عند تطبيق <code>active_contour</code> بقناع دائري صغير حول عملة واحدة (الخلية 8، جلسة 3)؟",
    options: [
      "يمتد المحيط ليشمل جميع العملات في الصورة دفعة واحدة",
      "يحوّل الصورة إلى 250 رقعة <code>SLIC</code> متساوية الحجم",
      "ينكمش المحيط ليلتصق بحواف تلك العملة الواحدة فقط",
      "يرمي خطأً برمجياً لأن القناع الابتدائي يجب أن يكون مستطيلاً"
    ],
    answer: 2,
    explain: "يتأثر المحيط النشط بتدرجات الصورة المحلية حول موقعه الابتدائي، لذا يلتقط العملة المحاطة به فقط."
  },
  {
    q: "[شامل] أي مكون في PyTorch يُستخدم لتجميع العينات في دفعات (Batches) بحجم <code>128</code> أثناء التدريب؟",
    options: [
      "<code>torchvision.transforms.Compose</code>",
      "<code>nn.Sequential</code>",
      "<code>torch.optim.Adam</code>",
      "<code>torch.utils.data.DataLoader</code>"
    ],
    answer: 3,
    explain: "الـ <code>DataLoader</code> هو المسؤول عن تجميع العينات في دفعات (Batches) وجلبها أثناء حلقة التدريب."
  }
];
