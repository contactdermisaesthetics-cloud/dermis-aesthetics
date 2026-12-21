const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const origin = 'https://dermisaestheticsclinic.com';
const config = {
 home: ['index.html', 'Skin & Hair Clinic in Chemmad | Dermis Aesthetics', 'Visit Dermis Aesthetics at Synapse Medical Centre, Kozhikode Road, Opposite Indianoil petrol pump, Chemmad for skin, hair and laser care. Call to arrange a consultation.'],
 about: ['about.html', 'About Our Clinic | Dermis Aesthetics, Chemmad', 'Learn about Dermis Aesthetics at Synapse Medical Centre in Chemmad, our clinic team and our approach to skin, hair and aesthetic care.'],
 treatments: ['treatments.html', 'Skin, Hair & Laser Treatments in Chemmad | Dermis', 'Explore skin, hair and laser treatments at Dermis Aesthetics, Synapse Medical Centre, Chemmad. Treatment suitability is assessed during consultation.'],
 blog: ['blog.html', 'Skin & Hair Care Articles | Dermis Aesthetics', 'Read skin, hair and scalp care articles from Dermis Aesthetics in Chemmad. Contact the clinic for advice tailored to your concerns.'],
 qa: ['qa.html', 'Clinic & Treatment FAQs | Dermis Aesthetics, Chemmad', 'Find answers about our Chemmad clinic location, appointments, opening hours and skin, hair and laser care at Dermis Aesthetics.'],
 contact: ['contact.html', 'Contact & Directions | Dermis Aesthetics, Chemmad', 'Find Dermis Aesthetics at Synapse Medical Centre, Kozhikode Road, Opposite Indianoil petrol pump, Chemmad, Malappuram, Kerala 676306. View directions, opening hours and appointment contacts.']
};
const serviceContext = {window:{}};
vm.createContext(serviceContext);
vm.runInContext(fs.readFileSync(path.join(root,'assets/js/site-data.js'),'utf8'),serviceContext);
for (const [key,item] of Object.entries(serviceContext.window.DERMIS_SITE.servicePages)) {
 config[key] = [item.file,item.title.replace(/\.$/,'')+' in Chemmad | Dermis Aesthetics',item.intro];
 if (!fs.existsSync(path.join(root,item.file))) {
  const shell = fs.readFileSync(path.join(root,'treatments.html'),'utf8').replace('data-page="treatments"',`data-page="${key}"`);
  fs.writeFileSync(path.join(root,item.file),shell);
 }
}
const escape = s => String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const source = fs.readFileSync(path.join(root, 'assets/js/app.js'),'utf8');
const boundary = source.indexOf('  // Event payloads');
if (boundary < 0) throw Error('Rendering boundary missing');
const dataSource = fs.readFileSync(path.join(root,'assets/js/site-data.js'),'utf8');
for (const [page, [file,title,description]] of Object.entries(config)) {
 const container = {innerHTML:''};
 const context = {window:{}, document:{body:{dataset:{page}},getElementById:()=>container}};
 vm.createContext(context);
 vm.runInContext(dataSource,context);
 vm.runInContext(source.slice(0,boundary)+'})();',context);
 const data = context.window.DERMIS_SITE;
 const url = origin + (page==='home' ? '/' : '/'+file);
 const clinic = {'@type':'MedicalClinic','@id':origin+'/#clinic',name:data.clinic.name,url:origin+'/',telephone:data.clinic.phone,email:data.clinic.email,image:origin+'/logo.png',address:{'@type':'PostalAddress',streetAddress:data.clinic.address,addressLocality:'Chemmad',addressRegion:'Kerala',postalCode:'676306',addressCountry:'IN'},hasMap:data.clinic.mapUrl,sameAs:['https://www.instagram.com/dermis__aesthetics','https://maps.google.com/maps?cid=18347690274289417204'],openingHoursSpecification:[{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],opens:'16:00',closes:'20:30'},{'@type':'OpeningHoursSpecification',dayOfWeek:'Sunday',opens:'11:00',closes:'13:30'}]};
 const graph = [clinic,{'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:data.clinic.name,publisher:{'@id':origin+'/#clinic'}},{'@type':page==='qa'?'FAQPage':page==='contact'?'ContactPage':page==='about'?'AboutPage':'WebPage','@id':url+'#webpage',url,name:title,description,inLanguage:'en',isPartOf:{'@id':origin+'/#website'},about:{'@id':origin+'/#clinic'},...(page==='qa'?{mainEntity:data.faqs.map(f=>({'@type':'Question',name:f.question,acceptedAnswer:{'@type':'Answer',text:f.answer}}))}:{})}];
 let html = fs.readFileSync(path.join(root,file),'utf8');
 html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g,'');
 html = html.replace(/\s*<!-- SEO META START -->[\s\S]*?<!-- SEO META END -->/g,'');
 html = html.replace(/<title>[\s\S]*?<\/title>/,`<title>${escape(title)}</title>`).replace(/<meta name="description"[^>]*>/,`<meta name="description" content="${escape(description)}">`);
 const meta = `\n  <!-- SEO META START -->\n  <link rel="canonical" href="${url}">\n  <meta name="robots" content="index,follow,max-image-preview:large">\n  <meta property="og:type" content="website">\n  <meta property="og:site_name" content="Dermis Aesthetics">\n  <meta property="og:title" content="${escape(title)}">\n  <meta property="og:description" content="${escape(description)}">\n  <meta property="og:url" content="${url}">\n  <meta property="og:image" content="${origin}/logo.png">\n  <meta name="twitter:card" content="summary">\n  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>\n  <!-- SEO META END -->\n`;
 html = html.replace('</head>',meta+'</head>');
 html = html.replace(/<div id="site-root">[\s\S]*?<\/div>\s*(?=<script src="assets\/js\/site-data)/,`<div id="site-root">${container.innerHTML}</div>\n  `);
 html = html.replace(/site-data.js\?v=\d+/g,'site-data.js?v=273').replace(/app.js\?v=\d+/g,'app.js?v=285').replace(/styles\.css\?v=\d+/g,'styles.css?v=247');
 if (!html.includes('<main') || !html.includes('<h1')) throw Error('Missing content: '+file);
 fs.writeFileSync(path.join(root,file),html.replace(/[ \t]+$/gm, "").trimEnd()+"\n");
 console.log('Built '+file);
}

fs.writeFileSync(path.join(root,'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Object.entries(config).map(([page,[file]])=>`  <url><loc>${origin}${page==='home'?'/':'/'+file}</loc></url>`).join('\n')+'\n</urlset>\n');
