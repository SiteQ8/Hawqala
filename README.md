# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> Hawqala

<!-- film -->
![Ten seconds of Hawqala: the count stands at 28 and five presses take it to 33 and close the ring, then the meaning of the phrase in Arabic and English, then the first hadith about it with its book](docs/about/flow.gif)

The meaning of “La hawla wa la quwwata illa billah” and when to say it, with a counter.

**[Open it](https://siteq8.github.io/Hawqala/)** | [How it works](https://siteq8.github.io/Hawqala/about/en/) | [بالعربية](#بالعربية)
<!-- /film -->

<p align="center">لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ</p>

<p align="center">There is no power nor strength except with Allah</p>

A page about this phrase in Arabic and English, side by side: what it means, what has been narrated about it, its virtues and when to say it, with a counter for repeating it.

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

One file of HTML, CSS and JavaScript with no build step. Its typefaces are in `docs/about/fonts`, so it asks nothing of the network.

```bash
git clone https://github.com/SiteQ8/Hawqala.git
cd Hawqala
python3 -m http.server 8000 --directory docs
```

Then open `http://localhost:8000`.

<p align="center">لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ</p>

<!-- about -->
Hawqala is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<div dir="rtl">

## بالعربية

<!-- film-ar -->
معنى «لا حول ولا قوة إلا بالله» ومتى تقال، مع عداد.

**[افتحها](https://siteq8.github.io/Hawqala/)** | [شرحها](https://siteq8.github.io/Hawqala/about/)
<!-- /film-ar -->

صفحة عن قول «لا حول ولا قوة إلا بالله» بالعربية والإنجليزية جنبا إلى جنب، تبدأ بالعبارة وعدادها ثم معنى كلمتيها وما ورد فيها من الأحاديث وفضائلها ومتى تقال، وتحت كل حديث الكتاب الذي نقل عنه بلا ذكر لدرجته، فاسأل أهل العلم عنها، ومن وجد خطأ في نص أو مصدر فليرسل الصواب من [صفحة التصحيح](https://github.com/SiteQ8/Hawqala/issues/new?template=hadith_correction.md).

الحوقلة من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

</div>
<!-- /about -->

## License

The code is under the [MIT License](LICENSE).
