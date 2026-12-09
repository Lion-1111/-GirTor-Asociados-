/* =====================================================
   GIRTOR & ASOCIADOS — SISTEMA DE IDIOMAS (ES / EN)
   Uso en HTML:
     data-i18n="clave"                 -> textContent
     data-i18n-html="clave"            -> innerHTML (permite <strong>, <a>, etc.)
     data-i18n-attr="attr:clave;attr2:clave2" -> atributos (placeholder, aria-label, title, alt)
   Persiste en localStorage('girtor-lang') y emite
   el evento 'girtor:langchange' para contenido dinámico.
===================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'girtor-lang';

  /* ── Diccionario inglés (el español vive en el HTML) ── */
  var EN = {
    /* ===== Splash ===== */
    'splash.tagline': 'Law Firm',
    'splash.abogados': 'ATTORNEYS',
    'splash.sub': 'LEGAL CORPORATE',

    /* ===== Común: navegación ===== */
    'nav.tagline': 'Law Firm',
    'nav.home': 'Home',
    'nav.firma': 'The Firm',
    'nav.quienes': 'Who We Are',
    'nav.mvv': 'Mission, Vision & Values',
    'nav.socios': 'Founding Partners',
    'nav.filosofia': 'Institutional Philosophy',
    'nav.identidad': 'Institutional Identity',
    'nav.areas': 'Practice Areas',
    'nav.penal': 'Criminal Law',
    'nav.familiar': 'Family Law',
    'nav.civil': 'Civil Law',
    'nav.fiscal': 'Tax Law',
    'nav.mercantil': 'Commercial Law',
    'nav.laboral': 'Labor Law',
    'nav.contacto': 'Contact & Hours',
    'nav.cta': 'Legal Assistance',
    'nav.menu': 'Menu',
    'nav.close': 'Close menu',
    'nav.mobile': 'Mobile Navigation',
    'nav.tag.firma': 'FIRM',
    'nav.tag.principios': 'PRINCIPLES',
    'nav.tag.direccion': 'LEADERSHIP',
    'nav.tag.detalle': 'DETAIL',
    'nav.tag.familia': 'FAMILY',
    'nav.tag.civil': 'ESTATES / PROPERTY',
    'nav.tag.empresarial': 'BUSINESS',
    'nav.tag.trabajo': 'LABOR',
    'nav.tag.doctrina': 'DOCTRINE',
    'nav.drawer.inicio': 'HOME',
    'nav.drawer.contacto': 'CONTACT',
    'nav.drawer.areas': 'PRACTICE AREAS',
    'nav.drawer.firma': 'THE FIRM',
    'nav.drawer.quienes': 'WHO WE ARE',
    'nav.drawer.socios': 'FOUNDING PARTNERS',
    'nav.drawer.mvv': 'MISSION, VISION & VALUES',
    'nav.drawer.metodologia': 'METHODOLOGY',
    'nav.drawer.ubicacion': 'LOCATION',
    'nav.drawer.aviso': 'PRIVACY NOTICE',
    'nav.drawer.terminos': 'TERMS & CONDITIONS',
    'nav.drawer.penal': 'Criminal Law (24/7 Duty)',
    'nav.drawer.civil': 'Civil Law & Estates',
    'nav.drawer.all': 'View all practice areas &rarr;',

    /* ===== Común: footer ===== */
    'footer.areas': 'Practice Areas',
    'footer.firma': 'The Firm',
    'footer.legal': 'Legal',
    'footer.sub': 'Law Firm',
    'footer.contacto': 'Contact & Hours',
    'footer.derecho.penal': 'Criminal Law (24/7 Duty)',
    'footer.derecho.familiar': 'Family Law',
    'footer.derecho.civil': 'Civil Law & Estates',
    'footer.derecho.fiscal': 'Tax Law',
    'footer.derecho.mercantil': 'Commercial Law',
    'footer.derecho.laboral': 'Labor Law',
    'footer.f.quienes': 'Who We Are',
    'footer.f.mvv': 'Mission, Vision & Values',
    'footer.f.metodologia': 'Intervention Methodology',
    'footer.f.socios': 'Founding Partners',
    'footer.f.identidad': 'Institutional Identity',
    'footer.f.filosofia': 'Philosophy',
    'footer.l.aviso': 'Privacy Notice',
    'footer.l.terminos': 'Terms & Conditions',
    'footer.l.ubicacion': 'Location & Offices',
    'footer.phone.corporativo': 'WhatsApp: Corporate',
    'footer.phone.femenino': 'WhatsApp: Founding Partner',
    'footer.phone.masculino': 'WhatsApp: Founding Partner',
    'footer.phone.llamada': 'Phone: Call Corporate Office',
    'footer.disclaimer.1': 'The information contained on this website is of a general and informational nature and does not, by itself, constitute legal advice, a legal opinion, or the establishment of a professional relationship between the visitor and GirTor &amp; Asociados, S.C.',
    'footer.disclaimer.2': 'The provision of legal services is subject to a case-specific analysis, verification of potential conflicts of interest, and formalization of the corresponding contractual instrument.',
    'footer.disclaimer.3': 'No information published on this website should be interpreted as a guarantee of any particular outcome, since the viability and resolution of each matter depend on its particular circumstances, available evidence, applicable legislation, and the determinations of the competent authorities.',
    'footer.rights': '&copy; 2026 GirTor &amp; Asociados, S.C &middot; All rights reserved.',
    'footer.address': 'Av. Javier Barros Sierra 540, Tower I,<br>Lomas de Santa Fe, &Aacute;lvaro Obreg&oacute;n Borough,<br>C.P. 01210, Mexico City.',

    /* ===== Común: botones flotantes ===== */
    'float.emergency': '24-Hour Emergency',
    'float.emergency.aria': '24-hour emergency',
    'float.call.aria': 'Call Corporate Office',
    'float.wa.aria': 'Corporate WhatsApp',

    /* ===== index.html — Hero ===== */
    'page.title.index': 'GirTor &amp; Asociados, S.C — Strategic Law Firm',
    'hero.eyebrow': 'GirTor &amp; Asociados · Law Firm',
    'hero.title.1': 'Your legal problem has a solution.',
    'hero.title.2': 'Leave it in our hands.',
    'hero.sync.1': 'At GirTor &amp; Asociados we take on the defense of your rights with legal rigor, strategic vision, and absolute professional responsibility.',
    'hero.sync.2': 'Every matter requires knowledge, strategy, and a properly structured legal intervention.',
    'hero.sync.3': 'Our team comprehensively analyzes each case to define the most appropriate legal path and firmly and responsibly protect the rights and interests of our clients.',
    'hero.sync.4': 'Wherever there is a right to protect, there must be a strategy to defend it.',
    'hero.badge': '&#127758; Nationwide coverage across Mexico',
    'hero.cta': 'Our practice areas &rarr;',

    /* ===== Cita institucional ===== */
    'quote.juarez': '&ldquo;Between individuals, as between nations, respect for the rights of others is peace.&rdquo;',
    'quote.firm': 'The law is not merely known: it is studied, interpreted, and defended with strategy.',

    /* ===== Quiénes somos ===== */
    'qs.eyebrow': 'Firm Identity',
    'qs.title': 'Who We Are',
    'qs.sub': 'Legal experience, strategic vision, and professional commitment.',
    'qs.p1': '<strong>GirTor &amp; Asociados, S.C</strong> is a law firm with corporate offices in <strong>Santa Fe, Mexico City</strong>, and a presence in strategic business centers across the country: Baja California (Tijuana), State of Mexico (Naucalpan), Jalisco (Guadalajara), Nuevo León (Monterrey and San Pedro Garza García), Puebla, Querétaro, and Quintana Roo (Cancún).',
    'qs.p2': 'Our practice is distinguished by the comprehensive analysis of each matter, the development of personalized legal strategies, and the coordinated involvement of attorneys and specialists with experience in different areas of law.',
    'qs.p3': 'We understand that behind every legal dispute there are rights, assets, freedom, family stability, or business interests that require serious and professional defense. Therefore, every matter is handled with technical rigor, confidentiality, responsibility, and absolute clarity regarding its legal scope.',
    'qs.p4': 'Our presence in different regions of the country allows us to provide legal counsel, representation, and defense with a national vision, while maintaining a close and personalized service.',

    /* ===== Áreas de práctica (banda index) ===== */
    'areas.eyebrow': 'Legal Specialties',
    'areas.title': 'Practice Areas',
    'areas.lead': 'Our firm provides legal counsel, representation, and defense in different areas of law. Every matter is handled by professionals experienced in the corresponding field, under a coordinated strategy aimed at protecting the client\u2019s rights and interests.',
    'areas.phrase': 'Knowledge of the law is the starting point; legal strategy determines the path.',
    'areas.penal.name': 'Criminal Law',
    'areas.penal.tag': '24/7 Duty',
    'areas.penal.desc': 'Technical defense within the adversarial accusatory criminal system, preliminary hearings, oral trial, and criminal amparo.',
    'areas.familiar.name': 'Family Law',
    'areas.familiar.tag': 'Family',
    'areas.familiar.desc': 'Divorce, child support, custody and guardianship, visitation arrangements, and family disputes.',
    'areas.civil.name': 'Civil Law',
    'areas.civil.tag': 'Estates &amp; Property',
    'areas.civil.desc': 'Probate and inheritance, contracts and obligations, property, ownership and possession, leases, damages, and civil liability.',
    'areas.fiscal.name': 'Tax Law',
    'areas.fiscal.tag': 'SAT / TFJA',
    'areas.fiscal.desc': 'Disputes before the SAT, IMSS, INFONAVIT, and the Federal Court of Administrative Justice.',
    'areas.mercantil.name': 'Commercial Law',
    'areas.mercantil.tag': 'Business',
    'areas.mercantil.desc': 'Commercial disputes, business contracts, credit recovery, and shareholder conflicts.',
    'areas.laboral.name': 'Labor Law',
    'areas.laboral.tag': 'Labor',
    'areas.laboral.desc': 'Representation of employers, executives, and employees before labor courts and conciliation centers.',
    'areas.cta.view': 'View area &rarr;',
    'areas.cta.civil': 'View Civil Law &amp; Estates services &rarr;',
    'areas.cta.all': 'Explore all practice areas &rarr;',

    /* ===== Metodología ===== */
    'meth.eyebrow': 'Work Methodology',
    'meth.title': 'Our intervention methodology',
    'meth.phrase': 'Every matter requires study. Every decision requires strategy. Every defense requires firmness.',
    'meth.phase': 'Phase',
    'meth.p1.num': 'Phase 01',
    'meth.p1.title': 'Initial consultation and assessment / legal counsel',
    'meth.p1.d1': 'The initial legal consultation has a cost and includes the presentation of the facts, a preliminary review of the available information, and the identification of possible legal alternatives. That cost will be provided at first contact with the specialist.',
    'meth.p1.d2': 'If, after the evaluation, the client hires the firm\u2019s professional services, the amount covered by the consultation may be considered in restructuring the total fee, according to the nature, complexity, and scope of the matter.',
    'meth.p2.num': 'Phase 02',
    'meth.p2.title': 'Case intake and review',
    'meth.p2.d1': 'Once the necessary information and documentation has been received, the legal team will conduct a comprehensive analysis of the background, facts, documents, evidence, risks, claims, and applicable legal provisions.',
    'meth.p2.d2': 'This phase will make it possible to identify the client\u2019s legal situation, determine the viability of available actions, and establish the elements needed to formulate a responsible strategy.',
    'meth.p3.num': 'Phase 03',
    'meth.p3.title': 'Diagnosis and legal strategy',
    'meth.p3.d1': 'Once the analysis is complete, the client will receive a report letter clearly and structurally setting forth:',
    'meth.p3.l1': 'The relevant background of the matter.',
    'meth.p3.l2': 'The identified legal situation.',
    'meth.p3.l3': 'The applicable legal provisions.',
    'meth.p3.l4': 'The possible courses of action.',
    'meth.p3.l5': 'The identified legal risks.',
    'meth.p3.l6': 'The recommended strategy.',
    'meth.p3.l7': 'The general stages of the proceeding.',
    'meth.p3.l8': 'The required professional services.',
    'meth.p3.l9': 'The corresponding fee proposal.',
    'meth.p3.d2': 'The diagnosis and strategy will be prepared based on the combined experience of the team of attorneys and specialists at GirTor &amp; Asociados, S.C, according to the subject matter, complexity, and particular circumstances of each case.',
    'meth.p4.num': 'Phase 04',
    'meth.p4.title': 'Representation, execution, and follow-up',
    'meth.p4.d1': 'Once the engagement of professional services is formalized, the firm will implement the agreed legal strategy and follow up on the corresponding actions, filings, proceedings, and procedural stages.',
    'meth.p4.d2': 'The client will receive clear information about the relevant developments in their matter, without prejudice to the timelines, formalities, and determinations of the competent authorities.',
    'meth.closing': 'We do not improvise solutions. We build legal strategies.',

    /* ===== Socios ===== */
    'soc.eyebrow': 'Legal Leadership',
    'soc.title': 'Founding Partners',
    'soc.role.f': 'Founding Partner',
    'soc.role.m': 'Founding Partner',
    'soc.alt.f': 'Angeles C H Torres — Founding Partner',
    'soc.alt.m': 'Rubén M. Girón G — Founding Partner',

    /* ===== Muro de retratos ===== */
    'spw.subtitle': 'Corporate offices in: Santa Fe (Mexico City) · Naucalpan · Tijuana · Guadalajara · Monterrey · San Pedro Garza García · Puebla · Querétaro · Cancún',
    'spw.p1.name': 'Boardroom', 'spw.p1.role': 'Santa Fe, Mexico City',
    'spw.p2.name': 'Corporate Defense', 'spw.p2.role': 'Legal Strategy',
    'spw.p3.name': 'Analysis Spaces', 'spw.p3.role': 'Personalized Attention',
    'spw.p4.name': 'Specialized Consulting', 'spw.p4.role': 'Technical Rigor',
    'spw.p5.name': 'Nationwide Reach', 'spw.p5.role': 'Mexican Republic',
    'spw.p6.name': 'Corporate Headquarters', 'spw.p6.role': 'Park Plaza Santa Fe',
    'spw.p7.name': 'Operations Area', 'spw.p7.role': 'Legal Assistance',
    'spw.p8.name': 'Private Offices', 'spw.p8.role': 'Confidential Counsel',
    'spw.p9.name': 'Corporate Tower', 'spw.p9.role': 'Lomas de Santa Fe',

    /* ===== Misión, visión, valores ===== */
    'mvv.eyebrow': 'Firm Pillars',
    'mvv.title': 'Mission, Vision & Values',
    'mvv.m.eyebrow': '01 · Purpose',
    'mvv.m.title': 'Mission',
    'mvv.m.text': 'To provide legal representation of the highest technical precision and strategic defense, protecting with loyalty, confidentiality, and procedural rigor the rights, freedom, assets, and legitimate interests of our clients before administrative authorities and judicial bodies.',
    'mvv.v.eyebrow': '02 · Outlook',
    'mvv.v.title': 'Vision',
    'mvv.v.text': 'To consolidate ourselves as a leading law firm nationwide from our corporate offices in <strong>Santa Fe, Mexico City</strong> and our service centers in different entities across the country, distinguished by the seriousness of our diagnoses, the clarity of our strategies, and personalized attention in every proceeding.',
    'mvv.valores': 'Institutional Values',
    'mvv.val.1.t': 'Legal excellence',
    'mvv.val.1.d': 'Every matter is studied in depth, with technical rigor and specialized knowledge.',
    'mvv.val.2.t': 'Professional ethics',
    'mvv.val.2.d': 'Our conduct is grounded in legality, honesty, and absolute respect for the principles governing the practice of law.',
    'mvv.val.3.t': 'Loyalty',
    'mvv.val.3.d': 'We defend the legitimate interests of our clients with firmness, responsibility, and professional commitment.',
    'mvv.val.4.t': 'Confidentiality',
    'mvv.val.4.d': 'We strictly protect the information, documentation, and circumstances related to each matter.',
    'mvv.val.5.t': 'Responsibility',
    'mvv.val.5.d': 'We take on every representation with seriousness, discipline, and full awareness of its legal implications.',
    'mvv.val.6.t': 'Transparency',
    'mvv.val.6.d': 'We clearly inform clients about the scope of the service, the proposed strategy, professional fees, and the particular conditions of each proceeding.',
    'mvv.val.7.t': 'Strategy',
    'mvv.val.7.d': 'Every legal action responds to prior analysis and an intervention path defined according to the specific circumstances of the case.',
    'mvv.val.8.t': 'Personalized attention',
    'mvv.val.8.d': 'We recognize that no two matters are identical. Therefore, every case receives a particularly designed evaluation and strategy.',

    /* ===== Contacto rápido (index) ===== */
    'cr.eyebrow': 'Availability &amp; Headquarters',
    'cr.title': 'Hours &amp; Direct Assistance',
    'cr.h1': 'Corporate Office Hours',
    'cr.h1.v': 'Monday to Friday · 9:00 a.m. to 6:00 p.m.',
    'cr.h1.s': 'Assistance in all legal practice areas. Offices in Mexico City and national service centers.',
    'cr.h2': 'Permanent Criminal Duty · 24/7',
    'cr.h2.v': 'Available 24 hours a day, 7 days a week',
    'cr.h2.s': 'Urgent assistance for arrests, appearances before the Public Ministry, and preliminary hearings.',
    'cr.eyebrow2': 'Direct Assistance Channels',
    'cr.wa1.t': 'Corporate WhatsApp',
    'cr.wa1.n': 'Contact via WhatsApp',
    'cr.wa1.s': 'General reception and legal routing',
    'cr.wa2.t': 'WhatsApp — Founding Partner',
    'cr.wa2.n': 'Request legal assistance',
    'cr.wa2.s': 'Direct assistance via WhatsApp',
    'cr.wa3.t': 'WhatsApp — Founding Partner',
    'cr.wa3.n': 'Request legal assistance',
    'cr.wa3.s': 'Strategic assistance and 24/7 Criminal Duty via WhatsApp',
    'cr.ph.t': 'Direct Phone Line',
    'cr.ph.n': 'Call Corporate Office',
    'cr.ph.s': 'Direct link to office line',
    'cr.call': 'Call &rarr;',
    'cr.form.eyebrow': 'Direct Assistance',
    'cr.form.title': 'Request legal assistance',
    'cr.form.note': 'Send your contact details through our official channel. The information provided will be treated with strict confidentiality.',
    'form.name': 'Full name',
    'form.name.ph': 'Your full name',
    'form.contact': 'Phone or email',
    'form.contact.ph': 'How can we reach you',
    'form.area': 'Area of interest',
    'form.area.ph': 'Select practice area',
    'form.target': 'Service channel',
    'form.case': 'Brief summary of the matter',
    'form.case.ph': 'Briefly describe your legal situation...',
    'form.area.penal': 'Criminal Law (24/7 Duty)',
    'form.area.familiar': 'Family Law',
    'form.area.civil': 'Civil Law (Estates, Contracts, Property, Leases)',
    'form.area.fiscal': 'Tax Law',
    'form.area.mercantil': 'Commercial Law',
    'form.area.laboral': 'Labor Law',
    'form.wa.corp': 'Corporate WhatsApp',
    'form.wa.fem': 'Founding Partner WhatsApp',
    'form.wa.mas': 'Founding Partner WhatsApp',
    'form.check.index': 'I accept the <a href="aviso-de-privacidad.html" target="_blank">Privacy Notice</a> and the <a href="terminos-y-condiciones.html" target="_blank">Terms &amp; Conditions</a>.',
    'form.check.contact': 'I have read and accept the <a href="aviso-de-privacidad.html" target="_blank">Privacy Notice</a> and the <a href="terminos-y-condiciones.html" target="_blank">Terms &amp; Conditions</a>.',
    'form.submit': 'Request legal assistance &rarr;',
    'form.sending': 'Generating request…',
    'form.opening': '✓ Opening WhatsApp…',

    /* ===== Cierre institucional ===== */
    'close.lead': 'The defense of your rights begins with an informed decision.',
    'close.headline': 'We defend rights. We protect interests. We build strategies.',
    'close.p1': 'At GirTor &amp; Asociados, S.C we understand that a legal decision can have far-reaching consequences on a person\u2019s freedom, assets, family, or professional and business activity.',
    'close.p2': 'Therefore, every matter is analyzed with seriousness, confidentiality, and technical rigor, with the aim of defining a clear, responsible legal strategy tailored to the particular circumstances of the case.',
    'close.sede': 'Headquarters',
    'close.maps': 'Open in Google Maps &rarr;',
    'close.conf': 'The information provided will be treated with strict confidentiality.',
    'close.map.title': 'GirTor &amp; Asociados, S.C location in Santa Fe, Mexico City',

    /* ===== la-firma.html ===== */
    'page.title.firma': 'The Firm — GirTor &amp; Asociados, S.C',
    'lf.breadcrumb': 'The Firm',
    'lf.eyebrow': 'Institutional Identity',
    'lf.lead': 'Law firm with corporate offices in Santa Fe, Mexico City, and a presence in business centers in Naucalpan, Tijuana, Guadalajara, Monterrey, Puebla, Querétaro, and Cancún.',
    'lf.filosofia.quote': '&laquo;Wherever there is a right to protect, there must be a strategy to defend it.&raquo;',
    'lf.filosofia.attr': 'GirTor &amp; Asociados, S.C · Nationwide Reach',

    /* ===== practica.html ===== */
    'page.title.practica': 'Practice Areas — GirTor &amp; Asociados, S.C',
    'pr.breadcrumb': 'Practice Areas',
    'pr.eyebrow': 'Legal Specialties',
    'pr.title': 'Practice Areas',
    'pr.lead': 'Our firm provides legal counsel, representation, and defense in different areas of law. Every matter is handled by professionals experienced in the corresponding field, under a coordinated strategy aimed at protecting the client\u2019s rights and interests.',
    'pr.phrase': 'Knowledge of the law is the starting point; legal strategy determines the path.',
    'pr.civil.eyebrow': 'Primary Practice · Estates &amp; Property',
    'pr.civil.title': 'Civil Law',
    'pr.civil.p1': 'We provide legal counsel and representation in disputes related to persons, property, obligations, contracts, assets, civil liability, possession, ownership, and probate matters.',
    'pr.civil.p2': 'Our intervention includes preventive analysis, negotiation, drafting of legal instruments, and, when appropriate, representation before judicial bodies.',
    'pr.s.1.eyebrow': 'Services · 01',
    'pr.s.1.title': 'Probate &amp; inheritance',
    'pr.s.2.eyebrow': 'Services · 02',
    'pr.s.2.title': 'Contracts &amp; obligations',
    'pr.s.3.eyebrow': 'Services · 03',
    'pr.s.3.title': 'Property, ownership &amp; possession',
    'pr.s.4.eyebrow': 'Services · 04',
    'pr.s.4.title': 'Leases',
    'pr.civil.note1': '<strong>Classification of probate and inheritance matters:</strong> Although a probate proceeding may involve family relationships, marriage, filiation, or the rights of family members, its substantive classification falls under Civil Law.',
    'pr.civil.note2': 'However, the civil and procedural legislation applicable in the corresponding state must be reviewed in each matter, since jurisdiction, requirements, and procedures may vary by jurisdiction.',
    'pr.civil.cta': 'Request Civil Law assistance',
    'pr.penal.title': 'Criminal Law',
    'pr.penal.tag': 'Active 24/7 Duty',
    'pr.penal.desc': 'Strategic defense before the adversarial accusatory criminal system at all stages: investigation file, control hearings, formal charges, oral trial, second instance, and criminal amparo.',
    'pr.penal.link': 'Request criminal law assistance &rarr;',
    'pr.familiar.title': 'Family Law',
    'pr.familiar.desc': 'Discreet, firm, and professional handling of family disputes, safeguarding the protection of rights, family stability, and asset-related agreements arising from the family relationship.',
    'pr.familiar.link': 'Request family law assistance &rarr;',
    'pr.fiscal.title': 'Tax Law',
    'pr.fiscal.desc': 'Preventive counsel and contentious defense in tax matters before the SAT, IMSS, INFONAVIT, and tax authorities at the Federal Court of Administrative Justice.',
    'pr.fiscal.link': 'Request tax law assistance &rarr;',
    'pr.mercantil.title': 'Commercial Law',
    'pr.mercantil.desc': 'Litigation and consulting in commercial disputes, contractual breaches, credit recovery, guarantees, and conflicts between partners or shareholders.',
    'pr.mercantil.link': 'Request commercial law assistance &rarr;',
    'pr.laboral.title': 'Labor Law',
    'pr.laboral.desc': 'Strategic representation of companies, executives, and employees before federal and local Labor Courts and Conciliation Centers.',
    'pr.laboral.link': 'Request labor law assistance &rarr;',

    /* Listas de servicios civiles */
    'pr.c1.t1': 'Testamentary probate proceedings.',
    'pr.c1.t2': 'Intestate probate proceedings.',
    'pr.c1.t3': 'Opening and processing of probate estates.',
    'pr.c1.t4': 'Recognition and declaration of heirs.',
    'pr.c1.t5': 'Recognition of legatees.',
    'pr.c1.t6': 'Acceptance or renunciation of inheritances.',
    'pr.c1.t7': 'Appointment, acceptance, removal, and accountability of executors.',
    'pr.c1.t8': 'Preparation of inventories and appraisals.',
    'pr.c1.t9': 'Administration of the estate.',
    'pr.c1.t10': 'Partition and adjudication of assets.',
    'pr.c1.t11': 'Inheritance claims.',
    'pr.c1.t12': 'Challenge and annulment of wills.',
    'pr.c1.t13': 'Disputes among heirs, legatees, and executors.',
    'pr.c1.t14': 'Interpretation and enforcement of testamentary provisions.',
    'pr.c1.t15': 'Transfer and regularization of inherited assets.',
    'pr.c2.t1': 'Drafting and review of civil contracts.',
    'pr.c2.t2': 'Contract interpretation.',
    'pr.c2.t3': 'Compulsory enforcement of obligations.',
    'pr.c2.t4': 'Contract rescission.',
    'pr.c2.t5': 'Termination and nullity of contracts.',
    'pr.c2.t6': 'Breach of obligations.',
    'pr.c2.t7': 'Debt collection.',
    'pr.c2.t8': 'Debt acknowledgment agreements.',
    'pr.c2.t9': 'Damages.',
    'pr.c2.t10': 'Civil liability.',
    'pr.c2.t11': 'Moral damages.',
    'pr.c3.t1': 'Reivindicatory actions.',
    'pr.c3.t2': 'Possessory actions.',
    'pr.c3.t3': 'Adverse possession.',
    'pr.c3.t4': 'Co-ownership.',
    'pr.c3.t5': 'Partition of common property.',
    'pr.c3.t6': 'Execution and signing of deeds.',
    'pr.c3.t7': 'Legal regularization of real estate.',
    'pr.c3.t8': 'Disputes related to ownership and possession.',
    'pr.c3.t9': 'Creation, recognition, and extinction of easements.',
    'pr.c4.t1': 'Drafting and review of lease agreements.',
    'pr.c4.t2': 'Contract rescission.',
    'pr.c4.t3': 'Termination of the lease relationship.',
    'pr.c4.t4': 'Vacating and delivery of properties.',
    'pr.c4.t5': 'Collection of rent and outstanding amounts.',
    'pr.c4.t6': 'Breaches arising from the lease.',

    /* Tags de áreas */
    'tag.carpeta': 'Investigation file',
    'tag.vinculacion': 'Formal charges',
    'tag.cautelares': 'Pretrial measures',
    'tag.juicio': 'Oral trial',
    'tag.amparo': 'Criminal amparo',
    'tag.corporativos': 'Corporate crimes',
    'tag.divorcio': 'Divorce',
    'tag.pension': 'Child support',
    'tag.guarda': 'Custody &amp; guardianship',
    'tag.convivencia': 'Visitation',
    'tag.adopcion': 'Adoption',
    'tag.sat': 'Disputes before the SAT',
    'tag.revocacion': 'Revocation appeal',
    'tag.contencioso': 'Contentious trial',
    'tag.fiscal.amparo': 'Tax amparo',
    'tag.planeacion': 'Tax planning',
    'tag.devolucion': 'Tax refunds',
    'tag.contratos.m': 'Commercial contracts',
    'tag.ejecutivo': 'Enforcement judgment',
    'tag.concurso': 'Insolvency proceedings',
    'tag.creditos': 'Credit recovery',
    'tag.societarias': 'Corporate disputes',
    'tag.despido': 'Unjust dismissal',
    'tag.reinstalacion': 'Reinstatement',
    'tag.indemnizaciones': 'Severance',
    'tag.colectivos': 'Collective disputes',
    'tag.contratos.c': 'Collective bargaining agreements',

    /* ===== contacto.html ===== */
    'page.title.contacto': 'Contact, Hours &amp; Location — GirTor &amp; Asociados, S.C',
    'co.breadcrumb': 'Contact',
    'co.eyebrow': 'Direct &amp; Confidential Assistance',
    'co.title': 'Request legal assistance',
    'co.lead': 'The initial legal consultation includes the presentation of the facts, a preliminary review of the available information, and the identification of possible legal alternatives. The information provided will be treated with strict confidentiality.',
    'co.sede.t': 'Headquarters',
    'co.sede.p': 'Corporate offices in <strong>Santa Fe, Mexico City</strong>.',
    'co.horario.t': 'Corporate Office Hours',
    'co.horario.p': '<strong>Monday to Friday · 9:00 a.m. to 6:00 p.m.</strong>',
    'co.horario.s': 'Specialized assistance in Civil, Tax, Commercial, Family, and Labor Law, and Amparo proceedings.',
    'co.penal.t': 'Permanent Criminal Duty · 24/7',
    'co.penal.p': 'Immediate availability <strong>24 hours a day, 7 days a week</strong> for criminal emergencies, arrests, appearances before the Public Ministry, and preliminary hearings.',
    'co.penal.link': 'Contact 24/7 Criminal Duty &rarr;',
    'co.canales.t': 'Direct Service Channels',
    'co.canales.s': 'Select the direct channel that matches your matter (WhatsApp or corporate call):',
    'co.ph.t': 'Direct Phone Line',
    'co.ph.n': 'Call Corporate Office',
    'co.ph.s': 'Direct link to our offices',
    'co.form.t': 'Request legal assistance',
    'co.form.note': 'The initial legal consultation has a cost, the amount of which will be provided at first contact with the specialist. Your data is protected under our <a href="aviso-de-privacidad.html">Privacy Notice</a> and <a href="terminos-y-condiciones.html">Terms &amp; Conditions</a>.',
    'co.form.area.label': 'Area of interest',
    'co.form.area.ph': 'Select legal practice area',
    'co.form.target.label': 'WhatsApp service channel',
    'co.form.case.label': 'Brief summary of the case',
    'co.ubic.t': 'Headquarters',
    'co.ubic.title': 'Santa Fe Location, Mexico City',
    'co.ubic.maps': 'Open in Google Maps &rarr;',
    'co.map.title': 'GirTor &amp; Asociados, S.C location in Mexico City',

    /* ===== aviso-de-privacidad.html ===== */
    'page.title.aviso': 'Privacy Policy &amp; Notice — GirTor &amp; Asociados, S.C',
    'av.breadcrumb': 'Privacy Notice',
    'av.eyebrow': 'Regulatory Framework &middot; LFPDPPP',
    'av.title': 'Comprehensive Privacy Notice',
    'av.lead': 'Last updated: 2026 &middot; Personal data protection and confidentiality of GirTor &amp; Asociados, S.C',
    'av.h1': '1. Identity and Address of the Data Controller',
    'av.p1': '<strong>GirTor &amp; Asociados, S.C</strong> (hereinafter, &ldquo;The Firm&rdquo;), with corporate offices in Santa Fe, Mexico City, is responsible for the processing, use, and protection of your personal data in accordance with the Federal Law on the Protection of Personal Data Held by Private Parties (LFPDPPP) and its Regulations.',
    'av.h2': '2. Personal Data We Collect',
    'av.p2': 'For the proper provision of legal services and initial assessment of consultations, The Firm may collect the following categories of personal data:',
    'av.l1': '<strong>Identification and contact data:</strong> full name, mobile or landline phone, email address, home or tax address, and billing information.',
    'av.l2': '<strong>Legal or procedural information:</strong> narrative of facts, case file numbers, investigation files, or documentary background voluntarily provided by the data subject during their consultation.',
    'av.p3': 'In strict compliance with the law, if it is necessary to know sensitive personal data in order to handle a criminal, civil, family, or labor matter, such data will be processed under the strictest physical, technical, and administrative security measures, further protected by Professional Secrecy.',
    'av.h3': '3. Purposes of Processing',
    'av.p4': 'The personal data you provide us will be used for the following primary and essential purposes:',
    'av.l3': 'Analyze the legal and technical viability of the matter presented.',
    'av.l4': 'Prepare the report letter with the diagnosis, the recommended strategy, and the corresponding fee proposal.',
    'av.l5': 'Exercise legal representation, defense, or strategic litigation before the competent administrative authorities and judicial bodies.',
    'av.l6': 'Provide timely follow-up on case files and maintain direct communication about relevant procedural developments.',
    'av.l7': 'Comply with contractual, tax, and regulatory obligations arising from the professional relationship.',
    'av.h4': '4. Professional Secrecy and Non-Transfer',
    'av.p5': 'All documentation, communications, and information entrusted to GirTor &amp; Asociados, S.C is protected by the duty of <strong>Professional Secrecy</strong> under the criminal, civil, and professional laws applicable in the United Mexican States. The Firm <strong>does not sell, market, assign, or transfer</strong> your personal data to third parties outside the contracted legal representation, except in cases strictly required by a duly grounded and reasoned judicial order.',
    'av.h5': '5. Use of Browsing Technologies (Cookies)',
    'av.p6': 'This website uses only technical resources essential for its proper display, security, and the functioning of maps or contact forms. We do not implement third-party advertising trackers.',
    'av.h6': '6. ARCO Rights and Consent Revocation',
    'av.p7': 'You have the right to know what personal data we hold about you, what we use it for, and the conditions of its use (<strong>Access</strong>); request the correction of your information (<strong>Rectification</strong>); ask for it to be deleted from our records when you consider it is not being used in accordance with legal principles (<strong>Cancellation</strong>); and object to the use of your data for specific purposes (<strong>Opposition</strong>).',
    'av.p8': 'To exercise any of the ARCO Rights or revoke your consent, you must submit a written request at our corporate offices in Santa Fe, Mexico City, or contact us through the official service channels in our <a href="contacto.html">Contact</a> section, proving your identity as the data subject or legal representative.',
    'av.h7': '7. Changes to the Privacy Notice',
    'av.p9': 'This Privacy Notice may be modified, changed, or updated due to new legal requirements or our own operational needs. Any update will be permanently available in this same section of the website.',

    /* ===== terminos-y-condiciones.html ===== */
    'page.title.terminos': 'Terms &amp; Conditions — GirTor &amp; Asociados, S.C',
    'te.breadcrumb': 'Terms &amp; Conditions',
    'te.eyebrow': 'Legal Terms of Use',
    'te.title': 'Terms &amp; Conditions',
    'te.lead': 'Terms of access, legal liability disclaimer, and intellectual property reservation of GirTor &amp; Asociados, S.C',
    'te.h1': '1. Acceptance of the Terms',
    'te.p1': 'Accessing and using the website belonging to <strong>GirTor &amp; Asociados, S.C</strong> implies full and unreserved acceptance of these Terms and Conditions of Use by any visitor or user.',
    'te.h2': '2. Informational Nature and Legal Disclaimer',
    'te.p2': 'The information contained on this website is of a general and informational nature and does not, by itself, constitute legal advice, a legal opinion, or the establishment of a professional relationship between the visitor and <strong>GirTor &amp; Asociados, S.C</strong>.',
    'te.p3': 'No information published on this website should be interpreted as a guarantee of any particular outcome, since the viability and resolution of each matter depend on its particular circumstances, available evidence, applicable legislation, and the determinations of the competent authorities.',
    'te.h3': '3. No Automatic Attorney-Client Relationship',
    'te.p4': 'Communication through the contact form, email, phone call, or instant messaging (WhatsApp) <strong>does not by itself establish a formal attorney-client relationship</strong>. The provision of legal services is subject to a case-specific analysis, verification of potential conflicts of interest, and formalization of the corresponding contractual instrument.',
    'te.h4': '4. Initial Legal Consultation, Hours &amp; Criminal Duty',
    'te.p5': 'The initial legal consultation has a cost and includes the presentation of the facts, a preliminary review of the available information, and the identification of possible legal alternatives. The amount is provided at first contact with the specialist. If the engagement of professional services is formalized, the amount covered by the consultation may be considered in restructuring the total fee, according to the nature, complexity, and scope of the matter.',
    'te.p6': 'Corporate assistance for consultations during regular hours is provided Monday through Friday, 9:00 a.m. to 6:00 p.m. The permanent 24-hour, 7-day coverage applies exclusively to criminal matters.',
    'te.h5': '5. Intellectual Property and Reserved Rights',
    'te.p7': 'The name <strong>GirTor &amp; Asociados, S.C</strong>, its &ldquo;GR&rdquo; emblem, logos, photographs, source code, design, and institutional writing are the exclusive intellectual property of GirTor &amp; Asociados, S.C, protected by the Federal Copyright Law and the Federal Law for the Protection of Industrial Property. Their total or partial reproduction, distribution, or modification without prior written authorization is prohibited.',
    'te.h6': '6. External Links',
    'te.p8': 'This portal may contain links to third-party services (such as Google Maps or WhatsApp) solely to facilitate your location and contact. GirTor &amp; Asociados, S.C assumes no responsibility for the operation or independent policies of those platforms.',
    'te.h7': '7. Applicable Law and Jurisdiction',
    'te.p9': 'For the interpretation, performance, or any dispute arising from access to or use of this website, the laws in force in the United Mexican States shall apply, with the parties expressly submitting to the jurisdiction of the competent courts of Mexico City, waiving any other forum that may correspond to them.'
  };

  /* ── Estado ── */
  var lang = 'es';
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'es') lang = saved;
  } catch (e) { /* localStorage no disponible */ }

  function t(key) {
    if (lang === 'en' && EN[key]) return EN[key];
    return null;
  }

  /* Traduce un string; si no existe traducción, devuelve el original. */
  function translate(key, fallback) {
    var v = t(key);
    return v !== null ? v : fallback;
  }

  /* Captura el contenido original (español) la primera vez. */
  function captureOriginal(el, prop) {
    if (el.__i18nOrig === undefined) {
      el.__i18nOrig = { text: el.textContent, html: el.innerHTML };
    }
    return el.__i18nOrig[prop];
  }

  function applyText(el, key) {
    if (lang === 'en') {
      var v = EN[key];
      if (v === undefined) return;
      el.textContent = v;
    } else {
      el.textContent = captureOriginal(el, 'text');
    }
  }

  function applyHtml(el, key) {
    if (lang === 'en') {
      var v = EN[key];
      if (v === undefined) return;
      el.innerHTML = v;
    } else {
      el.innerHTML = captureOriginal(el, 'html');
    }
  }

  function applyAttr(el, spec) {
    var pairs = spec.split(';');
    for (var i = 0; i < pairs.length; i++) {
      var kv = pairs[i].split(':');
      if (kv.length < 2) continue;
      var attr = kv[0].trim();
      var key = kv.slice(1).join(':').trim();
      if (lang === 'en') {
        var v = EN[key];
        if (v === undefined) continue;
        el.setAttribute(attr, v);
      } else {
        if (el.__i18nAttrs === undefined) {
          el.__i18nAttrs = {};
          var attrs = el.attributes;
          for (var j = 0; j < attrs.length; j++) {
            el.__i18nAttrs[attrs[j].name] = attrs[j].value;
          }
        }
        el.setAttribute(attr, el.__i18nAttrs[attr]);
      }
    }
  }

  function applyLanguage(next) {
    lang = (next === 'en') ? 'en' : 'es';
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}

    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      applyText(el, el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      applyHtml(el, el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      applyAttr(el, el.getAttribute('data-i18n-attr'));
    });

    document.querySelectorAll('.lang-current').forEach(function (el) {
      el.textContent = lang.toUpperCase();
    });
    document.querySelectorAll('.lang-option').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang') === lang);
    });

    window.dispatchEvent(new CustomEvent('girtor:langchange', { detail: { lang: lang } }));
  }

  function getLang() { return lang; }

  /* API pública para contenido dinámico (main.js) */
  window.GirTorI18n = {
    getLang: getLang,
    t: function (key, fallback) {
      if (lang === 'en' && EN[key] !== undefined) return EN[key];
      return fallback;
    },
    setLang: applyLanguage
  };

  function closeLangMenus() {
    document.querySelectorAll('.lang-switch.open').forEach(function (sw) {
      sw.classList.remove('open');
      var t = sw.querySelector('.lang-toggle');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
  }

  /* Inicialización */
  function init() {
    applyLanguage(lang);

    document.querySelectorAll('.lang-option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-lang');
        if (next !== lang) applyLanguage(next);
        closeLangMenus();
      });
    });

    document.querySelectorAll('.lang-toggle').forEach(function (toggle) {
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        var sw = toggle.closest('.lang-switch');
        var isOpen = sw.classList.contains('open');
        closeLangMenus();
        if (!isOpen) {
          sw.classList.add('open');
          toggle.setAttribute('aria-expanded', 'true');
        }
      });
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.lang-switch')) closeLangMenus();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLangMenus();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
