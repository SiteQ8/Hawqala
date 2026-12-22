<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="Hawqala">
  </picture>
</p>
<!-- /logo -->

# الحوقلة | Hawqala

<p align="center">لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ</p>

<p align="center">There is no power nor strength except with Allah</p>

A page about this phrase in Arabic and English, side by side: what it means, what has been narrated about it, its virtues and when to say it, with a counter for repeating it. It is online at [siteq8.github.io/Hawqala](https://siteq8.github.io/Hawqala/).

![The phrase, its meaning and the counter](docs/about/shot-ar.webp)

## What is in it

| Part | Content |
|------|---------|
| المعنى | The meaning of the phrase and of its two words, ḥawl and quwwa |
| الأحاديث | Five hadiths and one verse, each with its translation and the book it is taken from |
| الفضائل | Eight virtues |
| متى تقال | Ten occasions for saying it |
| العداد | A counter with a target of 33, 100, 500 or 1,000. The phone vibrates with each press where the browser allows it, and for longer at the target. The count is not kept after the page is closed. |

## The narrations and where they come from

| Text | Source given on the page |
|------|--------------------------|
| كنز من كنوز الجنة | Sahih al-Bukhari 4205, Sahih Muslim 2704 |
| دواء من تسعة وتسعين داء، أيسرها الهم | Al-Mustadrak, al-Hakim |
| باب من أبواب الجنة | Sunan al-Tirmidhi 3581 |
| دواء من تسعة وتسعين داء | Al-Faraj ba'd al-Shiddah, Ibn Abi al-Dunya |
| لا ملجأ ولا منجا من الله إلا إليه | 'Amal al-Yawm wa al-Laylah 598, al-Nasa'i |
| الباقيات الصالحات | Surah al-Kahf 18:46 |

The page names the source of each narration and does not state its grade. For that, and for religious rulings, ask a scholar. To correct a text or a source, use the [correction form](https://github.com/SiteQ8/Hawqala/issues/new?template=hadith_correction.md).

## Run it

One file of HTML, CSS and JavaScript with no build step. It loads its Arabic and English typefaces from Google Fonts.

```bash
git clone https://github.com/SiteQ8/Hawqala.git
cd Hawqala
python3 -m http.server 8000 --directory docs
```

Then open `http://localhost:8000`.

<p align="center">لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ</p>

<!-- about -->
## About

Hawqala is a page about the phrase “La hawla wa la quwwata illa billah”, in Arabic and English. It gives its meaning, what has been narrated about it and when to say it, with a counter for repeating it. It is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. The page can be read in two languages at home or in a class, then used on the phone to count to 33, 100, 500 or 1,000.

<div dir="rtl">

## عن الأداة

الحوقلة صفحة عن قول «لا حول ولا قوة إلا بالله» بالعربية والإنجليزية، فيها معناه وما ورد فيه ومتى يقال وعداد للذكر.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت.

تصلح الصفحة للقراءة بلغتين في البيت أو في الفصل، ثم للعد على الهاتف حتى 33 أو 100 أو 500 أو 1000.

</div>
<!-- /about -->

## License

The code is under the [MIT License](LICENSE).
