// The cities in the pictures of Darbify.
const cities=createTour({name:'city',keys:['istanbul','paris','berlin','toronto'],folder:'',root:document.querySelector('#projects')??document,
file:(key,l,n)=>(key==='toronto'?'':key+'/')+l+n+'.webp',
names:{ar:['إسطنبول','باريس','برلين','تورونتو','اختر مدينة لاستكشاف التطبيق'],en:['Istanbul','Paris','Berlin','Toronto','Choose a city to explore the app'],de:['Istanbul','Paris','Berlin','Toronto','Stadt für die Vorschau wählen']},
words:{ar:['المدينة السابقة','المدينة التالية','إيقاف العرض مؤقتًا','تشغيل العرض'],en:['Previous city','Next city','Pause slideshow','Play slideshow'],de:['Vorherige Stadt','Nächste Stadt','Diashow pausieren','Diashow starten']}});
