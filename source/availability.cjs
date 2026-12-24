// Keep direct store links ready for the day the public Android listing is confirmed.
const {storeLive,play}=require('./links.json')
module.exports=html=>{
 if(storeLive)return html
 const support='contact.html?topic=App%20access#write'
 return html.replace(/<a class="btn play"[^>]*>.*?<\/a>/g,`<a class="btn play" href="${support}">Ask about the app ↗</a>`)
 .replace(/,"downloadUrl":"[^"]+"/g,'')
 .replace(/<form class="handoff"[^>]*><input type="hidden"[^>]*>/g,`<form class="handoff" data-enquiry action="contact.html#write" method="get" autocomplete="off"><input type="hidden" name="topic" value="App access">`)
 .replaceAll('Sign in inside the app.','Continue to app enquiries. Sign-in takes place in the app.')
 .replaceAll('The customer and worker pages open Google Play.', 'The customer and worker pages offer a link to app enquiries.')
 .replaceAll('Choose As a worker, continue to Google Play and install MistriPro.', 'Choose As a worker to ask about access. Once you have the app, select worker registration.')
 .replaceAll('Download the MistriPro app for Android','MistriPro app for Android')
 .replaceAll('Download MistriPro for Android','Explore MistriPro for Android')
 .replaceAll('Explore MistriPro for Android. Explore','MistriPro for Android lets you explore')
 .replaceAll('Worker login','Worker access').replaceAll('Customer login','Customer access')
 .replaceAll('customer login','customer access').replaceAll('worker login','worker access')
 .replaceAll('Continue to MistriPro on Android to','Learn how customers can')
 .replaceAll('Continue to the Android app to','Learn how to')
 .replaceAll('Google Play ↗','App enquiries ↗').replaceAll(play,support)
}
