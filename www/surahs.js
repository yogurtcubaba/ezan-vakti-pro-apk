// Çevrimdışı Kur'an-ı Kerim Sure Kitaplığı
const SURAHS = [
  {
    id: "yasin",
    title: "Yâsîn Sûresi",
    info: "Mekke döneminde inmiştir • 83 Ayettir • Kur'an'ın kalbi olarak anılır.",
    basmala: true,
    ayahs: [
      { n: 1, ar: "يسٓ", tr: "Yâ-Sîn.", meal: "Yâ-Sîn." },
      { n: 2, ar: "وَالْقُرْاٰنِ الْحَك۪يمِۙ", tr: "Vel-Kur'ânil-hakîm.", meal: "Hikmet dolu Kur'an'a andolsun ki," },
      { n: 3, ar: "اِنَّكَ لَمِنَ الْمُرْسَل۪ينَۙ", tr: "İnneke leminel-murselîn.", meal: "Sen elbette dosdoğru bir yol üzere gönderilmiş peygamberlerdensin." },
      { n: 4, ar: "عَلٰى صِرَاطٍ مُسْتَق۪يمٍۜ", tr: "Alâ sırâtın müstakîm.", meal: "Dosdoğru bir yol üzeresin." },
      { n: 5, ar: "تَنْز۪يلَ الْعَز۪يزِ الرَّح۪يمِۙ", tr: "Tenzîlel-azîzir-rahîm.", meal: "Bu Kur'an, mutlak güç sahibi ve çok merhametli Allah tarafından indirilmiştir." },
      { n: 6, ar: "لِتُنْذِرَ قَوْمًا مَٓا اُنْذِرَ اٰبَٓاؤُ۬هُمْ فَهُمْ غَافِلُونَ", tr: "Litünzira kavmen mâ ünzira âbâühüm fehüm gâfilûn.", meal: "Ataları uyarılmamış, bu yüzden kendileri de gaflet içinde kalmış bir toplumu uyarman için indirildi." },
      { n: 7, ar: "لَقَدْ حَقَّ الْقَوْلُ عَلٰٓى اَكْثَرِهِمْ فَهُمْ لَا يُؤْمِنُونَ", tr: "Lekad hakkal-kavlü alâ ekserihim fehüm lâ yü'minûn.", meal: "Andolsun, onların çoğu üzerine o söz (azap hükmü) hak olmuştur; artık onlar iman etmezler." },
      { n: 8, ar: "اِنَّا جَعَلْنَا ف۪ٓي اَعْنَاقِهِمْ اَغْلَالًا فَهِيَ اِلَى الْاَذْقَانِ فَهُمْ مُقْمَحُونَ", tr: "İnnâ cealnâ fî a'nâkıhim ağlâlen fehiye ilel-ezkâni fehüm mukmehûn.", meal: "Biz onların boyunlarına çenelerine kadar dayanan halkalar geçirdik; bu yüzden başları yukarı kalkıktır." },
      { n: 9, ar: "وَجَعَلْنَا مِنْ بَيْنِ اَيْد۪يهِمْ سَدًّا وَمِنْ خَلْفِهِمْ سَدًّا فَاَغْشَيْنَاهُمْ فَهُمْ لَا يُبْصِرُونَ", tr: "Ve cealnâ min beyni eydîhim sedden ve min halfihim sedden feağşeynâhüm fehüm lâ yübsırûn.", meal: "Önlerinden bir set, arkalarından bir set çektik de onları sarıp kuşattık; artık göremezler." },
      { n: 10, ar: "وَسَوَٓاءٌ عَلَيْهِمْ ءَاَنْذَرْتَهُمْ اَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُونَ", tr: "Ve sevâün aleyhim e-enzertahüm em lem tünzirhüm lâ yü'minûn.", meal: "Onları uyarsan da uyarmasan da onlar için birdir; inanmazlar." },
      { n: 11, ar: "اِنَّمَا تُنْذِرُ مَنِ اتَّبَعَ الذِّكْرَ وَخَشِيَ الرَّحْمٰنَ بِالْغَيْبِۚ فَبَشِّرْهُ بِمَغْفِرَةٍ وَاَجْرٍ كَر۪يمٍ", tr: "İnnemâ tünziru menittebeaz-zikra ve haşiyer-rahmâne bil-ğayb, febeşşirhü bimağfiratin ve ecrin kerîm.", meal: "Sen ancak zikre (Kur'an'a) uyan ve görmeden Rahmân'dan korkan kimseyi uyarabilirsin. İşte onu bir bağışlanma ve güzel bir mükâfatla müjdele." },
      { n: 12, ar: "اِنَّا نَحْنُ نُحْيِ الْمَوْتٰى وَنَكْتُبُ مَا قَدَّمُوا وَاٰثَارَهُمْۜ وَكُلَّ شَيْءٍ اَحْصَيْنَاهُ ف۪ٓي اِمَامٍ مُب۪ينٍ", tr: "İnnâ nahnü nuhyil-mevtâ ve nektübü mâ kaddemû ve âsârahüm, ve külle şey'in ahsaynâhü fî imâmin mübîn.", meal: "Şüphesiz ölüleri ancak biz diriltiriz. Onların önceden yaptıklarını da, bıraktıkları eserlerini de yazarız. Biz her şeyi apaçık bir kitapta (Levh-i Mahfuz'da) sayıp kaydetmişizdir." },
      { n: 13, ar: "وَاضْرِبْ لَهُمْ مَثَلًا اَصْحَابَ الْقَرْيَةِۢ اِذْ جَٓاءَهَا الْمُرْسَلُونَۚ", tr: "Vadrib lehüm meselen ashâbel-karyeti iz câehel-murselûn.", meal: "Onlara şu şehir halkını örnek ver: Hani oraya elçiler gelmişti." },
      { n: 14, ar: "اِذْ اَرْسَلْنَٓا اِلَيْهِمُ اثْنَيْنِ فَكَذَّبُوهُمَا فَعَزَّزْنَا بِثَالِثٍ فَقَالُٓوا اِنَّٓا اِلَيْكُمْ مُرْسَلُونَ", tr: "İz erselnâ ileyhimüsneyni fekezzebûhümâ feazzeznâ bisâlisin fekâlû innâ ileyküm murselûn.", meal: "Hani biz onlara iki elçi göndermiştik de ikisini de yalanlamışlardı. Bunun üzerine biz onları üçüncü bir elçi ile desteklemiştik. Onlar da: 'Şüphesiz biz size gönderilmiş elçileriz' demişlerdi." },
      { n: 15, ar: "قَالُوا مَٓا اَنْتُمْ اِلَّا بَشَرٌ مِثْلُنَاۙ وَمَٓا اَنْزَلَ الرَّحْمٰنُ مِنْ شَيْءٍۙ اِنْ اَنْتُمْ اِلَّا تَكْذِبُونَ", tr: "Kâlû mâ entüm illâ beşerun mislünâ ve mâ enzeler-rahmânü min şey'in in entüm illâ tekzibûn.", meal: "Şehir halkı: 'Siz de ancak bizim gibi birer insansınız. Rahmân hiçbir şey indirmemiştir; siz sadece yalan söylüyorsunuz' dediler." },
      { n: 16, ar: "قَالُوا رَبُّنَا يَعْلَمُ اِنَّٓا اِلَيْكُمْ لَمُرْسَلُونَ", tr: "Kâlû rabbünâ ya'lemü innâ ileyküm lemurselûn.", meal: "Elçiler dediler ki: 'Rabbimiz biliyor ki biz gerçekten size gönderilmiş elçileriz.'" },
      { n: 17, ar: "وَمَا عَلَيْنَٓا اِلَّا الْبَلَاغُ الْمُب۪ينُ", tr: "Ve mâ aleynâ illel-belâğul-mübîn.", meal: "'Bize düşen yalnızca apaçık bir tebliğdir.'" },
      { n: 18, ar: "قَالُٓوا اِنَّا تَطَيَّرْنَا بِكُمْۚ لَئِنْ لَمْ تَنْتَهُوا لَنَرْجُمَنَّكُمْ وَلَيَمَسَّنَّكُمْ مِنَّا عَذَابٌ اَل۪يمٌ", tr: "Kâlû innâ tetayyernâ biküm, lein lem tentehû lenercümenneküm ve leyemessenneküm minnâ azâbün elîm.", meal: "Onlar: 'Doğrusu siz bize uğursuz geldiniz. Eğer bu işten vazgeçmezseniz andolsun sizi taşlarız ve bizden size mutlaka elem dolu bir azap dokunur' dediler." },
      { n: 19, ar: "قَالُوا طَٓائِرُكُمْ مَعَكُمْۜ اَئِنْ ذُكِّرْتُمْۜ بَلْ اَنْتُمْ قَوْمٌ مُسْرِفُونَ", tr: "Kâlû tâiruküm meaküm, ein zükkirtüm, bel entüm kavmün müsrifûn.", meal: "Elçiler: 'Uğursuzluğunuz kendinizdendir. Size öğüt verildi diye mi (uğursuzluğa yoruyorsunuz)? Hayır, siz haddi aşan bir topluluksunuz' dediler." },
      { n: 20, ar: "وَجَٓاءَ مِنْ اَقْصَا الْمَد۪ينَةِ رَجُلٌ يَسْعٰى قَالَ يَا قَوْمِ اتَّبِعُوا الْمُرْسَل۪ينَۙ", tr: "Ve câe min aksal-medîneti racülün yes'â kâle yâ kavmittebiul-murselîn.", meal: "Şehrin en uzak yerinden koşarak bir adam geldi ve: 'Ey kavmim! Bu elçilere uyun!' dedi." },
      { n: 21, ar: "اِتَّبِعُوا مَنْ لَا يَسْـَٔلُكُمْ اَجْرًا وَهُمْ مُهْتَدُونَ", tr: "İttebiû men lâ yes'elüküm ecran vehüm mühtedûn.", meal: "'Sizden hiçbir ücret istemeyen kimselere uyun; onlar doğru yola ermiş kimselerdir.'" },
      { n: 22, ar: "وَمَا لِيَ لَٓا اَعْبُدُ الَّذ۪ي فَطَرَن۪ي وَاِلَيْهِ تُرْجَعُونَ", tr: "Ve mâ liye lâ a'büdüllezî fetaranî ve ileyhi türceûn.", meal: "'Beni yaratana ne diye kulluk etmeyeyim? Oysa hepiniz sonunda O'na döndürüleceksiniz.'" },
      { n: 23, ar: "ءَاَتَّخِذُ مِنْ دُونِه۪ٓ اٰلِهَةً اِنْ يُرِدْنِ الرَّحْمٰنُ بِضُرٍّ لَا تُغْنِ عَنّ۪ي شَفَاعَتُهُمْ شَيْـًٔا وَلَا يُنْقِذُونِۚ", tr: "E-ettehızü min dûnihî âliheten in yüridnir-rahmânü bidurrin lâ tuğni annî şefâatühüm şey'en ve lâ yünkızûn.", meal: "'O'ndan başka ilahlar mı edineyim? Eğer Rahmân bana bir zarar vermek istese, onların şefaati bana hiçbir fayda sağlamaz ve beni kurtaramazlar.'" },
      { n: 24, ar: "اِنّ۪ٓي اِذًا لَف۪ي ضَلَالٍ مُب۪ينٍ", tr: "İnnî izen lefî dalâlin mübîn.", meal: "'O takdirde ben elbette apaçık bir sapıklık içinde olurum.'" },
      { n: 25, ar: "اِنّ۪ٓي اٰمَنْتُ بِرَبِّكُمْ فَاسْمَعُونِۜ", tr: "İnnî âmentü birabbiküm fesmeûn.", meal: "'Şüphesiz ben Rabbinize iman ettim; gelin beni dinleyin!'" },
      { n: 26, ar: "ق۪يلَ ادْخُلِ الْجَنَّةَۜ قَالَ يَا لَيْتَ قَوْم۪ي يَعْلَمُونَۙ", tr: "Kîledhulil-cenneh, kâle yâ leyte kavmî ya'lemûn.", meal: "Ona 'Cennete gir!' denildi. O da: 'Keşke kavmim bilseydi!' dedi." },
      { n: 27, ar: "بِمَا غَفَرَ ل۪ي رَبّ۪ي وَجَعَلَن۪ي مِنَ الْمُكْرَم۪ينَ", tr: "Bimâ ğafera lî rabbî ve cealenî minel-mükramîn.", meal: "'Rabbimin beni bağışladığını ve ikrama mazhar olanlardan kıldığını!'" },
      { n: 28, ar: "وَمَٓا اَنْزَلْنَا عَلٰى قَوْمِه۪ مِنْ بَعْدِه۪ مِنْ جُنْدٍ مِنَ السَّمَٓاءِ وَمَا كُنَّا مُنْزِل۪ينَ", tr: "Ve mâ enzelnâ alâ kavmihî min ba'dihî min cündin mines-semâi ve mâ künnâ münzilîn.", meal: "Ondan sonra kavminin üzerine gökten herhangi bir ordu indirmedik; indirecek de değildik." },
      { n: 29, ar: "اِنْ كَانَتْ اِلَّا صَيْحَةً وَاحِدَةً فَاِذَا هُمْ خَامِدُونَ", tr: "İn kânet illâ sayhaten vâhideten feizâ hüm hâmidûn.", meal: "Sadece korkunç bir tek ses oldu; bir de baktılar ki sönüp gitmişler!" },
      { n: 30, ar: "يَا حَسْرَةً عَلَى الْعِبَادِۚ مَا يَأْت۪يهِمْ مِنْ رَسُولٍ اِلَّا كَانُوا بِه۪ يَسْتَهْزِؤُ۫نَ", tr: "Yâ hasraten alel-ibâd, mâ ye'tîhim min rasûlin illâ kânû bihî yestehziûn.", meal: "Yazıklar olsun o kullara! Kendilerine hangi peygamber gelse mutlaka onunla alay ediyorlardı." },
      { n: 31, ar: "اَلَمْ يَرَوْا كَمْ اَهْلَكْنَا قَبْلَهُمْ مِنَ الْقُرُونِ اَنَّهُمْ اِلَيْهِمْ لَا يَرْجِعُونَ", tr: "Elem yerav kem ehleknâ kablehüm minel-kurûni ennehüm ileyhim lâ yerciûn.", meal: "Kendilerinden önce nice nesilleri helak ettiğimizi, onların artık kendilerine dönmeyeceklerini görmediler mi?" },
      { n: 32, ar: "وَاِنْ كُلٌّ لَمَّا جَم۪يعٌ لَدَيْنَا مُحْضَرُونَ", tr: "Ve in küllün lemmâ cemîun ledeynâ muhdarûn.", meal: "Elbette onların hepsi toplanıp huzurumuza getirileceklerdir." },
      { n: 33, ar: "وَاٰيَةٌ لَهُمُ الْاَرْضُ الْمَيْتَةُۚ اَحْيَيْنَاهَا وَاَخْرَجْنَا مِنْهَا حَبًّا فَمِنْهُ يَأْكُلُونَ", tr: "Ve âyetün lehümül-ardul-meyteh, ahyeynâhâ ve ahracnâ minhâ habben feminhü ye'külûn.", meal: "Ölü toprak onlar için bir delildir. Biz onu dirilttik ve ondan taneler çıkardık; işte ondan yiyorlar." },
      { n: 34, ar: "وَجَعَلْنَا ف۪يهَا جَنَّاتٍ مِنْ نَخ۪يلٍ وَاَعْنَابٍ وَفَجَّرْنَا ف۪يهَا مِنَ الْعُيُونِۙ", tr: "Ve cealnâ fîhâ cennâtin min nehîlin ve a'nâbin ve feccernâ fîhâ minel-uyûn.", meal: "Orada hurmalıklardan ve üzüm bağlarından bahçeler yaptık, içlerinde pınarlar fışkırttık." },
      { n: 35, ar: "لِيَأْكُلُوا مِنْ ثَمَرِه۪ۙ وَمَا عَمِلَتْهُ اَيْد۪يهِمْۜ اَفَلَا يَشْكُرُونَ", tr: "Liye'külû min semerihî ve mâ amilethü eydîhim, efelâ yeşkürûn.", meal: "Onun ürününden ve kendi elleriyle yetiştirdiklerinden yesinler diye. Hâlâ şükretmeyecekler mi?" },
      { n: 36, ar: "سُبْحَانَ الَّذ۪ي خَلَقَ الْاَزْوَاجَ كُلَّهَا مِمَّا تُنْبِتُ الْاَرْضُ وَمِنْ اَنْفُسِهِمْ وَمِمَّا لَا يَعْلَمُونَ", tr: "Sübhânellezî halekal-ezvâce küllehâ mimmâ tünbitül-ardu ve min enfüsihim ve mimmâ lâ ya'lemûn.", meal: "Yerin bitirdiklerinden, kendilerinden ve daha bilmedikleri nice şeylerden bütün çiftleri yaratan Allah'ın şanı ne yücedir!" },
      { n: 37, ar: "وَاٰيَةٌ لَهُمُ الَّيْلُۚ نَسْلَخُ مِنْهُ النَّهَارَ فَاِذَا هُمْ مُظْلِمُونَۙ", tr: "Ve âyetün lehümül-leylü neslehu minhün-nehâra feizâ hüm muzlimûn.", meal: "Gece de onlar için bir delildir. Ondan gündüzü sıyırıp alırız da birden karanlıkta kalıverirler." },
      { n: 38, ar: "وَالشَّمْسُ تَجْر۪ي لِمُسْتَقَرٍّ لَهَاۜ ذٰلِكَ تَقْد۪يرُ الْعَز۪يزِ الْعَل۪يمِۜ", tr: "Veş-şemsü tecrî limüstekarrin lehâ, zâlike takdîrul-azîzil-alîm.", meal: "Güneş de kendi yörüngesinde akıp gitmektedir. Bu, mutlak güç sahibi ve hakkıyla bilen Allah'ın takdiridir." },
      { n: 39, ar: "وَالْقَمَرَ قَدَّرْنَاهُ مَنَازِلَ حَتّٰى عَادَ كَالْعُرْجُونِ الْقَد۪يمِ", tr: "Vel-kamera kaddernâhü menâzile hattâ âde kel-urcûnil-kadîm.", meal: "Ay için de menziller takdir ettik; nihayet o, eğri kuru hurma dalı gibi incelir döner." },
      { n: 40, ar: "لَا الشَّمْسُ يَنْبَغ۪ي لَهَٓا اَنْ تُدْرِكَ الْقَمَرَ وَلَا الَّيْلُ سَابِقُ النَّهَارِۜ وَكُلٌّ ف۪ي فَلَكٍ يَسْبَحُونَ", tr: "Leş-şemsü yenbeğî lehâ en tüdrikel-kamera ve lel-leylü sâbikun-nehâr, ve küllün fî felekin yesbehûn.", meal: "Ne güneş aya yetişebilir ne de gece gündüzü geçebilir. Her biri bir yörüngede yüzüp gider." },
      { n: 41, ar: "وَاٰيَةٌ لَهُمْ اَنَّا حَمَلْنَا ذُرِّيَّتَهُمْ فِي الْفُلْكِ الْمَشْحُونِۙ", tr: "Ve âyetün lehüm ennâ hamelnâ zürriyyetehüm fil-fülkil-meşhûn.", meal: "Onların soylarını dopdolu gemide taşımamız da onlar için bir delildir." },
      { n: 42, ar: "وَخَلَقْنَا لَهُمْ مِنْ مِثْلِه۪ مَا يَرْكَبُونَ", tr: "Ve halaknâ lehüm min mislihî mâ yerkebûn.", meal: "Onlar için bunun gibi binecekleri nice şeyler yarattık." },
      { n: 43, ar: "وَاِنْ نَشَأْ نُغْرِقْهُمْ فَلَا صَر۪يخَ لَهُمْ وَلَا هُمْ يُنْقَذُونَۙ", tr: "Ve in neşe' nuğrikhüm felâ sarîha lehüm ve lâ hüm yünkazûn.", meal: "Eğer dilesek onları suda boğarız; o zaman ne yardımlarına koşan bulunur ne de kurtarılabilirler." },
      { n: 44, ar: "اِلَّا رَحْمَةً مِنَّا وَمَتَاعًا اِلٰى ح۪ينٍ", tr: "İllâ rahmeten minnâ ve metâan ilâ hîn.", meal: "Ancak bizden bir rahmet ve belli bir süreye kadar geçinme imkânı başka." },
      { n: 45, ar: "وَاِذَا ق۪يلَ لَهُمُ اتَّقُوا مَا بَيْنَ اَيْد۪يكُمْ وَمَا خَلْفَكُمْ لَعَلَّكُمْ تُرْحَمُونَ", tr: "Ve izâ kîle lehümüttekû mâ beyne eydîküm ve mâ halfeküm lealleküm türhamûn.", meal: "Onlara 'Önünüzdekinden ve arkanızdakinden sakının ki merhamet olunasınız' denildiğinde yüz çevirirler." },
      { n: 46, ar: "وَمَا تَأْت۪يهِمْ مِنْ اٰيَةٍ مِنْ اٰيَاتِ رَبِّهِمْ اِلَّا كَانُوا عَنْهَا مُعْرِض۪ينَ", tr: "Ve mâ te'tîhim min âyetin min âyâti rabbihim illâ kânû anhâ mu'ridîn.", meal: "Rablerinin ayetlerinden onlara hangi ayet gelirse gelsin mutlaka ondan yüz çevirirler." },
      { n: 47, ar: "وَاِذَا ق۪يلَ لَهُمْ اَنْفِقُوا مِمَّا رَزَقَكُمُ اللّٰهُۙ قَالَ الَّذ۪ينَ كَفَرُوا لِلَّذ۪ينَ اٰمَنُٓوا اَنُطْعِمُ مَنْ لَوْ يَشَٓاءُ اللّٰهُ اَطْعَمَهُٓ اِنْ اَنْتُمْ اِلَّا ف۪ي ضَلَالٍ مُب۪ينٍ", tr: "Ve izâ kîle lehüm enfikû mimmâ razakakümüllâhü kâlellezîne keferû lillezîne âmenû enut'ımü men lev yeşâüllâhü at'ameh, in entüm illâ fî dalâlin mübîn.", meal: "Onlara 'Allah'ın size rızık olarak verdiklerinden harcayın' denildiğinde, inkâr edenler iman edenlere: 'Allah'ın dileseydi doyuracağı kimseyi biz mi doyuracağız? Siz gerçekten apaçık bir sapıklık içindesiniz' derler." },
      { n: 48, ar: "وَيَقُولُونَ مَتٰى هٰذَا الْوَعْدُ اِنْ كُنْتُمْ صَادِق۪ينَ", tr: "Ve yekûlûne metâ hâzel-va'dü in küntüm sâdikîn.", meal: "Bir de 'Eğer doğru söyleyenler iseniz bu vaat (kıyamet) ne zaman?' derler." },
      { n: 49, ar: "مَا يَنْظُرُونَ اِلَّا صَيْحَةً وَاحِدَةً تَأْخُذُهُمْ وَهُمْ يَخِصِّمُونَ", tr: "Mâ yenzurûne illâ sayhaten vâhideten te'huzühüm vehüm yehıssımûn.", meal: "Onlar sadece birbirleriyle çekişip dururken kendilerini ansızın yakalayacak korkunç bir tek sesi bekliyorlar." },
      { n: 50, ar: "فَلَا يَسْتَط۪يعُونَ تَوْصِيَةً وَلَٓا اِلٰٓى اَهْلِهِمْ يَرْجِعُونَ", tr: "Felâ yestetîûne tavsıyeten ve lâ ilâ ehlihim yerciûn.", meal: "Artık ne bir vasiyette bulunabilirler ne de ailelerine dönebilirler." },
      { n: 51, ar: "وَنُفِخَ فِي الصُّورِ فَاِذَا هُمْ مِنَ الْاَجْدَاثِ اِلٰى رَبِّهِمْ يَنْسِلُونَ", tr: "Ve nüfiha fis-sûri feizâ hüm minel-ecdâsi ilâ rabbihim yensilûn.", meal: "Sûr'a üflenmiştir; bir de bakarsın kabirlerinden kalkıp Rablerine doğru akın akın gidiyorlar." },
      { n: 52, ar: "قَالُوا يَا وَيْلَنَا مَنْ بَعَثَنَا مِنْ مَرْقَدِنَاۜ هٰذَا مَا وَعَدَ الرَّحْمٰنُ وَصَدَقَ الْمُرْسَلُونَ", tr: "Kâlû yâ veylenâ men beasenâ min merkadınâ, hâzâ mâ veader-rahmânü ve sadakal-murselûn.", meal: "'Eyvah başımıza gelenlere! Bizi yattığımız yerden kim kaldırdı? İşte Rahmân'ın vaat ettiği budur; peygamberler doğru söylemiş!' derler." },
      { n: 53, ar: "اِنْ كَانَتْ اِلَّا صَيْحَةً وَاحِدَةً فَاِذَا هُمْ جَم۪يعٌ لَدَيْنَا مُحْضَرُونَ", tr: "İn kânet illâ sayhaten vâhideten feizâ hüm cemîun ledeynâ muhdarûn.", meal: "Sadece tek bir ses olur; bir de bakarsın hepsi birden huzurumuza getirilmişlerdir." },
      { n: 54, ar: "فَالْيَوْمَ لَا تُظْلَمُ نَفْسٌ شَيْـًٔا وَلَا تُجْزَوْنَ اِلَّا مَا كُنْتُمْ تَعْمَلُونَ", tr: "Fel-yevme lâ tuzlemü nefsün şey'en ve lâ tüczevne illâ mâ küntüm ta'melûn.", meal: "Bugün hiç kimseye en ufak bir haksızlık edilmez; ancak yaptıklarınızın karşılığını görürsünüz." },
      { n: 55, ar: "اِنَّ اَصْحَابَ الْجَنَّةِ الْيَوْمَ ف۪ي شُغُلٍ فَاكِهُونَۚ", tr: "İnne ashâbel-cennetil-yevme fî şüğulin fâkihûn.", meal: "Şüphesiz cennetlikler bugün nimetler içinde sefa sürmektedirler." },
      { n: 56, ar: "هُمْ وَاَزْوَاجُهُمْ ف۪ي ظِلَالٍ عَلَى الْاَرَٓائِكِ مُتَّكِؤُ۫نَۚ", tr: "Hüm ve ezvâcühüm fî zılâlin alel-erâiki müttekiûn.", meal: "Kendileri ve eşleri gölgeliklerde tahtlar üzerine yaslanmışlardır." },
      { n: 57, ar: "لَهُمْ ف۪يهَا فَاكِهَةٌ وَلَهُمْ مَا يَدَّعُونَۚ", tr: "Lehüm fîhâ fâkihetün ve lehüm mâ yeddeûn.", meal: "Orada onlar için her türlü meyve vardır ve istedikleri her şey onlarındır." },
      { n: 58, ar: "سَلَامٌ قَوْلًا مِنْ رَبٍّ رَح۪يمٍ", tr: "Selâmün kavlen min rabbin rahîm.", meal: "Çok merhametli Rabbin katından onlara 'Selam!' sözü vardır." },
      { n: 59, ar: "وَامْتَازُوا الْيَوْمَ اَيُّهَا الْمُجْرِمُونَ", tr: "Vemtâzül-yevme eyyühel-mücrimûn.", meal: "'Ey günahkârlar! Bugün şöyle bir tarafa ayrılın!'" },
      { n: 60, ar: "اَلَمْ اَعْهَدْ اِلَيْكُمْ يَا بَن۪ٓي اٰدَمَ اَنْ لَا تَعْبُدُوا الشَّيْطَانَۚ اِنَّهُ لَكُمْ عَدُوٌّ مُب۪ينٌۙ", tr: "Elem a'hed ileyküm yâ benî âdeme en lâ ta'büdüş-şeytân, innehü leküm adüvvün mübîn.", meal: "'Ey Âdemoğulları! Size şeytana kulluk etmeyin, çünkü o sizin için apaçık bir düşmandır diye emretmedim mi?'" },
      { n: 61, ar: "وَاَنِ اعْبُدُون۪يۜ هٰذَا صِرَاطٌ مُسْتَق۪يمٌ", tr: "Ve eni'büdûnî, hâzâ sırâtun müstakîm.", meal: "'Ve bana kulluk edin; işte dosdoğru yol budur.'" },
      { n: 62, ar: "وَلَقَدْ اَضَلَّ مِنْكُمْ جِبِلًّا كَث۪يرًاۜ اَفَلَمْ تَكُونُوا تَعْقِلُونَ", tr: "Ve lekad edalle minküm cibillen kesîrâ, efelem tekûnû ta'kılûn.", meal: "'Andolsun o sizden pek çok nesli saptırdı. Hiç aklınızı kullanmıyor muydunuz?'" },
      { n: 63, ar: "هٰذِه۪ جَهَنَّمُ الَّت۪ي كُنْتُمْ تُوعَدُونَ", tr: "Hâzihî cehennemülletî küntüm tûadûn.", meal: "'İşte bu, size vaat edilen cehennemdir!'" },
      { n: 64, ar: "اِصْلَوْهَا الْيَوْمَ بِمَا كُنْتُمْ تَكْفُرُونَ", tr: "İslavhel-yevme bimâ küntüm tekfürûn.", meal: "'İnkâr etmekte olduğunuz şeylerden dolayı bugün girin oraya!'" },
      { n: 65, ar: "اَلْيَوْمَ نَخْتِمُ عَلٰٓى اَفْوَاهِهِمْ وَتُكَلِّمُنَٓا اَيْد۪يهِمْ وَتَشْهَدُ اَرْجُلُهُمْ بِمَا كَانُوا يَكْسِبُونَ", tr: "El-yevme nahtimü alâ efvâhihim ve tükellimünâ eydîhim ve teşhedü ercülühüm bimâ kânû yeksibûn.", meal: "O gün biz onların ağızlarını mühürleriz; elleri bize konuşur, ayakları da kazanmış olduklarına şahitlik eder." },
      { n: 66, ar: "وَلَوْ نَشَٓاءُ لَطَمَسْنَا عَلٰٓى اَعْيُنِهِمْ فَاسْتَبَقُوا الصِّرَاطَ فَاَنّٰى يُبْصِرُونَ", tr: "Ve lev neşâü letamesnâ alâ a'yünihim festebekus-sırâta fe-ennâ yübsırûn.", meal: "Dileseydik onların gözlerini büsbütün kör ederdik de yola koyulmaya çalışırlardı; ama nasıl görebilirlerdi?" },
      { n: 67, ar: "وَلَوْ نَشَٓاءُ لَمَسَخْنَاهُمْ عَلٰى مَكَانَتِهِمْ فَمَا اسْتَطَاعُوا مُضِيًّا وَلَا يَرْجِعُونَ", tr: "Ve lev neşâü lemesahnâhüm alâ mekânetihim femestetâû mudıyyen ve lâ yerciûn.", meal: "Dileseydik onları oldukları yerde başka bir şekle dönüştürürdük de ne ileri gidebilirler ne de geri dönebilirlerdi." },
      { n: 68, ar: "وَمَنْ نُعَمِّرْهُ نُنَكِّسْهُ فِي الْخَلْقِۜ اَفَلَا يَعْقِلُونَ", tr: "Ve men nüammirhü nünekkishü fil-halk, efelâ ya'kılûn.", meal: "Kime uzun ömür verirsek onu yaratılış itibarıyla tersine çeviririz (gücünü azaltırız). Hâlâ akıllanmayacaklar mı?" },
      { n: 69, ar: "وَمَا عَلَّمْنَاهُ الشِّعْرَ وَمَا يَنْبَغ۪ي لَهُۜ اِنْ هُوَ اِلَّا ذِكْرٌ وَقُرْاٰنٌ مُب۪ينٌۙ", tr: "Ve mâ allemnâhüş-şi'ra ve mâ yenbeğî leh, in hüve illâ zikrun ve Kur'ânün mübîn.", meal: "Biz ona (Peygamber'e) şiir öğretmedik; zaten ona yaraşmaz da. O ancak bir öğüt ve apaçık bir Kur'an'dır." },
      { n: 70, ar: "لِيُنْذِرَ مَنْ كَانَ حَيًّا وَيَحِقَّ الْقَوْلُ عَلَى الْكَافِر۪ينَ", tr: "Liyünzira men kâne hayyen ve yehıkkal-kavlü alel-kâfirîn.", meal: "Diri olanları uyarsın ve inkârcılar üzerine azap sözü hak olsun diye indirilmiştir." },
      { n: 71, ar: "اَوَلَمْ يَرَوْا اَنَّا خَلَقْنَا لَهُمْ مِمَّا عَمِلَتْ اَيْد۪ينَٓا اَنْعَامًا فَهُمْ لَهَا مَالِكُونَ", tr: "Evelem yerav ennâ halaknâ lehüm mimmâ amilet eydînâ en'âmen fehüm lehâ mâlikûn.", meal: "Görmediler mi ki, kudretimizle onlar için nice hayvanlar yarattık da onlara sahip oluyorlar?" },
      { n: 72, ar: "وَذَلَّلْنَاهَا لَهُمْ فَمِنْهَا رَكُوبُهُمْ وَمِنْهَا يَأْكُلُونَ", tr: "Ve zellelnâhâ lehüm feminhâ rakûbühüm ve minhâ ye'külûn.", meal: "Onları kendilerinin emrine verdik; bir kısmına binerler, bir kısmını da yerler." },
      { n: 73, ar: "وَلَهُمْ ف۪يهَا مَنَافِعُ وَمَشَارِبُۜ اَفَلَا يَشْكُرُونَ", tr: "Ve lehüm fîhâ menâfiu ve meşârib, efelâ yeşkürûn.", meal: "Onlarda kendileri için daha nice faydalar ve içecekler vardır. Hâlâ şükretmeyecekler mi?" },
      { n: 74, ar: "وَاتَّخَذُوا مِنْ دُونِ اللّٰهِ اٰلِهَةً لَعَلَّهُمْ يُنْصَرُونَۜ", tr: "Vettehazû min dûnillâhi âliheten leallehüm yünsarûn.", meal: "Kendilerine yardım edilir umuduyla Allah'tan başka ilahlar edindiler." },
      { n: 75, ar: "لَا يَسْتَط۪يعُونَ نَصْرَهُمْۙ وَهُمْ لَهُمْ جُنْدٌ مُحْضَرُونَ", tr: "Lâ yestetîûne nasrahüm vehüm lehüm cündün muhdarûn.", meal: "Oysa onların kendilerine yardım etmeye güçleri yetmez; aksine kendileri onlar için hazır bekleyen askerlerdir." },
      { n: 76, ar: "فَلَا يَحْزُنْكَ قَوْلُهُمْۢ اِنَّا نَعْلَمُ مَا يُسِرُّونَ وَمَا يُعْلِنُونَ", tr: "Felâ yahzünke kavlühüm, innâ na'lemü mâ yüsirrûne ve mâ yu'linûn.", meal: "O hâlde onların sözü seni üzmesin. Şüphesiz biz onların gizlediklerini de açığa vurduklarını da biliyoruz." },
      { n: 77, ar: "اَوَلَمْ يَرَ الْاِنْسَانُ اَنَّا خَلَقْنَاهُ مِنْ نُطْفَةٍ فَاِذَا هُوَ خَص۪يمٌ مُب۪ينٌ", tr: "Evelem yeral-insânü ennâ halaknâhü min nutfetin feizâ hüve hasîmün mübîn.", meal: "İnsan, kendisini bir damla sudan yarattığımızı görmedi mi ki, şimdi apaçık bir hasım kesilmiş!" },
      { n: 78, ar: "وَضَرَبَ لَنَا مَثَلًا وَنَسِيَ خَلْقَهُۜ قَالَ مَنْ يُحْيِ الْعِظَامَ وَهِيَ رَم۪يمٌ", tr: "Ve darabe lenâ meselen ve nesiye halkah, kâle men yuhyil-ızâme vehiye ramîm.", meal: "Kendi yaratılışını unutarak bize bir örnek getirdi: 'Çürümüşken bu kemikleri kim diriltecek?' dedi." },
      { n: 79, ar: "قُلْ يُحْي۪يهَا الَّذ۪ٓي اَنْشَاَهَٓا اَوَّلَ مَرَّةٍۜ وَهُوَ بِكُلِّ خَلْقٍ عَل۪يمٌۙ", tr: "Kul yuhyîhellezî enşeehâ evvele merrah, vehüve bikülli halkın alîm.", meal: "De ki: 'Onları ilk defa var eden diriltecektir. O, her türlü yaratmayı hakkıyla bilendir.'" },
      { n: 80, ar: "اَلَّذ۪ي جَعَلَ لَكُمْ مِنَ الشَّجَرِ الْاَخْضَرِ نَارًا فَاِذَٓا اَنْتُمْ مِنْهُ تُوقِدُونَ", tr: "Ellezî ceale leküm mineş-şeceril-ahdari nâran feizâ entüm minhü tûkıdûn.", meal: "O, sizin için yeşil ağaçtan ateş çıkarandır; işte siz ondan yakıp duruyorsunuz." },
      { n: 81, ar: "اَوَلَيْسَ الَّذ۪ي خَلَقَ السَّمٰوَاتِ وَالْاَرْضَ بِقَادِرٍ عَلٰٓى اَنْ يَخْلُقَ مِثْلَهُمْۜ بَلٰى وَهُوَ الْخَلَّاقُ الْعَل۪يمُ", tr: "Eveleysellezî halekas-semâvâti vel-arda bikâdirin alâ en yahlüka mislehüm, belâ vehüvel-hallâkul-alîm.", meal: "Gökleri ve yeri yaratan, onların benzerini yaratmaya kadir değil midir? Elbette kadirdir! O, her şeyi bilen ve çokça yaratandır." },
      { n: 82, ar: "اِنَّمَٓا اَمْرُهُٓ اِذَٓا اَرَادَ شَيْـًٔا اَنْ يَقُولَ لَهُ كُنْ فَيَكُونُ", tr: "İnnemâ emruhû izâ erâde şey'en en yekûle lehû kün feyekûn.", meal: "Bir şeyi dilediği zaman O'nun emri sadece ona 'Ol!' demektir; o da hemen oluverir." },
      { n: 83, ar: "فَسُبْحَانَ الَّذ۪ي بِيَدِه۪ مَلَكُوتُ كُلِّ شَيْءٍ وَاِلَيْهِ تُرْجَعُونَ", tr: "Fesübhânellezî biyedihî melekûtü külli şey'in ve ileyhi türceûn.", meal: "Her şeyin hükümranlığı elinde olan Allah'ın şanı ne yücedir! Hepiniz O'na döndürüleceksiniz." }
    ]
  },
  {
    id: "fatiha",
    title: "Fâtiha Sûresi",
    info: "Mekke döneminde inmiştir • 7 Ayettir • Namazların her rekâtında okunur.",
    basmala: false,
    ayahs: [
      { n: 1, ar: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّح۪يمِ", tr: "Bismillâhirrahmânirrahîm.", meal: "Rahmân ve Rahîm olan Allah'ın adıyla." },
      { n: 2, ar: "اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَم۪ينَۙ", tr: "Elhamdü lillâhi rabbil-âlemîn.", meal: "Hamd, âlemlerin Rabbi Allah'a mahsustur." },
      { n: 3, ar: "اَلرَّحْمٰنِ الرَّح۪يمِۙ", tr: "Errahmânirrahîm.", meal: "O, Rahmân'dır ve Rahîm'dir." },
      { n: 4, ar: "مَالِكِ يَوْمِ الدّ۪ينِۜ", tr: "Mâliki yevmid-dîn.", meal: "Ceza ve hesap gününün sahibidir." },
      { n: 5, ar: "اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَع۪ينُۜ", tr: "İyyâke na'büdü ve iyyâke nestaîn.", meal: "Yalnız sana ibadet eder ve yalnız senden yardım dileriz." },
      { n: 6, ar: "اِهْدِنَا الصِّرَاطَ الْمُسْتَق۪يمَۙ", tr: "İhdinas-sırâtal-müstakîm.", meal: "Bizi dosdoğru yola ilet." },
      { n: 7, ar: "صِرَاطَ الَّذ۪ينَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّٓالّ۪ينَ", tr: "Sırâtallezîne en'amte aleyhim ğayril-mağdûbi aleyhim ve led-dâllîn.", meal: "Kendilerine nimet verdiklerinin yoluna; gazaba uğrayanların ve sapıtanların yoluna değil." }
    ]
  },
  {
    id: "ayetelkursi",
    title: "Âyetü'l-Kürsî",
    info: "Bakara Sûresi 255. Ayettir • Farz namazlardan sonra ve korunma niyetiyle okunur.",
    basmala: true,
    ayahs: [
      {
        n: 255,
        ar: "اَللّٰهُ لَٓا اِلٰهَ اِلَّا هُوَۚ اَلْحَيُّ الْقَيُّومُۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌۜ لَهُ مَا فِي السَّمٰوَاتِ وَمَا فِي الْاَرْضِۜ مَنْ ذَا الَّذ۪ي يَشْفَعُ عِنْدَهُٓ اِلَّا بِاِذْنِه۪ۜ يَعْلَمُ مَا بَيْنَ اَيْد۪يهِمْ وَمَا خَلْفَهُمْۚ وَلَا يُح۪يطُونَ بِشَيْءٍ مِنْ عِلْمِه۪ٓ اِلَّا بِمَا شَٓاءَۚ وَسِعَ كُرْسِيُّهُ السَّمٰوَاتِ وَالْاَرْضَۚ وَلَا يَؤُ۫دُهُ حِفْظُهُمَاۚ وَهُوَ الْعَلِيُّ الْعَظ۪يمُ",
        tr: "Allâhü lâ ilâhe illâ hüvel-hayyül-kayyûm, lâ te'huzühû sinetün ve lâ nevm, lehû mâ fis-semâvâti ve mâ fil-ard, men zellezî yeşfeu indehû illâ bi-iznih, ya'lemü mâ beyne eydîhim ve mâ halfehüm, ve lâ yühîtûne bişey'in min ilmihî illâ bimâ şâe, vesia kürsiyyühüs-semâvâti vel-ard, ve lâ yeûdühû hıfzuhümâ, vehüvel-aliyyül-azîm.",
        meal: "Allah, kendisinden başka hiçbir ilah bulunmayandır. Diridir, her şeyin varlığı O'na bağlı ve dayalıdır. Ne uykusu gelir ne de uyur. Göklerde ve yerde ne varsa hepsi O'nundur. İzni olmadan O'nun katında kim şefaat edebilir? O, kullarının yaptıklarını ve yapacaklarını bilir. O'nun bildirdiklerinin dışında insanlar O'nun ilminden hiçbir şeyi tam olarak bilemezler. O'nun kürsüsü gökleri ve yeri içine alır, onları koruyup gözetmek kendisine zor gelmez. O, yücedir, büyüktür."
      }
    ]
  },
  {
    id: "ihlas",
    title: "İhlâs Sûresi",
    info: "Mekke döneminde inmiştir • 4 Ayettir • Tevhid inancını özlü şekilde anlatır.",
    basmala: true,
    ayahs: [
      { n: 1, ar: "قُلْ هُوَ اللّٰهُ اَحَدٌۚ", tr: "Kul hüvallâhü ehad.", meal: "De ki: O Allah birdir." },
      { n: 2, ar: "اَللّٰهُ الصَّمَدُۚ", tr: "Allâhüs-samed.", meal: "Allah Samed'dir (her şey O'na muhtaçtır, O hiçbir şeye muhtaç değildir)." },
      { n: 3, ar: "لَمْ يَلِدْ وَلَمْ يُولَدْۙ", tr: "Lem yelid ve lem yûled.", meal: "O doğurmamış ve doğmamıştır." },
      { n: 4, ar: "وَلَمْ يَكُنْ لَهُ كُفُوًا اَحَدٌ", tr: "Ve lem yekün lehû küfüven ehad.", meal: "Hiçbir şey O'na denk değildir." }
    ]
  },
  {
    id: "felak",
    title: "Felak Sûresi",
    info: "Mekke döneminde inmiştir • 5 Ayettir • Her türlü kötülükten Allah'a sığınma suresidir.",
    basmala: true,
    ayahs: [
      { n: 1, ar: "قُلْ اَعُوذُ بِرَبِّ الْفَلَقِۙ", tr: "Kul eûzü birabbil-felak.", meal: "De ki: Sabahın Rabbine sığınırım." },
      { n: 2, ar: "مِنْ شَرِّ مَا خَلَقَۙ", tr: "Min şerri mâ halak.", meal: "Yarattığı şeylerin şerrinden," },
      { n: 3, ar: "وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَۙ", tr: "Ve min şerri ğâsikın izâ vekab.", meal: "Karanlığı çöktüğü zaman gecenin şerrinden," },
      { n: 4, ar: "وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِۙ", tr: "Ve min şerrin-neffâsâti fil-ukad.", meal: "Düğümlere üfleyen büyücülerin şerrinden," },
      { n: 5, ar: "وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ", tr: "Ve min şerri hâsidin izâ hased.", meal: "Ve haset ettiği zaman hasetçinin şerrinden (Allah'a sığınırım)." }
    ]
  },
  {
    id: "nas",
    title: "Nâs Sûresi",
    info: "Mekke döneminde inmiştir • 6 Ayettir • Kur'an-ı Kerim'in son suresidir.",
    basmala: true,
    ayahs: [
      { n: 1, ar: "قُلْ اَعُوذُ بِرَبِّ النَّاسِۙ", tr: "Kul eûzü birabbin-nâs.", meal: "De ki: İnsanların Rabbine sığınırım." },
      { n: 2, ar: "مَلِكِ النَّاسِۙ", tr: "Melikin-nâs.", meal: "İnsanların hükümdarına," },
      { n: 3, ar: "اِلٰهِ النَّاسِۙ", tr: "İlâhin-nâs.", meal: "İnsanların ilahına," },
      { n: 4, ar: "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِۙ", tr: "Min şerril-vesvâsil-hannâs.", meal: "Sinsi vesvesecinin şerrinden;" },
      { n: 5, ar: "اَلَّذ۪ي يُوَسْوِسُ ف۪ي صُدُورِ النَّاسِۙ", tr: "Ellezî yüvesvisü fî sudûrin-nâs.", meal: "O ki insanların göğüslerine vesvese fısıldar," },
      { n: 6, ar: "مِنَ الْجِنَّةِ وَالنَّاسِ", tr: "Minel-cinneti ven-nâs.", meal: "Gerek cinlerden gerek insanlardan (olan vesvesecilerin şerrinden Allah'a sığınırım)." }
    ]
  },
  {
    id: "kevser",
    title: "Kevser Sûresi",
    info: "Mekke döneminde inmiştir • 3 Ayettir • Kur'an'ın en kısa suresidir.",
    basmala: true,
    ayahs: [
      { n: 1, ar: "اِنَّٓا اَعْطَيْنَاكَ الْكَوْثَرَۜ", tr: "İnnâ a'taynâkel-kevser.", meal: "Şüphesiz biz sana Kevser'i verdik." },
      { n: 2, ar: "فَصَلِّ لِرَبِّكَ وَانْحَرْۜ", tr: "Fesalli lirabbike venhar.", meal: "Öyleyse Rabbin için namaz kıl ve kurban kes." },
      { n: 3, ar: "اِنَّ شَانِئَكَ هُوَ الْاَبْتَرُ", tr: "İnne şânieke hüvel-ebter.", meal: "Asıl sonu kesik olan, şüphesiz sana hınç besleyendir." }
    ]
  },
  {
    id: "asr",
    title: "Asr Sûresi",
    info: "Mekke döneminde inmiştir • 3 Ayettir • Kurtuluşun temel ilkelerini özetler.",
    basmala: true,
    ayahs: [
      { n: 1, ar: "وَالْعَصْرِۙ", tr: "Vel-asr.", meal: "Asra (zamana) andolsun ki," },
      { n: 2, ar: "اِنَّ الْاِنْسَانَ لَف۪ي خُسْرٍۙ", tr: "İnnel-insâne lefî husr.", meal: "İnsan gerçekten ziyan içindedir." },
      { n: 3, ar: "اِلَّا الَّذ۪ينَ اٰمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ", tr: "İllellezîne âmenû ve amilus-sâlihâti ve tevâsav bil-hakkı ve tevâsav bis-sabr.", meal: "Ancak iman edip salih ameller işleyenler, birbirlerine hakkı tavsiye edenler ve birbirlerine sabrı tavsiye edenler başka." }
    ]
  }
];
