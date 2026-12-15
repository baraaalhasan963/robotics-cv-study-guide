window.Q_S6 = [
  {
    q: "لماذا تحتوي <code>transform_train</code> على <code>RandomCrop</code> و <code>RandomHorizontalFlip</code> بينما تخلو منهما <code>transform_validation</code>؟",
    options: [
      "لأن <code>DataLoader</code> يمنع استخدام التحويلات العشوائية مع التحقق والاختبار برمجياً",
      "لزيادة تنوّع التدريب (Augmentation) مع إبقاء التقييم ثابتاً",
      "لأن صور التحقق والاختبار أبعادها أصلاً <code>227×227</code> ولا تحتاج قصاً",
      "لأن <code>RandomCrop</code> تضاعف عدد صور التحقق وتفسد حساب الدقة"
    ],
    answer: 1,
    explain: "زيادة البيانات العشوائية تفيد التدريب فقط، أما التقييم فيجب أن يكون حتمياً على نفس الصور."
  },
  {
    q: "ماذا تفعل <code>transforms.ToTensor()</code> عند تطبيقها على صورة PIL أبعادها <code>(227, 227, 3)</code> وقيمها <code>[0..255]</code>؟",
    options: [
      "تحولها إلى Tensor بأبعاد <code>(227, 227, 3)</code> وتبقي القيم في <code>[0..255]</code>",
      "تحولها إلى مصفوفة NumPy ثنائية الأبعاد بدون قنوات",
      "تحولها لـ <code>(3, 227, 227)</code> وتطبعها في <code>[0.0, 1.0]</code>",
      "تطبّعها باستخدام المتوسط والانحراف المعياري لـ CIFAR-10 تلقائياً"
    ],
    answer: 2,
    explain: "تعيد <code>ToTensor</code> ترتيب الأبعاد إلى <code>(C, H, W)</code> وتعيد قياس القيم إلى المجال العشري <code>[0, 1]</code>."
  },
  {
    q: "في كود <code>CIFAR-10</code>، لماذا مررنا <code>transform_train</code> لـ <code>trainset</code> و <code>transform_validation</code> لـ <code>validset</code> رغم أن كليهما يأخذ <code>train=True</code>؟",
    options: [
      "لأن <code>CIFAR10</code> لا تحتوي على قسم اختبار منفصل برمجياً",
      "لتدريب الشبكة على 100,000 صورة بدلاً من 50,000 صورة",
      "لأن <code>SubsetRandomSampler</code> يشترط وجود كائني Dataset مختلفين بالقيم",
      "لتطبيق Augmentation على التدريب وتحويلات ثابتة على التحقق"
    ],
    answer: 3,
    explain: "كلاهما يشير إلى بيانات التدريب الـ 50,000، لكن يُقسّمان بالفهارس (90% تدريب، 10% تحقق) بتحويلات مختلفة."
  },
  {
    q: "في <code>get_train_valid_loader</code> مع <code>valid_size=0.1</code> و <code>num_train=50000</code>، كم صورة تُخصص للتحقق وكم للتدريب؟",
    options: [
      "<code>5000</code> للتحقق و <code>45000</code> للتدريب",
      "<code>10000</code> للتحقق و <code>40000</code> للتدريب",
      "<code>500</code> للتحقق و <code>49500</code> للتدريب",
      "<code>50000</code> لكليهما بالتساوي"
    ],
    answer: 0,
    explain: "<code>split = int(np.floor(0.1 * 50000)) = 5000</code>؛ الفهارس <code>[:5000]</code> للتحقق و<code>[5000:]</code> للتدريب."
  },
  {
    q: "لماذا استخدمنا <code>np.random.seed(random_seed)</code> قبل <code>np.random.shuffle(indices)</code>؟",
    options: [
      "لتوليد صور عشوائية جديدة داخل مجموعة <code>CIFAR-10</code>",
      "لضمان نفس تقسيم التدريب والتحقق عند إعادة التشغيل",
      "لمنع حدوث <code>Overfitting</code> أثناء التدريب على الشبكة",
      "لأن <code>SubsetRandomSampler</code> لا تعمل بدون بذرة عشوائية"
    ],
    answer: 1,
    explain: "تثبيت البذرة العشوائية يجعل خلط الفهارس متطابقاً عند إعادة التشغيل لمقارنة التجارب بعدالة."
  },
  {
    q: "ما هو الغرض الرئيسي من إدخال مرحلة <code>Validation</code> في نهاية كل <code>Epoch</code> بالتعلم العميق؟",
    options: [
      "تحديث أوزان الشبكة باستخدام <code>optimizer.step()</code> على بيانات جديدة",
      "استبدال مرحلة الاختبار النهائي <code>Testing</code> بالكامل قبل الانتهاء",
      "مراقبة الأداء مبكراً لاكتشاف <code>Overfitting</code> و<code>Underfitting</code>",
      "زيادة حجم الدفعة <code>batch_size</code> تلقائياً في كل Epoch"
    ],
    answer: 2,
    explain: "في الشبكات الكبيرة قد يستغرق التدريب طويلاً، لذا نراقب الجودة بعد كل Epoch عبر التحقق."
  },
  {
    q: "ما الفرق الأساسي بين <code>Validation</code> و <code>Testing</code> كما ورد في الجلسة 6؟",
    options: [
      "يُجرى <code>Testing</code> في نهاية كل Epoch، و<code>Validation</code> مرة واحدة بالبداية",
      "<code>Validation</code> يحدّث الأوزان و<code>Testing</code> لا يحدّثها أبداً",
      "<code>Validation</code> يستخدم <code>transform_train</code> و<code>Testing</code> يستخدم <code>transform_test</code>",
      "<code>Validation</code> بنهاية كل Epoch و<code>Testing</code> بعد كل الـ Epochs"
    ],
    answer: 3,
    explain: "هذا هو الفارق الزمني والوظيفي المحدد نصاً في مقدمة قسم DataLoader."
  },
  {
    q: "أي من المؤشرات التالية يدل على أن النموذج يعاني من <strong>Overfitting</strong>؟",
    options: [
      "<code>Train loss</code> منخفض و<code>Validation loss</code> يرتفع بفجوة كبيرة",
      "ارتفاع كل من <code>Train loss</code> و <code>Validation loss</code> مع بقاء الدقة منخفضة",
      "انخفاض <code>Train loss</code> و <code>Validation loss</code> معاً بشكل متقارب جداً",
      "ثبات <code>Validation accuracy</code> عند 95% بينما <code>Train accuracy</code> عند 40%"
    ],
    answer: 0,
    explain: "في Overfitting يتعلم النموذج ضجيج التدريب وشواذه فيبدع عليه ويفشل في التعميم على بيانات التحقق."
  },
  {
    q: "أي من المؤشرات التالية يدل على حدوث <strong>Underfitting</strong>؟",
    options: [
      "ارتفاع <code>Train accuracy</code> إلى 99% وانخفاض <code>Validation accuracy</code> إلى 50%",
      "بقاء <code>Train loss</code> مرتفعاً وضعف الدقة بالتدريب والتحقق",
      "انخفاض <code>Train loss</code> إلى الصفر بسرعة فائقة في الـ Epoch الأول",
      "ارتفاع <code>Validation loss</code> فقط بعد Epoch 10 مع ثبات التدريب"
    ],
    answer: 1,
    explain: "يعني Underfitting أن النموذج أبسط من اللازم أو لم يتدرب كفاية لالتقاط أنماط بيانات التدريب أصلاً."
  },
  {
    q: "أي من الإجراءات التالية يُعد علاجاً لـ <strong>Overfitting</strong> وليس لـ <strong>Underfitting</strong>؟",
    options: [
      "زيادة تعقيد الشبكة وإضافة طبقات التفافية جديدة",
      "التدريب لعدد <code>Epochs</code> أكبر لتحسين ملاءمة البيانات",
      "<code>Dropout</code> و <code>Early stopping</code> وزيادة <code>Augmentation</code>",
      "تقليل نسبة <code>Dropout</code> إذا كانت مفرطة وتمنع التعلم"
    ],
    answer: 2,
    explain: "الـ Overfitting يُعالج بتقليل التعقيد، وإضافة <code>Dropout</code>، وتنويع البيانات، والإيقاف المبكر؛ والعكس لـ Underfitting."
  },
  {
    q: "كيف نعالج مشكلة <strong>Underfitting</strong> إذا كان النموذج مزوداً بطبقات <code>Dropout</code>؟",
    options: [
      "زيادة نسبة <code>Dropout</code> إلى 0.9 وتقليل عدد الـ Epochs",
      "إضافة المزيد من <code>RandomCrop</code> وتقليل عدد الطبقات",
      "تطبيق <code>Early stopping</code> في الـ Epoch الثاني مباشرة",
      "تقليل <code>Dropout</code> المفرط وزيادة التعقيد وعدد الـ Epochs"
    ],
    answer: 3,
    explain: "الإفراط في <code>Dropout</code> يمنع النموذج من التعلم أصلاً؛ تقليله مع زيادة التعقيد والـ Epochs يعالج Underfitting."
  },
  {
    q: "لماذا اضطررنا لفك التطبيع <code>image * std + mean</code> ثم <code>image.permute(1, 2, 0)</code> عند عرض عينة؟",
    options: [
      "لإرجاع <code>[0,1]</code> وتبديل الأبعاد من <code>(C,H,W)</code> إلى <code>(H,W,C)</code>",
      "لتحويل الصورة من <code>BGR</code> إلى <code>RGB</code> وزيادة سطوعها",
      "لأن مجموعة <code>CIFAR-10</code> مخزنة أصلاً بفضاء <code>LAB</code>",
      "لتطبيق <code>MaxPool2d</code> على العينة قبل عرضها في Matplotlib"
    ],
    answer: 0,
    explain: "صور PyTorch مطبّعة وبصيغة <code>(C, H, W)</code>، بينما <code>imshow</code> تتوقع <code>(H, W, C)</code> في <code>[0, 1]</code>."
  },
  {
    q: "في بنية <code>Model(nn.Module)</code> بالجلسة 6، أي مجموعات التفافية تحتوي على <code>MaxPool2d</code>؟",
    options: [
      "جميع المجموعات الخمس تحتوي على <code>MaxPool2d</code> دون استثناء",
      "<code>group1, group2, group5</code> فقط (دون <code>3, 4</code>)",
      "<code>group3, group4</code> فقط تحتويان على <code>MaxPool2d</code> في نهايتهما",
      "المجموعات الخطية <code>linear1, linear2</code> هي التي تحتوي على <code>MaxPool2d</code>"
    ],
    answer: 1,
    explain: "تتبع الشبكة معمارية AlexNet: <code>group1, 2, 5</code> تنتهي بـ <code>MaxPool2d(3, stride=2)</code>، و<code>3, 4</code> بدون Pooling."
  },
  {
    q: "ما هو الترتيب الدقيق للعمليات داخل <code>group1</code> في شبكة الجلسة 6؟",
    options: [
      "<code>Conv2d → BatchNorm2d → ReLU → MaxPool2d</code>",
      "<code>Conv2d → MaxPool2d → ReLU → BatchNorm2d</code>",
      "<code>BatchNorm2d → Conv2d → Dropout → ReLU</code>",
      "<code>ReLU → Conv2d → BatchNorm2d → MaxPool2d</code>"
    ],
    answer: 0,
    explain: "ذُكر هذا التسلسل صراحةً في الخلية 12: <code>convolution -&gt; normalization -&gt; ReLU -&gt; max pooling</code>."
  },
  {
    q: "في دالة <code>forward</code>، ما وظيفة السطر <code>x = x.reshape(x.size(0), -1)</code>؟",
    options: [
      "تغيير حجم الدفعة من <code>128</code> إلى <code>9216</code> في كل خطوة",
      "تطبيق <code>Dropout</code> بنسبة 50% على خرائط الميزات مباشرة",
      "تحويل الخرج 4D إلى <code>(batch_size, 9216)</code> للطبقة الخطية",
      "تحويل التنسور إلى مصفوفة NumPy لحساب الخسارة"
    ],
    answer: 2,
    explain: "الطبقات الخطية <code>nn.Linear(9216, 4096)</code> تتطلب مدخلاً ثنائي الأبعاد <code>(batch_size, features)</code>."
  },
  {
    q: "لماذا تساوي قيمة الإخراج في الطبقة الأخيرة <code>nn.Linear(4096, 10)</code> الرقم <code>10</code> وليس <code>1</code>؟",
    options: [
      "لأننا ندرّب النموذج لـ 10 <code>Epochs</code> متتالية في الجلسة",
      "لأن نسبة التحقق <code>valid_size</code> هي 10% من البيانات",
      "لأن <code>Dropout</code> يحذف 90% من المخارج ويبقي 10% فقط",
      "لأن <code>CIFAR-10</code> تحتوي 10 أصناف مختلفة"
    ],
    answer: 3,
    explain: "كل عصبون في الطبقة الأخيرة يقابل فئة من فئات CIFAR-10 العشر، وتأخذ <code>CrossEntropyLoss</code> هذه القيم مباشرة."
  },
  {
    q: "في دالة الخسارة <code>nn.CrossEntropyLoss()</code>، لماذا لم نضع طبقة <code>Softmax</code> في نهاية <code>linear3</code>؟",
    options: [
      "لأنها تطبّق <code>LogSoftmax</code> و<code>NLLLoss</code> داخلياً",
      "لأن المحسّن <code>Adam</code> يرفض العمل مع طبقات <code>Softmax</code>",
      "لأن دالة <code>ReLU</code> في <code>linear3</code> تقوم بعمل <code>Softmax</code>",
      "لأننا نستخدم دالة <code>Sigmoid</code> ضمنياً في <code>forward</code>"
    ],
    answer: 0,
    explain: "تمرير خرج <code>Softmax</code> إلى <code>CrossEntropyLoss</code> يُعد خطأً شائعاً لأنه يطبّق Softmax مرتين."
  },
  {
    q: "ماذا يحدث إذا نسينا استدعاء <code>optimizer.zero_grad()</code> داخل حلقة التدريب في PyTorch؟",
    options: [
      "تصبح جميع الأوزان مساوية للصفر بعد الدفعة الأولى مباشرة",
      "تتراكم التدرجات عبر الدفعات ويفسد تحديث الأوزان",
      "يرفع PyTorch استثناء <code>GradientAccumulationError</code> فوراً",
      "تتوقف دالة <code>loss.backward()</code> عن حساب المشتقات الجزئية"
    ],
    answer: 1,
    explain: "يقوم PyTorch بجمع التدرجات افتراضياً؛ لذا يجب تصفيرها بـ <code>zero_grad()</code> قبل كل خطوة <code>backward()</code>."
  },
  {
    q: "ما الترتيب الإلزامي لخطوات التحديث الثلاث في حلقة التدريب؟",
    options: [
      "<span class='ltr'><code>loss.backward()</code> → <code>optimizer.zero_grad()</code> → <code>optimizer.step()</code></span>",
      "<span class='ltr'><code>optimizer.step()</code> → <code>loss.backward()</code> → <code>optimizer.zero_grad()</code></span>",
      "<span class='ltr'><code>optimizer.zero_grad()</code> → <code>loss.backward()</code> → <code>optimizer.step()</code></span>",
      "<span class='ltr'><code>optimizer.zero_grad()</code> → <code>optimizer.step()</code> → <code>loss.backward()</code></span>"
    ],
    answer: 2,
    explain: "تصفير التدرجات القديمة، ثم حساب التدرجات الجديدة، ثم تحديث الأوزان بناءً عليها."
  },
  {
    q: "ماذا يُرجع السطر <code>_, pred = torch.max(outputs.data, 1)</code>؟",
    options: [
      "يخزن أعلى احتمال في <code>pred</code> ويتجاهل رقم الصنف تماماً",
      "يحسب دقة الخسارة المتوسطة للدفعة كاملة في متغير واحد",
      "يجمع القيم على محور الدفعة <code>dim=0</code> بدلاً من الأصناف",
      "يتجاهل القيمة العظمى ويخزن مؤشر الصنف بـ <code>pred</code>"
    ],
    answer: 3,
    explain: "تعيد <code>torch.max(..., 1)</code> زوجاً <code>(max_values, argmax_indices)</code>؛ الفهرس هو الصنف المتوقع."
  },
  {
    q: "كيف نحسب عدد التوقعات الصحيحة عبر <code>running_correct += (pred == labels).sum().item()</code>؟",
    options: [
      "نجمع <code>True</code> ونحول التنسور لرقم Python بـ <code>.item()</code>",
      "نضرب <code>pred</code> في <code>labels</code> ثم نقسم على 100 لحساب النسبة",
      "نستخدم <code>.item()</code> لتحويل قائمة 128 رقماً إلى مصفوفة NumPy",
      "نطرح <code>pred</code> من <code>labels</code> ونأخذ القيمة المطلقة للفرق"
    ],
    answer: 0,
    explain: "تُحوّل <code>.item()</code> تنسور من عنصر واحد إلى عدد Python عادي لتفادي بقاء التنسورات في الذاكرة."
  },
  {
    q: "لماذا نستخدم <code>with torch.no_grad():</code> في حلقة التحقق (Validation) داخل الخلية 17؟",
    options: [
      "لإيقاف طبقات <code>Dropout</code> تلقائياً (وهو نفس عمل <code>eval</code>)",
      "لإيقاف تتبّع التدرجات وتوفير الذاكرة بالتحقق",
      "لتصفير تدرجات الـ Optimizer قبل بدء الـ Epoch التالي",
      "لتحويل التنسورات تلقائياً من CPU إلى ذاكرة GPU"
    ],
    answer: 1,
    explain: "يمنع <code>no_grad()</code> تتبّع العمليات للاشتقاق التلقائي (Autograd) لأننا لا نحتاج <code>backward()</code> في التحقق."
  },
  {
    q: "في حلقة التحقق، لماذا كتبنا <code>del images, labels, outputs</code> بعد حساب <code>correct</code>؟",
    options: [
      "لحذف صور التحقق الخاطئة من القرص الصلب نهائياً",
      "لتصفير دالة الخسارة <code>criterion</code> بعد انتهاء التحقق",
      "لتحرير ذاكرة كرت الشاشة من تنسورات الدفعة فوراً",
      "لإيقاف تدريب الشبكة تلقائياً إذا انخفضت الدقة"
    ],
    answer: 2,
    explain: "حذف التنسورات الوسيطة بعد كل دفعة يقلل استهلاك الذاكرة أثناء حلقة التحقق."
  },
  {
    q: "لماذا نحفظ <code>model.state_dict()</code> في <code>torch.save(model.state_dict(), path)</code> بدلاً من كائن <code>model</code> كاملاً؟",
    options: [
      "لأن <code>torch.save</code> لا تدعم حفظ كائنات <code>nn.Module</code> أبداً",
      "لأن <code>state_dict()</code> يحفظ صور <code>CIFAR-10</code> مع النموذج",
      "لأن حفظ <code>state_dict()</code> يحذف طبقات <code>Dropout</code> نهائياً",
      "لحفظ قاموس الأوزان فقط دون الارتباط بمسار الصنف"
    ],
    answer: 3,
    explain: "حفظ الأوزان فقط (<code>state_dict</code>) هو الممارسة القياسية في PyTorch لمرونتها وأمانها عند إعادة التحميل."
  },
  {
    q: "لماذا ننقل كل من <code>model</code> و <code>images</code> و <code>labels</code> إلى <code>'cuda'</code> عند توفرها؟",
    options: [
      "لأن النموذج والبيانات يجب أن يكونا على نفس الجهاز وإلا يحدث خطأ",
      "لأن <code>CIFAR-10</code> لا تتحمل من الإنترنت دون وجود كرت GPU",
      "لأن المحسّن <code>Adam</code> يعمل على <code>cuda</code> فقط برمجياً",
      "لتحويل نوع البيانات تلقائياً من <code>float32</code> إلى <code>float64</code>"
    ],
    answer: 0,
    explain: "إذا كان النموذج على <code>cuda</code> والبيانات على <code>cpu</code> (أو العكس)، يرمي PyTorch خطأ عدم تطابق الأجهزة."
  }
];
