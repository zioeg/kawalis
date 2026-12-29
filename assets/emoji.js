/* إيموجي الصنف — الشكل الافتراضي لما مفيش صورة */
(function(){
  var STRONG=[["نوتيلا","\ud83c\udf6b"],["شوكولات","\ud83c\udf6b"],["لوتس","\ud83c\udf6a"],["وافل","\ud83e\uddc7"],["كريب","\ud83e\udd5e"],["بان كيك","\ud83e\udd5e"],["بانكيك","\ud83e\udd5e"],["شاورما","\ud83c\udf2f"],["صاروخ","\ud83c\udf2f"],["برجر","\ud83c\udf54"],["برغر","\ud83c\udf54"],["بيتزا","\ud83c\udf55"],["سلطة","\ud83e\udd57"],["شوربة","\ud83c\udf72"],["سمك","\ud83d\udc1f"],["جمبري","\ud83c\udf64"],["شريمب","\ud83c\udf64"],["مكرونة","\ud83c\udf5d"],["باستا","\ud83c\udf5d"],["ايس كريم","\ud83c\udf66"],["ايسكريم","\ud83c\udf66"],["جيلاتي","\ud83c\udf66"],["كيك","\ud83c\udf70"],["بسكوت","\ud83c\udf6a"],["بسكويت","\ud83c\udf6a"],["كوكيز","\ud83c\udf6a"]];
  var DRINK=[["شاي","\ud83c\udf75"],["قهوة","\u2615"],["تركي","\u2615"],["فرنساوي","\u2615"],["سنجل","\u2615"],["دبل","\u2615"],["ميكاتو","\u2615"],["موكا","\u2615"],["فانيليا","\u2615"],["كراميل","\u2615"],["بندق","\u2615"],["امريكان","\u2615"],["كوفي","\u2615"],["اسبريسو","\u2615"],["نسكافيه","\u2615"],["كابتشينو","\u2615"],["لاتيه","\u2615"],["موهيتو","\ud83c\udf79"],["ليمون","\ud83c\udf4b"],["نعناع","\ud83c\udf3f"],["مانجو","\ud83e\udd6d"],["فراولة","\ud83c\udf53"],["فراوله","\ud83c\udf53"],["بطيخ","\ud83c\udf49"],["اناناس","\ud83c\udf4d"],["أناناس","\ud83c\udf4d"],["برتقال","\ud83c\udf4a"],["مياه","\ud83d\udca7"],["ماء","\ud83d\udca7"],["بيبسي","\ud83e\udd64"],["كوكاكولا","\ud83e\udd64"],["غازي","\ud83e\udd64"],["سفن","\ud83e\udd64"],["شيك","\ud83e\udd64"]];
  var FOOD=[["دجاج","\ud83c\udf57"],["فراخ","\ud83c\udf57"],["تشيكن","\ud83c\udf57"],["استربس","\ud83c\udf57"],["زنجر","\ud83c\udf57"],["بانيه","\ud83c\udf57"],["لحم","\ud83e\udd69"],["بيف","\ud83e\udd69"],["ستيك","\ud83e\udd69"],["دونر","\ud83e\udd69"],["كباب","\ud83e\udd69"],["كفتة","\ud83e\udd69"],["بطاطس","\ud83c\udf5f"],["فرايز","\ud83c\udf5f"],["بصل","\ud83e\uddc5"],["جبنة","\ud83e\uddc0"],["جبنه","\ud83e\uddc0"],["تشيز","\ud83e\uddc0"],["موتزريلا","\ud83e\uddc0"],["شيدر","\ud83e\uddc0"],["صوص","\ud83e\udd6b"],["رانش","\ud83e\udd6b"],["مايونيز","\ud83e\udd6b"],["كاتشب","\ud83e\udd6b"],["ثومية","\ud83e\udd6b"],["كراميل","\ud83c\udf6e"],["بودينج","\ud83c\udf6e"],["مهلبية","\ud83c\udf6e"],["فتة","\ud83c\udf6e"],["عسل","\ud83c\udf6f"],["مكسرات","\ud83e\udd5c"],["خبز","\ud83c\udf5e"],["عيش","\ud83c\udf5e"],["توست","\ud83c\udf5e"],["فينو","\ud83c\udf5e"],["بيض","\ud83e\udd5a"],["رز","\ud83c\udf5a"],["أرز","\ud83c\udf5a"],["ارز","\ud83c\udf5a"],["فواكه","\ud83c\udf4e"],["فاكهة","\ud83c\udf4e"]];
  var SWEET=[["نوتيلا","\ud83c\udf6b"],["شوكولات","\ud83c\udf6b"],["لوتس","\ud83c\udf6a"],["وافل","\ud83e\uddc7"],["كراميل","\ud83c\udf6e"],["فراولة","\ud83c\udf53"],["كيك","\ud83c\udf70"],["عسل","\ud83c\udf6f"]];
  function hit(s,list){for(var i=0;i<list.length;i++){if(s.indexOf(list[i][0])>-1)return list[i][1];}return "";}
  function catNameOf(cat){
    try{var C=(typeof CONFIG!=="undefined")?CONFIG:(window.CONFIG||null);var a=(C&&C.categories)||[];
      for(var i=0;i<a.length;i++){if(a[i].id===cat)return String(a[i].name||"");}}catch(e){}
    return "";
  }
  function emojiFor(name,cat){
    var s=String(name||""),cn=catNameOf(cat),c=String(cat||"");
    var st=hit(s,STRONG);if(st)return st;
    var isDrink=/مشروب|قهوة|عصير|موهيتو|شاي|كافيه|drink|coffee|juice/i.test(cn)||/^(hot|juice|drinks?|coffee)$/i.test(c);
    if(isDrink){var d=hit(s,DRINK);if(d)return d;var f=hit(s,FOOD);if(f)return f;return "\u2615";}
    if(/برجر/.test(cn)||/^(meat|chicken|burger)$/i.test(c)){return /دجاج|تشيكن|فراخ/.test(s)?"\ud83c\udf57":"\ud83c\udf54";}
    if(/فرايز|مقبلات/.test(cn)){return /بصل/.test(s)?"\ud83e\uddc5":"\ud83c\udf5f";}
    if(/صوص/.test(cn))return "\ud83e\udd6b";
    if(/عروض|عرض/.test(cn)){return /برجر|تشيز|كينج|دابل|أوفر|اوفر/.test(s)?"\ud83c\udf54":"\ud83c\udf7d";}
    if(/حلويات|حلو/.test(cn)){var sw=hit(s,SWEET);if(sw)return sw;}
    var f2=hit(s,FOOD);if(f2)return f2;
    var d2=hit(s,DRINK);if(d2)return d2;
    if(/كريب/.test(cn))return "\ud83e\udd5e";
    if(/ساندوتش|شاورما|ساندويتش/.test(cn))return "\ud83c\udf2f";
    if(/حلويات|حلو/.test(cn))return "\ud83c\udf70";
    return "\ud83c\udf7d";
  }
  window.emojiFor=emojiFor;
  window.photoOf=function(it){
    try{
      var C=(typeof CONFIG!=="undefined")?CONFIG:(window.CONFIG||null);
      if(C&&C.shop&&C.shop.usePhotos===false)return "";
      return (it&&it.img)||(C&&C.photos&&C.photos[it.cat])||"";
    }catch(e){return (it&&it.img)||"";}
  };
})();
