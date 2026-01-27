/**
 * خادم MCP عربي - مثال تعليمي شامل
 * =================================
 * 
 * هذا الخادم يوضح كيفية إنشاء خادم MCP باستخدام TypeScript
 * مع أدوات وموارد وقوالب باللغة العربية
 * 
 * @author Clawdbot
 * @license MIT
 */

import { McpServer } from '@modelcontextprotocol/server';
import { StdioServerTransport } from '@modelcontextprotocol/server';
import { z } from 'zod';

// ═══════════════════════════════════════════════════════════════
// إنشاء الخادم
// ═══════════════════════════════════════════════════════════════

const server = new McpServer({
    name: 'arabic-mcp-server',
    version: '1.0.0',
});

// ═══════════════════════════════════════════════════════════════
// الأدوات (Tools) - الإجراءات التي يمكن للنموذج تنفيذها
// ═══════════════════════════════════════════════════════════════

/**
 * أداة: حاسبة الجمل (حساب قيمة الحروف)
 * تحسب القيمة العددية للحروف العربية حسب حساب الجُمَّل
 */
server.registerTool(
    'abjad-calculator',
    {
        title: 'حاسبة الجُمَّل',
        description: 'حساب القيمة العددية للكلمات العربية حسب حساب الجُمَّل التقليدي',
        inputSchema: {
            text: z.string().describe('النص العربي المراد حساب قيمته'),
        },
    },
    async ({ text }) => {
        // جدول قيم حروف الجُمَّل
        const abjadValues: Record<string, number> = {
            'ا': 1, 'أ': 1, 'إ': 1, 'آ': 1,
            'ب': 2,
            'ج': 3,
            'د': 4,
            'ه': 5, 'ة': 5,
            'و': 6,
            'ز': 7,
            'ح': 8,
            'ط': 9,
            'ي': 10, 'ى': 10,
            'ك': 20,
            'ل': 30,
            'م': 40,
            'ن': 50,
            'س': 60,
            'ع': 70,
            'ف': 80,
            'ص': 90,
            'ق': 100,
            'ر': 200,
            'ش': 300,
            'ت': 400,
            'ث': 500,
            'خ': 600,
            'ذ': 700,
            'ض': 800,
            'ظ': 900,
            'غ': 1000,
        };

        let total = 0;
        const breakdown: string[] = [];

        for (const char of text) {
            if (abjadValues[char]) {
                total += abjadValues[char];
                breakdown.push(`${char}=${abjadValues[char]}`);
            }
        }

        const result = {
            النص: text,
            القيمة_الإجمالية: total,
            التفصيل: breakdown.join(' + '),
        };

        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(result, null, 2),
                },
            ],
        };
    }
);

/**
 * أداة: محول التاريخ الهجري
 * تحويل بين التاريخ الميلادي والهجري
 */
server.registerTool(
    'hijri-converter',
    {
        title: 'محول التاريخ الهجري',
        description: 'تحويل التاريخ من الميلادي إلى الهجري أو العكس',
        inputSchema: {
            year: z.number().describe('السنة'),
            month: z.number().min(1).max(12).describe('الشهر (1-12)'),
            day: z.number().min(1).max(31).describe('اليوم (1-31)'),
            direction: z.enum(['to_hijri', 'to_gregorian']).describe('اتجاه التحويل: to_hijri أو to_gregorian'),
        },
    },
    async ({ year, month, day, direction }) => {
        // خوارزمية تقريبية للتحويل
        let result: { year: number; month: number; day: number };
        
        if (direction === 'to_hijri') {
            // تحويل من ميلادي إلى هجري (تقريبي)
            const jd = Math.floor((1461 * (year + 4800 + Math.floor((month - 14) / 12))) / 4) +
                       Math.floor((367 * (month - 2 - 12 * Math.floor((month - 14) / 12))) / 12) -
                       Math.floor((3 * Math.floor((year + 4900 + Math.floor((month - 14) / 12)) / 100)) / 4) +
                       day - 32075;
            
            const l = jd - 1948440 + 10632;
            const n = Math.floor((l - 1) / 10631);
            const l2 = l - 10631 * n + 354;
            const j = Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) +
                     Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
            const l3 = l2 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
                      Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
            
            result = {
                year: 30 * n + j - 30,
                month: Math.floor((24 * l3) / 709),
                day: l3 - Math.floor((709 * Math.floor((24 * l3) / 709)) / 24),
            };
        } else {
            // تحويل من هجري إلى ميلادي (تقريبي)
            const jd = Math.floor((11 * year + 3) / 30) + 354 * year + 30 * month -
                       Math.floor((month - 1) / 2) + day + 1948440 - 385;
            
            const l = jd + 68569;
            const n = Math.floor((4 * l) / 146097);
            const l2 = l - Math.floor((146097 * n + 3) / 4);
            const i = Math.floor((4000 * (l2 + 1)) / 1461001);
            const l3 = l2 - Math.floor((1461 * i) / 4) + 31;
            const j = Math.floor((80 * l3) / 2447);
            
            result = {
                day: l3 - Math.floor((2447 * j) / 80),
                month: j + 2 - 12 * Math.floor(j / 11),
                year: 100 * (n - 49) + i + Math.floor(j / 11),
            };
        }

        const الأشهر_الهجرية = [
            'محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني',
            'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان',
            'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
        ];

        const الأشهر_الميلادية = [
            'يناير', 'فبراير', 'مارس', 'أبريل',
            'مايو', 'يونيو', 'يوليو', 'أغسطس',
            'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
        ];

        const output = direction === 'to_hijri' 
            ? `${result.day} ${الأشهر_الهجرية[result.month - 1]} ${result.year} هـ`
            : `${result.day} ${الأشهر_الميلادية[result.month - 1]} ${result.year} م`;

        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        المدخل: `${day}/${month}/${year}`,
                        الاتجاه: direction === 'to_hijri' ? 'إلى الهجري' : 'إلى الميلادي',
                        النتيجة: output,
                        تفاصيل: result,
                    }, null, 2),
                },
            ],
        };
    }
);

/**
 * أداة: مُعرب النصوص
 * يحلل الجملة العربية ويعطي إعرابها
 */
server.registerTool(
    'arabic-parser',
    {
        title: 'مُعرب النصوص',
        description: 'تحليل إعرابي مبسط للجمل العربية',
        inputSchema: {
            sentence: z.string().describe('الجملة المراد إعرابها'),
        },
    },
    async ({ sentence }) => {
        // تحليل مبسط - يمكن توسيعه لاحقاً
        const words = sentence.split(/\s+/);
        const analysis: Array<{ الكلمة: string; الإعراب_المحتمل: string }> = [];

        // قواعد إعرابية مبسطة
        const verbPrefixes = ['ي', 'ت', 'أ', 'ن'];
        const pronounSuffixes = ['ه', 'ها', 'هم', 'هن', 'ك', 'كم', 'كن', 'نا', 'ني'];

        words.forEach((word, index) => {
            let إعراب = 'اسم';

            // التعرف على الأفعال
            if (word.startsWith('ال')) {
                إعراب = 'اسم معرفة بأل';
            } else if (verbPrefixes.some(p => word.startsWith(p)) && word.length > 3) {
                إعراب = 'فعل مضارع';
            } else if (word.endsWith('ت') || word.endsWith('ا') || word.endsWith('وا')) {
                إعراب = 'فعل ماضٍ (محتمل)';
            } else if (index === 0) {
                إعراب = 'مبتدأ (محتمل)';
            } else if (index === words.length - 1) {
                إعراب = 'خبر أو مفعول به (محتمل)';
            }

            // الحروف الشائعة
            const حروف = ['في', 'من', 'إلى', 'على', 'عن', 'مع', 'و', 'أو', 'ثم', 'إن', 'أن', 'لأن', 'كي', 'حتى'];
            if (حروف.includes(word)) {
                إعراب = 'حرف';
            }

            analysis.push({
                الكلمة: word,
                الإعراب_المحتمل: إعراب,
            });
        });

        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        الجملة: sentence,
                        عدد_الكلمات: words.length,
                        التحليل: analysis,
                        ملاحظة: 'هذا تحليل مبسط تقريبي وليس إعراباً كاملاً',
                    }, null, 2),
                },
            ],
        };
    }
);

/**
 * أداة: مولد القصائد
 * يولد قصيدة بسيطة على وزن معين
 */
server.registerTool(
    'poem-generator',
    {
        title: 'مولد القصائد',
        description: 'توليد أبيات شعرية بسيطة على قافية محددة',
        inputSchema: {
            topic: z.string().describe('موضوع القصيدة'),
            rhyme: z.string().describe('الحرف الأخير للقافية'),
            verses: z.number().min(2).max(10).describe('عدد الأبيات المطلوبة'),
        },
    },
    async ({ topic, rhyme, verses }) => {
        // قوالب شعرية بسيطة
        const templates: Record<string, string[]> = {
            'ر': [
                'قلبي إليك يميل *** والشوق فيه كبير',
                'نور العيون ينير *** طريق من يسير',
                'والصبر عند الأمور *** خير لمن يصبر',
            ],
            'ل': [
                'يا ليل طِل أو قصُر *** والقلب منك عليل',
                'هذا الجمال دليل *** على الإله الجليل',
                'والعمر يمضي قليل *** فاغتنم الأجمل',
            ],
            'م': [
                'السلام على الكرام *** أهل الوفاء الدائم',
                'بالعلم نرقى دوام *** والجهل داء عظيم',
                'خير الأنام إمام *** محمد خير نبي',
            ],
        };

        let أبيات = templates[rhyme] || [
            `في ${topic} نجد الكمال`,
            `وللقلوب به اتصال`,
            `فسبحان من به الجلال`,
        ];

        // تخصيص حسب عدد الأبيات المطلوب
        while (أبيات.length < verses) {
            أبيات.push(`... (بيت إضافي في ${topic})`);
        }
        أبيات = أبيات.slice(0, verses);

        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        الموضوع: topic,
                        القافية: rhyme,
                        القصيدة: أبيات,
                        ملاحظة: 'هذه أبيات تجريبية - القصيدة الحقيقية تحتاج شاعراً!',
                    }, null, 2),
                },
            ],
        };
    }
);

/**
 * أداة: البحث في القرآن الكريم
 * البحث عن كلمات أو آيات في القرآن
 */
server.registerTool(
    'quran-search',
    {
        title: 'البحث في القرآن الكريم',
        description: 'البحث عن كلمات أو عبارات في القرآن الكريم',
        inputSchema: {
            query: z.string().describe('الكلمة أو العبارة المراد البحث عنها'),
        },
    },
    async ({ query }) => {
        // نماذج آيات للتوضيح (في التطبيق الحقيقي ستكون قاعدة بيانات كاملة)
        const sampleVerses = [
            { سورة: 'الفاتحة', آية: 1, نص: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ' },
            { سورة: 'الفاتحة', آية: 2, نص: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ' },
            { سورة: 'البقرة', آية: 255, نص: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ' },
            { سورة: 'الإخلاص', آية: 1, نص: 'قُلْ هُوَ اللَّهُ أَحَدٌ' },
            { سورة: 'الإخلاص', آية: 2, نص: 'اللَّهُ الصَّمَدُ' },
            { سورة: 'الناس', آية: 1, نص: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ' },
        ];

        const results = sampleVerses.filter(v => v.نص.includes(query));

        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        البحث: query,
                        عدد_النتائج: results.length,
                        النتائج: results,
                        ملاحظة: 'هذا نموذج توضيحي - للبحث الكامل استخدم API قرآني متخصص',
                    }, null, 2),
                },
            ],
        };
    }
);

// ═══════════════════════════════════════════════════════════════
// الموارد (Resources) - البيانات التي يمكن قراءتها
// ═══════════════════════════════════════════════════════════════

/**
 * مورد: الحكم العربية
 */
server.registerResource(
    'arabic-proverbs',
    'wisdom://arabic/proverbs',
    {
        title: 'الحكم والأمثال العربية',
        description: 'مجموعة من الحكم والأمثال العربية الشهيرة',
        mimeType: 'application/json',
    },
    async (uri) => {
        const حكم = [
            { الحكمة: 'العلم في الصغر كالنقش في الحجر', المعنى: 'ما يُتعلم في الصغر يبقى راسخاً' },
            { الحكمة: 'من جد وجد ومن زرع حصد', المعنى: 'الاجتهاد يؤدي إلى النجاح' },
            { الحكمة: 'الصبر مفتاح الفرج', المعنى: 'الصبر يؤدي إلى الخير' },
            { الحكمة: 'في التأني السلامة وفي العجلة الندامة', المعنى: 'التروي خير من التسرع' },
            { الحكمة: 'رب أخٍ لك لم تلده أمك', المعنى: 'الصداقة الحقيقية كالأخوة' },
            { الحكمة: 'العقل زينة', المعنى: 'الحكمة والعقل أفضل زينة للإنسان' },
            { الحكمة: 'خير الكلام ما قل ودل', المعنى: 'الإيجاز في الكلام فضيلة' },
            { الحكمة: 'الوقت كالسيف إن لم تقطعه قطعك', المعنى: 'أهمية استغلال الوقت' },
        ];

        return {
            contents: [
                {
                    uri: uri.href,
                    mimeType: 'application/json',
                    text: JSON.stringify(حكم, null, 2),
                },
            ],
        };
    }
);

/**
 * مورد: قواعد النحو الأساسية
 */
server.registerResource(
    'arabic-grammar',
    'grammar://arabic/basics',
    {
        title: 'قواعد النحو العربي الأساسية',
        description: 'ملخص لأهم قواعد النحو العربي',
        mimeType: 'application/json',
    },
    async (uri) => {
        const قواعد = {
            الجملة_الاسمية: {
                التعريف: 'جملة تبدأ باسم',
                المكونات: ['مبتدأ', 'خبر'],
                مثال: 'العلمُ نورٌ',
            },
            الجملة_الفعلية: {
                التعريف: 'جملة تبدأ بفعل',
                المكونات: ['فعل', 'فاعل', 'مفعول به (إن وجد)'],
                مثال: 'قرأ الطالبُ الكتابَ',
            },
            علامات_الإعراب: {
                الرفع: ['الضمة', 'الواو', 'الألف'],
                النصب: ['الفتحة', 'الياء', 'الكسرة', 'الألف'],
                الجر: ['الكسرة', 'الياء', 'الفتحة'],
                الجزم: ['السكون', 'حذف النون', 'حذف حرف العلة'],
            },
        };

        return {
            contents: [
                {
                    uri: uri.href,
                    mimeType: 'application/json',
                    text: JSON.stringify(قواعد, null, 2),
                },
            ],
        };
    }
);

// ═══════════════════════════════════════════════════════════════
// القوالب (Prompts) - نماذج جاهزة للتفاعل
// ═══════════════════════════════════════════════════════════════

/**
 * قالب: تصحيح النص العربي
 */
server.registerPrompt(
    'text-correction',
    {
        title: 'مصحح النصوص العربية',
        description: 'قالب لتصحيح الأخطاء الإملائية والنحوية في النصوص العربية',
        argsSchema: {
            text: z.string().describe('النص المراد تصحيحه'),
        },
    },
    ({ text }) => ({
        messages: [
            {
                role: 'user',
                content: {
                    type: 'text',
                    text: `أنت مدقق لغوي عربي خبير. صحح النص التالي وأشر إلى الأخطاء:

النص:
${text}

المطلوب:
1. تصحيح الأخطاء الإملائية
2. تصحيح الأخطاء النحوية
3. تحسين الأسلوب إن أمكن
4. شرح كل تصحيح`,
                },
            },
        ],
    })
);

/**
 * قالب: شرح القصيدة
 */
server.registerPrompt(
    'poem-analysis',
    {
        title: 'شارح القصائد',
        description: 'قالب لشرح وتحليل القصائد العربية',
        argsSchema: {
            poem: z.string().describe('نص القصيدة'),
            poet: z.string().optional().describe('اسم الشاعر (اختياري)'),
        },
    },
    ({ poem, poet }) => ({
        messages: [
            {
                role: 'user',
                content: {
                    type: 'text',
                    text: `أنت ناقد أدبي متخصص في الشعر العربي. حلل القصيدة التالية:

${poet ? `الشاعر: ${poet}` : ''}

القصيدة:
${poem}

المطلوب:
1. شرح المفردات الصعبة
2. شرح الأبيات بيتاً بيتاً
3. تحديد البحر الشعري
4. تحليل الصور البلاغية
5. استخراج الفكرة العامة`,
                },
            },
        ],
    })
);

// ═══════════════════════════════════════════════════════════════
// تشغيل الخادم
// ═══════════════════════════════════════════════════════════════

async function main() {
    console.log('🚀 بدء تشغيل الخادم العربي...');
    console.log('═'.repeat(50));
    console.log('📦 الأدوات المتاحة (Tools):');
    console.log('   • abjad-calculator: حاسبة الجُمَّل');
    console.log('   • hijri-converter: محول التاريخ الهجري');
    console.log('   • arabic-parser: معرب النصوص');
    console.log('   • poem-generator: مولد القصائد');
    console.log('   • quran-search: البحث في القرآن');
    console.log('');
    console.log('📚 الموارد المتاحة (Resources):');
    console.log('   • arabic-proverbs: الحكم والأمثال');
    console.log('   • arabic-grammar: قواعد النحو');
    console.log('');
    console.log('📝 القوالب المتاحة (Prompts):');
    console.log('   • text-correction: مصحح لغوي');
    console.log('   • poem-analysis: شارح القصائد');
    console.log('═'.repeat(50));

    // استخدام stdio للتواصل مع العميل
    const transport = new StdioServerTransport();
    await server.connect(transport);
    
    console.log('✅ الخادم جاهز للاتصال!');
}

main().catch((error) => {
    console.error('❌ خطأ في تشغيل الخادم:', error);
    process.exit(1);
});
