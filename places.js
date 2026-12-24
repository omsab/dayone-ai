// The kinds of businesses in the pictures of TableQ.
const places=createTour({name:'place',keys:['restaurant','cafe','salon','clinic'],folder:'tableq/',root:document.querySelector('#tableq.project')??document,
file:(key,l,n)=>key+'/'+l+n+'.webp',
names:{ar:['مطعم','مقهى','صالون','عيادة','اختر نوع المكان لاستكشاف التطبيق'],en:['Restaurant','Café','Salon','Clinic','Choose a kind of business to explore the app'],de:['Restaurant','Café','Salon','Praxis','Art des Betriebs für die Vorschau wählen']},
words:{ar:['المكان السابق','المكان التالي','إيقاف العرض مؤقتًا','تشغيل العرض'],en:['Previous business','Next business','Pause slideshow','Play slideshow'],de:['Vorheriger Betrieb','Nächster Betrieb','Diashow pausieren','Diashow starten']}});
