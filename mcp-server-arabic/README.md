# 🌙 خادم MCP عربي

خادم Model Context Protocol (MCP) باللغة العربية - مثال تعليمي شامل يوضح كيفية إنشاء خادم MCP مع أدوات وموارد وقوالب عربية.

## 🚀 البداية السريعة

```bash
# تثبيت الاعتمادات
npm install

# تشغيل في وضع التطوير
npm run dev

# بناء المشروع
npm run build

# تشغيل النسخة المبنية
npm start
```

## 🔧 الأدوات المتاحة

### 1. abjad-calculator (حاسبة الجُمَّل)
حساب القيمة العددية للحروف العربية حسب حساب الجُمَّل التقليدي.

```json
{
  "tool": "abjad-calculator",
  "arguments": {
    "text": "محمد"
  }
}
```

### 2. hijri-converter (محول التاريخ الهجري)
تحويل التاريخ بين الميلادي والهجري.

```json
{
  "tool": "hijri-converter",
  "arguments": {
    "year": 2025,
    "month": 1,
    "day": 27,
    "direction": "to_hijri"
  }
}
```

### 3. arabic-parser (مُعرب النصوص)
تحليل إعرابي مبسط للجمل العربية.

```json
{
  "tool": "arabic-parser",
  "arguments": {
    "sentence": "الطالب يقرأ الكتاب"
  }
}
```

### 4. poem-generator (مولد القصائد)
توليد أبيات شعرية على قافية محددة.

```json
{
  "tool": "poem-generator",
  "arguments": {
    "topic": "الحب",
    "rhyme": "ر",
    "verses": 4
  }
}
```

### 5. quran-search (البحث في القرآن)
البحث عن كلمات في القرآن الكريم.

```json
{
  "tool": "quran-search",
  "arguments": {
    "query": "الله"
  }
}
```

## 📚 الموارد المتاحة

### 1. arabic-proverbs (الحكم العربية)
```
wisdom://arabic/proverbs
```
مجموعة من الحكم والأمثال العربية الشهيرة.

### 2. arabic-grammar (قواعد النحو)
```
grammar://arabic/basics
```
ملخص لأهم قواعد النحو العربي.

## 📝 القوالب المتاحة

### 1. تصحيح-النص
قالب لتصحيح الأخطاء الإملائية والنحوية.

### 2. شرح-قصيدة
قالب لشرح وتحليل القصائد العربية.

## 🏗️ هيكل المشروع

```
mcp-server-arabic/
├── src/
│   └── index.ts      # الكود الرئيسي
├── dist/             # الملفات المبنية
├── package.json
├── tsconfig.json
└── README.md
```

## 🔌 التكامل مع Claude Desktop

أضف هذا إلى ملف التكوين `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "خادم-عربي": {
      "command": "node",
      "args": ["/path/to/mcp-server-arabic/dist/index.js"]
    }
  }
}
```

## 📖 المزيد من المعلومات

- [مواصفات MCP](https://spec.modelcontextprotocol.io)
- [موقع MCP](https://modelcontextprotocol.io)
- [GitHub SDK](https://github.com/modelcontextprotocol/typescript-sdk)

## 📜 الرخصة

MIT

---

صنع بـ ❤️ بواسطة Clawdbot 🤖
