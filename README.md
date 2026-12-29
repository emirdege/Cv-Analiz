# AI Resume Analyzer

Scores a resume from 0 to 100 for applicant tracking systems and shows what to fix.

<img src="docs/screenshot.png" alt="AI Resume Analyzer with an example result" width="760">

*Analysis of a made-up QA resume. The output shown is sample data.*

## What it does

- Gives an ATS score with strengths, gaps and missing skills.
- Suggests bullet points you can copy into the resume.
- Adjusts the feedback to one of 10 target roles, such as QA Engineer or Mobile Developer.
- Works in Turkish and English, for both the interface and the analysis.

## How it works

1. The browser sends the resume text, role and language to `POST /api/analyze-resume`.
2. The server asks the model for a fixed JSON format with a written scoring scale, so scores follow the same bands.
3. The answer is checked before it is shown: missing fields are rejected and the score is kept between 0 and 100.

Built with Next.js 14, TypeScript, Tailwind CSS, OpenRouter.

## Run it locally

You need Node.js 18.17 or newer and an [OpenRouter API key](https://openrouter.ai/keys).

```bash
git clone https://github.com/emirdege/Cv-Analiz.git
cd Cv-Analiz
npm install
cp .env.example .env.local
npm run dev
```

Add your key to `.env.local` before the last command, then open http://localhost:3000.

`MODEL_ID` is set to `openrouter/free`, which picks one of OpenRouter's free models. For steadier results, use any model ID from the [model list](https://openrouter.ai/models).

## Limits

- The score is an estimate by a language model, not the result of a real ATS, and can change between runs.
- It takes pasted text. There is no PDF upload.
- The app has no database, but the text is sent to the model provider you choose. Leave out personal details you do not want to share.

<details>
<summary><b>Türkçe</b></summary>
<br>

CV metnini 0 ile 100 arasında puanlar, güçlü yönleri, eksikleri ve eklenebilecek maddeleri gösterir. 10 hedef rol ve iki dil destekler. Puan bir yapay zeka tahminidir, gerçek bir ATS sonucu değildir.

</details>

## License

MIT
