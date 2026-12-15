window.Q_EXTRA25 = [
  {
    q: "[شامل] أي من الثنائيات التالية في <code>scikit-image</code> و <code>OpenCV</code> تتطابق في الترتيب الافتراضي لقنوات الألوان عند قراءة صورة ملونة؟",
    options: [
      "لا تتطابقان: <code>skimage</code> تقرأ <code>RGB</code> بينما <code>cv2.imread</code> تقرأ <code>BGR</code>",
      "تتطابقان: كلتاهما تقرأ <code>RGB</code> افتراضياً",
      "تتطابقان: كلتاهما تقرأ <code>BGR</code> افتراضياً",
      "<code>skimage</code> تقرأ <code>HSV</code> بينما <code>OpenCV</code> تقرأ <code>RGB</code>"
    ],
    answer: 0,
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
      "يفشل الكود بخطأ لأن <code>img_as_float</code> ينتج <code>float64</code> بينما <code>cvtColor</code> تدعم حتى <code>float32</code>",
      "ينجح الكود ويحول الصورة إلى LAB في المجال [-100, 100]",
      "ينجح الكود لكنه يعكس الأحمر والأزرق",
      "ينتج مصفوفة ثنائية الأبعاد فقط"
    ],
    answer: 0,
    explain: "أي تحويل ألوان عبر <code>cv2.cvtColor</code> يفشل مع <code>float64</code> ويتطلب <code>util.img_as_float32</code> أو <code>uint8</code>."
  },
  {
    q: "[شامل] متى نستخدم <code>filters.median</code> بدلاً من <code>filters.gaussian</code> في معالجة الصور؟",
    options: [
      "عندما يكون الضجيج نقطياً حاداً مثل <code>Salt &amp; Pepper</code> لأن الوسيط يتجاهل القيم المتطرفة",
      "عندما نريد تنعيماً غير خطي يحفظ الضجيج الغاوسي",
      "عندما نريد حساب المشتق الثاني للصورة",
      "عندما تكون الصورة ثنائية الأبعاد من نوع <code>bool</code> فقط"
    ],
    answer: 0,
    explain: "مرشح <code>Median</code> متفوق على <code>Gaussian</code> ضد ضجيج <code>s&amp;p</code> لأنه لا يخلط القيم المتطرفة بالمتوسط."
  },
  {
    q: "[شامل] في المورفولوجيا، لدينا حلقة بيضاء سمكها <code>2</code> بكسل، وطبقنا عليها <code>mp.opening(img, mp.disk(3))</code>؛ ماذا نتوقع؟",
    options: [
      "تختفي الحلقة بالكامل لأن التآكل <code>Erosion</code> بقرص 3 يمحو أي بنية أرق من العنصر البنائي",
      "تتحول الحلقة إلى قرص ممتلئ بالكامل",
      "يتضاعف سمك الحلقة إلى 6 بكسلات",
      "تبقى الحلقة كما هي دون تغيير"
    ],
    answer: 0,
    explain: "نفس مبدأ سؤال الجلسة 2 (Why Opening Is empty?): التآكل الأول يمحو الحواف الرقيقة."
  },
  {
    q: "[شامل] ما النتيجة إذا طبقنا <code>mp.closing(img, mp.disk(3))</code> على حلقة بيضاء فيها ثغرة صغيرة عرضها بكسلان؟",
    options: [
      "يُغلق التوسيع الأول الثغرة ثم يحافظ التآكل الثاني على اتصال الحلقة",
      "تختفي الحلقة بالكامل كما في <code>opening</code>",
      "تتحول الحلقة إلى مستطيل",
      "تُحذف جميع البكسلات البيضاء"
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
    q: "[شامل] في كل من <code>SLIC</code> و <code>Frequency-Tuned Saliency</code>، ما الفضاء اللوني المشترك الذي تعتمده الخوارزميتان لتحقيق تجانس إدراكي؟",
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
    q: "[شامل] في أي دالة من دوال المقرر التالي ذكرها يُتوقع إرجاع إحداثيات <code>(row, col)</code> بدلاً من <code>(x, y)</code>؟",
    options: [
      "كل من <code>prop.centroid</code> و <code>active_contour</code> و <code>measure.find_contours</code>",
      "دالة <code>ax.plot</code> و <code>cv2.grabCut</code> rect",
      "دالة <code>plt.Rectangle</code> و <code>ax.text</code>",
      "لا توجد أي دالة في <code>skimage</code> تعيد <code>(row, col)</code>"
    ],
    answer: 0,
    explain: "تلتزم <code>scikit-image</code> بترتيب مصفوفات NumPy <code>(row, col) = (y, x)</code> بعكس دوال الرسم في Matplotlib."
  },
  {
    q: "[شامل] لديك شكل مثلثي؛ قمت بتدويره 45° وتكبيره 2x ونقله لزاوية الصورة؛ ماذا يحدث لواصف فورييه <code>centroid_fourier_descriptor</code>؟",
    options: [
      "يبقى شبه ثابت (فروق طفيفة فقط بسبب تقريب البكسلات على الشبكة)",
      "يتضاعف بمقدار 2x لأن الحجم تغير",
      "تتغير قيمته كلياً بسبب النقل والابتعاد عن المركز (0,0)",
      "تنقلب إشارات جميع المعاملات إلى سالبة"
    ],
    answer: 0,
    explain: "واصف فورييه المطبّع بمركز الثقل والتردد الصفري والمطال ثابت أمام النقل والحجم والدوران."
  },
  {
    q: "[شامل] إذا عكسنا شكل حرف غير متناظر مثل 'L' في المرآة (Mirror)، هل يميّز واصف فورييه المدروس في الجلسة 4 بينهما؟",
    options: [
      "لا، لأن أخذ المطال <code>np.abs</code> يفقد معلومات الطور فلا يفرق بين الشكل وصورته بالمرآة",
      "نعم، لأن التردد الصفري <code>spectrum[0]</code> يتغير بالانعكاس",
      "نعم، لأن المسافة من مركز الثقل تتغير كلياً",
      "نعم، لأن <code>rfft</code> تحفظ اتجاه الدوران"
    ],
    answer: 0,
    explain: "يُعد عدم التمييز عن الصورة المعكوسة بالمرآة من القيود الصريحة المذكورة في الجلسة 4."
  },
  {
    q: "[شامل] عند تدوير قناع ثنائي بواسطة <code>transform.rotate(mask.astype(float), 37, order=0, preserve_range=True)</code>، ماذا لو وضعنا <code>order=1</code> بدلاً من <code>0</code>؟",
    options: [
      "تنتج قيم عشرية وسيطة على الحواف بسبب الاستيفاء الخطي الثنائي",
      "تختفي الصورة بالكامل وتصبح أصفاراً",
      "يرفض <code>scikit-image</code> الزاوية 37°",
      "يتغير فضاء الألوان إلى <code>HSV</code>"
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
      "مشكلة <code>Overfitting</code> (حفظ بيانات التدريب وضعف التعميم)",
      "مشكلة <code>Underfitting</code> (بساطة النموذج الزائدة)",
      "مشكلة عدم تطابق أجهزة CPU و GPU",
      "مشكلة ضجيج <code>Salt &amp; Pepper</code> في <code>CIFAR-10</code>"
    ],
    answer: 0,
    explain: "كلاهما (Dropout و Data Augmentation) من التقنيات الأساسية لمكافحة Overfitting."
  },
  {
    q: "[شامل] إذا استبدلنا <code>transform_train</code> بـ <code>transform_validation</code> (أي حذفنا الـ Augmentation)، ما الخطر المحتمل؟",
    options: [
      "زيادة احتمالية حدوث <code>Overfitting</code> لأن الشبكة ترى نفس الصور بالضبط في كل Epoch",
      "حدوث خطأ برمجي لأن <code>DataLoader</code> يشترط وجود <code>RandomCrop</code>",
      "توقف <code>CrossEntropyLoss</code> عن العمل",
      "تحول الصور إلى أبعاد <code>(32, 32)</code> تلقائياً"
    ],
    answer: 0,
    explain: "بدون تنويع البيانات (Augmentation) يسهل على الشبكة الكبيرة حفظ صور التدريب."
  },
  {
    q: "[شامل] إذا كان لديك تنسور خرج من <code>group5</code> بأبعاد <code>(128, 256, 6, 6)</code>، ما ناتج <code>x.reshape(x.size(0), -1).shape</code>؟",
    options: [
      "<code>(128, 9216)</code>",
      "<code>(256, 4608)</code>",
      "<code>(128, 36)</code>",
      "<code>(9216, 128)</code>"
    ],
    answer: 0,
    explain: "<code>x.size(0) = 128</code>، و <code>256 × 6 × 6 = 9216</code>، وهو بالضبط دخل الطبقة <code>nn.Linear(9216, 4096)</code>!"
  },
  {
    q: "[شامل] في الجلسة 6، لماذا كان حجم الدخل بعد <code>transforms.Resize((227, 227))</code> مهماً لـ <code>nn.Linear(9216, 4096)</code>؟",
    options: [
      "لأن أبعاد الدخل <code>227×227</code> مع طبقات Conv/MaxPool تنتج بالضبط <code>256×6×6 = 9216</code> ميزة مسطحة",
      "لأن <code>CIFAR-10</code> أصلاً صورها <code>227×227</code>",
      "لأن <code>BatchNorm2d</code> لا تقبل إلا الرقم <code>227</code>",
      "لأن <code>Adam</code> يتطلب حجم صورة فردياً"
    ],
    answer: 0,
    explain: "صور CIFAR-10 الأصلية <code>32×32</code>، وقد تم تكبيرها إلى <code>227×227</code> لتطابق أبعاد شبكة AlexNet بحيث يخرج <code>6×6×256=9216</code>."
  },
  {
    q: "[شامل] ما الفرق بين دالة <code>filters.gaussian(img, 1.8)</code> في <code>skimage</code> و <code>gaussian(lab_img, sigma=5)</code> في <code>Visual Saliency</code>؟",
    options: [
      "الأولى تنعّم قليلاً لمقارنة المرشحات، والثانية تنعّم بقوة <code>sigma=5</code> لقمع النسيج الدقيق في Saliency",
      "الأولى تعمل على <code>LAB</code> والثانية تعمل على <code>HSV</code> فقط",
      "الأولى تزيل <code>Salt &amp; Pepper</code> بالكامل بينما الثانية تكشف الحواف",
      "لا يوجد فرق لأن <code>sigma</code> لا تؤثر على النتيجة"
    ],
    answer: 0,
    explain: "زيادة <code>sigma</code> من <code>1.8</code> إلى <code>5</code> توسّع نطاق التنعيم لإزالة تفاصيل النسيج الدقيقة في خوارزمية البروز."
  },
  {
    q: "[شامل] أي من هذه الدوال تغيّر بياناتها في المكان (In-place) إذا لم ننتبه، أو تتطلب الحذر عند الإسناد؟",
    options: [
      "الإسناد المباشر لمصفوفات NumPy مثل <code>img2 = img1</code> وتمرير <code>mask</code> إلى <code>cv2.grabCut</code>",
      "دالة <code>util.img_as_float</code> تعيد دائماً مرجعاً للمصفوفة الأصلية",
      "دالة <code>filters.sobel</code> تعدّل المصفوفة المدخلة في مكانها",
      "دالة <code>color.rgb2hsv</code> تعدّل المصفوفة الأصلية في مكانها"
    ],
    answer: 0,
    explain: "الإسناد في NumPy ينسخ المرجع، كما أن <code>cv2.grabCut</code> تعدّل مصفوفة <code>mask</code> (و<code>bgdModel/fgdModel</code>) مباشرة."
  },
  {
    q: "[شامل] إذا ظهرت لك رسالة الخطأ <code>RuntimeError: Input type (torch.FloatTensor) and weight type (torch.cuda.FloatTensor) should be the same</code> في الجلسة 6، فما السبب؟",
    options: [
      "نُقل النموذج <code>model</code> إلى <code>'cuda'</code> بينما بقيت <code>images</code> على <code>'cpu'</code> (أو العكس)",
      "استخدام <code>CrossEntropyLoss</code> مع <code>Adam</code>",
      "نسيان استدعاء <code>optimizer.zero_grad()</code>",
      "عدم مطابقة أبعاد <code>nn.Linear(9216, 4096)</code>"
    ],
    answer: 0,
    explain: "يجب نقل كل من النموذج <code>model.to('cuda')</code> وتنسورات البيانات <code>images.to('cuda')</code> إلى نفس الجهاز."
  },
  {
    q: "[شامل] في الجلسة 2، لماذا استعملنا <code>sobel_degauss</code> (بعد إزالة الضجيج) في <code>threshold_otsu</code> بدلاً من <code>sobel_gauss</code> (مع الضجيج)؟",
    options: [
      "لتجنب تحويل الحواف الكاذبة الناتجة عن الضجيج إلى كتل ثنائية في <code>Otsu</code>",
      "لأن <code>threshold_otsu</code> لا تقبل مصفوفات ناتجة من صور مشوشة",
      "لأن <code>sobel_gauss</code> تحتوي على 3 قنوات لونية",
      "لزيادة عدد الكتل المكتشفة في <code>BLOB Detection</code>"
    ],
    answer: 0,
    explain: "عتبة Otsu على صورة حواف مشوشة ستُبقي الكثير من نقاط الضجيج ككائنات بيضاء."
  },
  {
    q: "[شامل] أي عبارة مما يلي صحيحة حول العلاقة بين <code>Train Accuracy</code> و <code>Validation Accuracy</code>؟",
    options: [
      "إذا ارتفعت <code>Train Accuracy</code> باستمرار وتوقفت أو انخفضت <code>Validation Accuracy</code> فهذا <code>Overfitting</code>",
      "إذا انخفضت كلتاهما معاً وبقيت الخسارة عالية فهذا <code>Overfitting</code>",
      "يجب دائماً أن تكون <code>Validation Accuracy</code> أعلى من <code>Train Accuracy</code> وإلا فالتدريب فاشل",
      "لا علاقة بين المنحنيين أثناء تدريب الشبكات العصبية"
    ],
    answer: 0,
    explain: "الفجوة المتزايدة بين تفوق التدريب وتراجع التحقق هي التعريف الكلاسيكي للـ Overfitting."
  },
  {
    q: "[شامل] ما الناتج المتوقع عند تطبيق <code>active_contour</code> بقناع دائري صغير حول عملة واحدة (كما في الخلية 8 من الجلسة 3)؟",
    options: [
      "ينكمش أو يتكيف المحيط ليلتصق بحواف تلك العملة الواحدة فقط",
      "يمتد المحيط ليشمل جميع العملات في الصورة دفعة واحدة",
      "يحوّل الصورة إلى 250 رقعة <code>SLIC</code>",
      "يرمي خطأ لأن القناع يجب أن يكون مستطيلاً"
    ],
    answer: 0,
    explain: "يتأثر المحيط النشط بتدرجات الصورة المحلية حول موقعه الابتدائي، لذا يلتقط العملة المحاطة به فقط."
  },
  {
    q: "[شامل] أي من المكونات التالية يُستخدم لتحويل <code>(images, labels)</code> في PyTorch من القرص/الذاكرة إلى دفعات جاهزة للتدريب بـ <code>batch_size=128</code>؟",
    options: [
      "<code>torch.utils.data.DataLoader</code>",
      "<code>torchvision.transforms.Compose</code>",
      "<code>nn.Sequential</code>",
      "<code>torch.optim.Adam</code>"
    ],
    answer: 0,
    explain: "الـ <code>DataLoader</code> هو المسؤول عن تجميع العينات في دفعات (Batches) وجلبها أثناء حلقة التدريب."
  }
];
