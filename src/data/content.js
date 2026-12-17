import { Layers, PenTool, CreditCard, Share2, FileImage, Monitor, Code2, LayoutTemplate, Image, GalleryHorizontal } from 'lucide-react'

export const serviceIcons = { s1: PenTool, s2: Layers, s3: CreditCard, s4: Share2, s5: FileImage, s6: Monitor, s7: Code2, s8: LayoutTemplate, s9: Image, s10: GalleryHorizontal }
export const skillBars = [['Adobe Illustrator', 90], ['Adobe Photoshop', 85], ['Figma', 70], ['Canva', 80]]
export const categoryIds = ['all', 'logo', 'branding', 'social', 'webdesign', 'webdev']

export const content = {
  en: {
    nav: { about: 'About', skills: 'Skills', services: 'Services', portfolio: 'Portfolio', journey: 'Journey', faq: 'FAQ', blog: 'Blog', contact: 'Contact' },
    ui: { theme: 'Toggle light and dark mode', lang: 'Switch language', menu: 'Open menu', close: 'Close', top: 'Scroll to top', loading: 'Loading' },
    hero: {
      since: 'Working since 2022', name: 'Fahmida Begum', title: 'Graphic Designer & Digital Marketer', tagline: 'Helping Brands Grow Digitally.',
      intro: "I'm a professional Graphic Designer and Digital Marketer passionate about creating visually compelling designs and helping brands build a strong digital presence. I specialize in graphic design, logo design, branding, and creative visual communication. My goal is to deliver high-quality creative solutions that help businesses stand out and grow.",
      cta1: 'Explore My Work', cta2: "Let's Work Together", photoAlt: 'Portrait of Fahmida Begum, graphic designer and digital marketer'
    },
    about: {
      title: 'About me', lead: 'Creative design with a clear purpose: helping your business stand out and grow.',
      journeyT: 'Career journey', journey: 'I started working in 2022 in graphic design and digital marketing, building skills in logo design, branding and social media visuals.',
      philT: 'Creative philosophy', phil: 'Good design is clear, intentional and useful. Every logo, banner or post should help a business communicate better and be remembered.',
      goalT: 'Professional goal', goal: 'To become an established international freelancer and work with global clients and businesses.',
      eduT: 'Education', edu: 'Department of Economics, Noakhali Government College (2023). Earlier studies at Lakshmipur Government College.',
      trainT: 'Training', train: 'Freelancing Course Certificate, E-Learning & Earning Ltd.', cv: 'Download CV'
    },
    skills: { title: 'Skills & expertise', sub: 'Design tools I work with every day.', expertiseT: 'Areas of expertise', toolsT: 'Other tools I have listed', toolsNote: 'Additional tools I am familiar with.',
      expertise: ['Graphic Design', 'Logo Design', 'Brand Identity', 'Flyer Design', 'Banner Design', 'Social Media Design'] },
    services: {
      title: 'Services', sub: 'Creative design solutions for brands that want to look professional and grow.', cta: 'Request this service',
      items: [
        { id: 's1', title: 'Logo Design', desc: 'Distinctive, memorable logos that represent your business clearly in print and online.' },
        { id: 's2', title: 'Brand Identity Design', desc: 'A consistent visual identity of logo, colors and typography so your brand looks professional everywhere.' },
        { id: 's3', title: 'Business Card Design', desc: 'Clean, print-ready business cards that make a strong first impression.' },
        { id: 's4', title: 'Social Media Post Design', desc: 'Eye-catching post designs that keep your feed consistent and on brand.' },
        { id: 's5', title: 'Flyer & Poster Design', desc: 'Attention-grabbing flyers and posters for promotions, events and announcements.' },
        { id: 's6', title: 'Website Design', desc: 'Modern, clear website layouts that present your business and guide visitors to take action.' },
        { id: 's7', title: 'Website Development', desc: 'WordPress-based website setup for small businesses. Scope is confirmed with you before work begins.' },
        { id: 's8', title: 'UI/UX Design', desc: 'User-friendly interface designs in Figma that are easy to understand and use.' },
        { id: 's9', title: 'Social Media Banner Design', desc: 'Banners and ad creatives sized correctly for each platform.' },
        { id: 's10', title: 'Social Media Cover Design', desc: 'Profile and page covers that present your brand professionally on Facebook, LinkedIn and more.' }
      ],
      clientsT: 'Who I work with', clients: ['Small Business Owners', 'Startups', 'E-commerce Businesses', 'Personal Brands', 'International Clients'],
      whyT: 'Why choose me',
      why: [['Creativity', 'Original ideas shaped around your business.'], ['Quality', 'Careful, polished work in every file.'], ['Professionalism', 'Clear communication from brief to final files.']]
    },
    portfolio: {
      title: 'Portfolio', sub: 'A selection of my design work.', filters: { all: 'All Projects', logo: 'Logo Design', branding: 'Branding', social: 'Social Media Design', webdesign: 'Web Design', webdev: 'Web Development' },
      view: 'View Project', drive: 'View Full Portfolio on Google Drive', behance: 'See more on Behance', placeholder: 'Placeholder: replace with real work', empty: 'No projects in this category yet.',
      noDetails: 'Project details will be added soon.', open: 'Open project', zoom: 'Click image to enlarge', closeZoom: 'Close enlarged image'
    },
    journey: {
      title: 'Experience & education', expT: 'Professional experience', exp: 'Graphic Design and Digital Marketing', expWhen: 'Working since 2022',
      eduT: 'Education', edu1: 'Lakshmipur Government College', edu2: 'Noakhali Government College', edu2d: 'Department of Economics, passing year 2023',
      trainT: 'Training', train: 'Freelancing Course', trainOrg: 'E-Learning & Earning Ltd.'
    },
    achievements: { title: 'Certifications', sub: 'Freelancing Course Certificate, E-Learning & Earning Ltd.', upload: 'Preview your certificate', hint: 'Select the certificate image to preview it here. To publish it, set certificateImage in src/config/site.js.', alt: 'Freelancing course certificate from E-Learning & Earning Ltd.' },
    testimonials: { title: 'Client testimonials' },
    faq: { title: 'Frequently asked questions', items: [
      ['Who is Fahmida Begum?', 'Fahmida Begum is a graphic designer and digital marketer from Lakshmipur, Bangladesh. She has been working since 2022.'],
      ['What services does Fahmida offer?', 'Logo design, brand identity, business cards, social media designs, flyers and posters, banners and covers, plus website design, UI/UX design and WordPress-based website setup.'],
      ['What type of businesses does she work with?', 'Small business owners, startups, e-commerce businesses, personal brands and international clients.'],
      ['Does she work with international clients?', 'Yes. Her goal is to become an established international freelancer, and she welcomes clients from any country.'],
      ['What tools does she use?', 'Adobe Illustrator, Adobe Photoshop, Figma and Canva for design, with VS Code, GitHub and WordPress as additional tools.'],
      ['Can clients request custom logo designs?', 'Yes. Share your business name, preferred style and audience, and your logo is designed for you.'],
      ['Does she provide brand identity design?', 'Yes. Brand identity covers your logo, colors, typography and supporting materials.'],
      ['How can clients discuss a project?', 'Use the contact form, email fahmidaetu@gmail.com, or message on WhatsApp at 01825945405.'],
      ['Where can visitors see her previous work?', 'In the Portfolio section on this page, in the full Google Drive portfolio, or on Behance.'],
      ['How can someone contact Fahmida?', 'By email at fahmidaetu@gmail.com, on WhatsApp at 01825945405, or with the contact form on this page.']
    ] },
    blog: { title: 'Blog', sub: 'Articles on design and branding are coming soon.', sample: 'Sample placeholder, not a published article', topics: ['Graphic Design Tips', 'Logo Design Trends', 'Branding Strategies', 'Digital Marketing', 'Creative Inspiration'] },
    contact: {
      title: "Let's work together", sub: 'Tell me about your project and I will reply as soon as I can.',
      name: 'Full name', email: 'Email address', subject: 'Subject', service: 'Service required', budget: 'Project budget (optional)', message: 'Message',
      choose: 'Choose a service', other: 'Other', send: 'Send Message', sending: 'Sending...', emailMe: 'Email me', whatsapp: 'Chat on WhatsApp', locationT: 'Location',
      success: 'Thank you! Your message was sent. I will get back to you soon.',
      error: 'Your message could not be sent. Please try again, or email or WhatsApp me directly.',
      unconfigured: 'The contact form is not connected yet. Please email or WhatsApp me directly.',
      v: { name: 'Enter your full name.', email: 'Enter a valid email address.', subject: 'Enter a subject.', service: 'Choose a service.', message: 'Write at least 10 characters.' }
    },
    footer: { nav: 'Quick links', services: 'Services', rights: 'All Rights Reserved.', brand: 'Helping Brands Grow Digitally Through Creative Design & Visual Identity.' },
    nf: { title: 'Page not found', text: 'The page you are looking for does not exist.', back: 'Back to home' }
  },

  bn: {
    nav: { about: 'আমার সম্পর্কে', skills: 'দক্ষতা', services: 'সেবা', portfolio: 'পোর্টফোলিও', journey: 'যাত্রা', faq: 'প্রশ্নোত্তর', blog: 'ব্লগ', contact: 'যোগাযোগ' },
    ui: { theme: 'লাইট ও ডার্ক মোড পরিবর্তন', lang: 'ভাষা পরিবর্তন', menu: 'মেনু খুলুন', close: 'বন্ধ করুন', top: 'উপরে যান', loading: 'লোড হচ্ছে' },
    hero: {
      since: '২০২২ সাল থেকে কাজ করছি', name: 'ফাহমিদা বেগম', title: 'গ্রাফিক ডিজাইনার ও ডিজিটাল মার্কেটার', tagline: 'ব্র্যান্ডকে ডিজিটালি এগিয়ে নিতে সাহায্য করি।',
      intro: 'আমি একজন পেশাদার গ্রাফিক ডিজাইনার ও ডিজিটাল মার্কেটার। দৃষ্টিনন্দন ডিজাইন তৈরি করা এবং ব্র্যান্ডের শক্তিশালী ডিজিটাল উপস্থিতি গড়ে তুলতে সাহায্য করা আমার আগ্রহের জায়গা। গ্রাফিক ডিজাইন, লোগো ডিজাইন, ব্র্যান্ডিং ও সৃজনশীল ভিজ্যুয়াল কমিউনিকেশনে আমি বিশেষভাবে কাজ করি। আমার লক্ষ্য মানসম্মত সৃজনশীল সমাধান দেওয়া, যাতে আপনার ব্যবসা আলাদাভাবে চোখে পড়ে এবং এগিয়ে যায়।',
      cta1: 'আমার কাজ দেখুন', cta2: 'একসাথে কাজ করি', photoAlt: 'গ্রাফিক ডিজাইনার ও ডিজিটাল মার্কেটার ফাহমিদা বেগমের ছবি'
    },
    about: {
      title: 'আমার সম্পর্কে', lead: 'সুস্পষ্ট উদ্দেশ্যের সৃজনশীল ডিজাইন: আপনার ব্যবসাকে আলাদা করে তুলতে ও বড় হতে সাহায্য করা।',
      journeyT: 'কর্মজীবনের যাত্রা', journey: '২০২২ সালে আমি গ্রাফিক ডিজাইন ও ডিজিটাল মার্কেটিংয়ে কাজ শুরু করি এবং লোগো ডিজাইন, ব্র্যান্ডিং ও সোশ্যাল মিডিয়া ভিজ্যুয়ালে দক্ষতা গড়ে তুলছি।',
      philT: 'সৃজনশীল দর্শন', phil: 'ভালো ডিজাইন হয় পরিষ্কার, উদ্দেশ্যপূর্ণ ও কাজে লাগার মতো। প্রতিটি লোগো, ব্যানার বা পোস্ট ব্যবসাকে ভালোভাবে বার্তা পৌঁছাতে ও মনে থাকতে সাহায্য করবে।',
      goalT: 'পেশাগত লক্ষ্য', goal: 'একজন প্রতিষ্ঠিত আন্তর্জাতিক ফ্রিল্যান্সার হওয়া এবং বিশ্বব্যাপী ক্লায়েন্ট ও ব্যবসার সাথে কাজ করা।',
      eduT: 'শিক্ষা', edu: 'অর্থনীতি বিভাগ, নোয়াখালী সরকারি কলেজ (২০২৩)। এর আগে লক্ষ্মীপুর সরকারি কলেজে পড়াশোনা।',
      trainT: 'প্রশিক্ষণ', train: 'ফ্রিল্যান্সিং কোর্স সার্টিফিকেট, ই-লার্নিং অ্যান্ড আর্নিং লিমিটেড।', cv: 'সিভি ডাউনলোড'
    },
    skills: { title: 'দক্ষতা ও বিশেষত্ব', sub: 'প্রতিদিন যেসব ডিজাইন টুলে কাজ করি।', expertiseT: 'দক্ষতার ক্ষেত্র', toolsT: 'আরও যেসব টুল তালিকাভুক্ত', toolsNote: 'যেসব অতিরিক্ত টুলের সাথে পরিচিত।',
      expertise: ['গ্রাফিক ডিজাইন', 'লোগো ডিজাইন', 'ব্র্যান্ড আইডেন্টিটি', 'ফ্লায়ার ডিজাইন', 'ব্যানার ডিজাইন', 'সোশ্যাল মিডিয়া ডিজাইন'] },
    services: {
      title: 'সেবাসমূহ', sub: 'পেশাদার ও বিকাশমান ব্র্যান্ডের জন্য সৃজনশীল ডিজাইন সমাধান।', cta: 'এই সেবা চাই',
      items: [
        { id: 's1', title: 'লোগো ডিজাইন', desc: 'স্বতন্ত্র ও মনে রাখার মতো লোগো, যা প্রিন্ট ও অনলাইনে আপনার ব্যবসাকে স্পষ্টভাবে তুলে ধরে।' },
        { id: 's2', title: 'ব্র্যান্ড আইডেন্টিটি ডিজাইন', desc: 'লোগো, রং ও টাইপোগ্রাফি নিয়ে সামঞ্জস্যপূর্ণ ভিজ্যুয়াল পরিচয়, যাতে ব্র্যান্ড সব জায়গায় পেশাদার দেখায়।' },
        { id: 's3', title: 'বিজনেস কার্ড ডিজাইন', desc: 'পরিচ্ছন্ন, প্রিন্ট-রেডি বিজনেস কার্ড, যা প্রথম দেখাতেই ছাপ ফেলে।' },
        { id: 's4', title: 'সোশ্যাল মিডিয়া পোস্ট ডিজাইন', desc: 'নজরকাড়া পোস্ট ডিজাইন, যা আপনার ফিডকে ব্র্যান্ডের সাথে সামঞ্জস্যপূর্ণ রাখে।' },
        { id: 's5', title: 'ফ্লায়ার ও পোস্টার ডিজাইন', desc: 'প্রচার, ইভেন্ট ও ঘোষণার জন্য দৃষ্টি আকর্ষণকারী ফ্লায়ার ও পোস্টার।' },
        { id: 's6', title: 'ওয়েবসাইট ডিজাইন', desc: 'আধুনিক ও পরিষ্কার ওয়েবসাইট লেআউট, যা ব্যবসাকে তুলে ধরে এবং ভিজিটরদের পদক্ষেপ নিতে সহায়তা করে।' },
        { id: 's7', title: 'ওয়েবসাইট ডেভেলপমেন্ট', desc: 'ছোট ব্যবসার জন্য ওয়ার্ডপ্রেস-ভিত্তিক ওয়েবসাইট সেটআপ। কাজ শুরুর আগে পরিধি আপনার সাথে নিশ্চিত করা হয়।' },
        { id: 's8', title: 'ইউআই/ইউএক্স ডিজাইন', desc: 'ফিগমায় ব্যবহারবান্ধব ইন্টারফেস ডিজাইন, যা বোঝা ও ব্যবহার করা সহজ।' },
        { id: 's9', title: 'সোশ্যাল মিডিয়া ব্যানার ডিজাইন', desc: 'প্রতিটি প্ল্যাটফর্মের সঠিক মাপে ব্যানার ও বিজ্ঞাপনের ডিজাইন।' },
        { id: 's10', title: 'সোশ্যাল মিডিয়া কভার ডিজাইন', desc: 'ফেসবুক, লিংকডইন ইত্যাদিতে ব্র্যান্ডকে পেশাদারভাবে তুলে ধরে এমন প্রোফাইল ও পেজ কভার।' }
      ],
      clientsT: 'যাদের সাথে কাজ করি', clients: ['ছোট ব্যবসার মালিক', 'স্টার্টআপ', 'ই-কমার্স ব্যবসা', 'পার্সোনাল ব্র্যান্ড', 'আন্তর্জাতিক ক্লায়েন্ট'],
      whyT: 'কেন আমাকে বেছে নেবেন',
      why: [['সৃজনশীলতা', 'আপনার ব্যবসাকে ঘিরে মৌলিক আইডিয়া।'], ['মান', 'প্রতিটি ফাইলে যত্নশীল ও নিখুঁত কাজ।'], ['পেশাদারিত্ব', 'ব্রিফ থেকে ফাইনাল ফাইল পর্যন্ত স্পষ্ট যোগাযোগ।']]
    },
    portfolio: {
      title: 'পোর্টফোলিও', sub: 'আমার ডিজাইন কাজের একটি সংকলন।', filters: { all: 'সব প্রজেক্ট', logo: 'লোগো ডিজাইন', branding: 'ব্র্যান্ডিং', social: 'সোশ্যাল মিডিয়া ডিজাইন', webdesign: 'ওয়েব ডিজাইন', webdev: 'ওয়েব ডেভেলপমেন্ট' },
      view: 'প্রজেক্ট দেখুন', drive: 'গুগল ড্রাইভে পুরো পোর্টফোলিও দেখুন', behance: 'বেহান্সে আরও দেখুন', placeholder: 'প্লেসহোল্ডার: আসল কাজ দিয়ে বদলান', empty: 'এই ক্যাটাগরিতে এখনো কোনো প্রজেক্ট নেই।',
      noDetails: 'প্রজেক্টের বিস্তারিত শীঘ্রই যোগ করা হবে।', open: 'প্রজেক্ট খুলুন', zoom: 'বড় করে দেখতে ছবিতে ক্লিক করুন', closeZoom: 'বড় ছবি বন্ধ করুন'
    },
    journey: {
      title: 'অভিজ্ঞতা ও শিক্ষা', expT: 'পেশাগত অভিজ্ঞতা', exp: 'গ্রাফিক ডিজাইন ও ডিজিটাল মার্কেটিং', expWhen: '২০২২ সাল থেকে কাজ করছি',
      eduT: 'শিক্ষা', edu1: 'লক্ষ্মীপুর সরকারি কলেজ', edu2: 'নোয়াখালী সরকারি কলেজ', edu2d: 'অর্থনীতি বিভাগ, পাসের বছর ২০২৩',
      trainT: 'প্রশিক্ষণ', train: 'ফ্রিল্যান্সিং কোর্স', trainOrg: 'ই-লার্নিং অ্যান্ড আর্নিং লিমিটেড'
    },
    achievements: { title: 'সনদ ও সার্টিফিকেট', sub: 'ফ্রিল্যান্সিং কোর্স সার্টিফিকেট, ই-লার্নিং অ্যান্ড আর্নিং লিমিটেড।', upload: 'সার্টিফিকেটের প্রিভিউ দেখুন', hint: 'সার্টিফিকেটের ছবি বেছে নিলে এখানে প্রিভিউ দেখা যাবে। প্রকাশ করতে src/config/site.js-এ certificateImage সেট করুন।', alt: 'ই-লার্নিং অ্যান্ড আর্নিং লিমিটেডের ফ্রিল্যান্সিং কোর্স সার্টিফিকেট' },
    testimonials: { title: 'ক্লায়েন্টদের মতামত' },
    faq: { title: 'সাধারণ জিজ্ঞাসা', items: [
      ['ফাহমিদা বেগম কে?', 'ফাহমিদা বেগম লক্ষ্মীপুর, বাংলাদেশের একজন গ্রাফিক ডিজাইনার ও ডিজিটাল মার্কেটার। তিনি ২০২২ সাল থেকে কাজ করছেন।'],
      ['ফাহমিদা কী কী সেবা দেন?', 'লোগো ডিজাইন, ব্র্যান্ড আইডেন্টিটি, বিজনেস কার্ড, সোশ্যাল মিডিয়া ডিজাইন, ফ্লায়ার ও পোস্টার, ব্যানার ও কভার, এবং ওয়েবসাইট ডিজাইন, ইউআই/ইউএক্স ও ওয়ার্ডপ্রেস-ভিত্তিক ওয়েবসাইট সেটআপ।'],
      ['কোন ধরনের ব্যবসার সাথে তিনি কাজ করেন?', 'ছোট ব্যবসার মালিক, স্টার্টআপ, ই-কমার্স ব্যবসা, পার্সোনাল ব্র্যান্ড এবং আন্তর্জাতিক ক্লায়েন্ট।'],
      ['তিনি কি আন্তর্জাতিক ক্লায়েন্টের সাথে কাজ করেন?', 'হ্যাঁ। প্রতিষ্ঠিত আন্তর্জাতিক ফ্রিল্যান্সার হওয়াই তাঁর লক্ষ্য, এবং যেকোনো দেশের ক্লায়েন্টকে তিনি স্বাগত জানান।'],
      ['তিনি কোন কোন টুল ব্যবহার করেন?', 'ডিজাইনের জন্য অ্যাডোবি ইলাস্ট্রেটর, অ্যাডোবি ফটোশপ, ফিগমা ও ক্যানভা; অতিরিক্ত টুল হিসেবে ভিএস কোড, গিটহাব ও ওয়ার্ডপ্রেস।'],
      ['ক্লায়েন্টরা কি কাস্টম লোগো ডিজাইন চাইতে পারেন?', 'হ্যাঁ। আপনার ব্যবসার নাম, পছন্দের স্টাইল ও টার্গেট অডিয়েন্স জানান, আপনার জন্য লোগো ডিজাইন করা হবে।'],
      ['তিনি কি ব্র্যান্ড আইডেন্টিটি ডিজাইন করেন?', 'হ্যাঁ। ব্র্যান্ড আইডেন্টিটিতে থাকে লোগো, রং, টাইপোগ্রাফি ও সহায়ক ডিজাইন সামগ্রী।'],
      ['কীভাবে প্রজেক্ট নিয়ে আলোচনা করা যায়?', 'যোগাযোগ ফর্ম ব্যবহার করুন, fahmidaetu@gmail.com-এ ইমেইল করুন, অথবা ০১৮২৫৯৪৫৪০৫ নম্বরে হোয়াটসঅ্যাপে মেসেজ দিন।'],
      ['আগের কাজ কোথায় দেখা যাবে?', 'এই পেজের পোর্টফোলিও সেকশনে, গুগল ড্রাইভের পুরো পোর্টফোলিওতে, অথবা বেহান্সে।'],
      ['ফাহমিদার সাথে কীভাবে যোগাযোগ করা যাবে?', 'ইমেইল: fahmidaetu@gmail.com, হোয়াটসঅ্যাপ: ০১৮২৫৯৪৫৪০৫, অথবা এই পেজের যোগাযোগ ফর্মের মাধ্যমে।']
    ] },
    blog: { title: 'ব্লগ', sub: 'ডিজাইন ও ব্র্যান্ডিং নিয়ে লেখা শীঘ্রই আসছে।', sample: 'নমুনা প্লেসহোল্ডার, প্রকাশিত লেখা নয়', topics: ['গ্রাফিক ডিজাইন টিপস', 'লোগো ডিজাইন ট্রেন্ড', 'ব্র্যান্ডিং কৌশল', 'ডিজিটাল মার্কেটিং', 'সৃজনশীল অনুপ্রেরণা'] },
    contact: {
      title: 'একসাথে কাজ করি', sub: 'আপনার প্রজেক্ট সম্পর্কে জানান, আমি যত দ্রুত সম্ভব উত্তর দেব।',
      name: 'পূর্ণ নাম', email: 'ইমেইল ঠিকানা', subject: 'বিষয়', service: 'প্রয়োজনীয় সেবা', budget: 'প্রজেক্টের বাজেট (ঐচ্ছিক)', message: 'বার্তা',
      choose: 'একটি সেবা বেছে নিন', other: 'অন্যান্য', send: 'বার্তা পাঠান', sending: 'পাঠানো হচ্ছে...', emailMe: 'ইমেইল করুন', whatsapp: 'হোয়াটসঅ্যাপে চ্যাট', locationT: 'ঠিকানা',
      success: 'ধন্যবাদ! আপনার বার্তা পাঠানো হয়েছে। শীঘ্রই আপনার সাথে যোগাযোগ করা হবে।',
      error: 'বার্তা পাঠানো যায়নি। আবার চেষ্টা করুন, অথবা সরাসরি ইমেইল বা হোয়াটসঅ্যাপ করুন।',
      unconfigured: 'যোগাযোগ ফর্ম এখনো সংযুক্ত হয়নি। অনুগ্রহ করে সরাসরি ইমেইল বা হোয়াটসঅ্যাপ করুন।',
      v: { name: 'আপনার পূর্ণ নাম লিখুন।', email: 'সঠিক ইমেইল ঠিকানা লিখুন।', subject: 'একটি বিষয় লিখুন।', service: 'একটি সেবা বেছে নিন।', message: 'কমপক্ষে ১০টি অক্ষর লিখুন।' }
    },
    footer: { nav: 'দ্রুত লিংক', services: 'সেবাসমূহ', rights: 'সর্বস্বত্ব সংরক্ষিত।', brand: 'সৃজনশীল ডিজাইন ও ভিজ্যুয়াল আইডেন্টিটির মাধ্যমে ব্র্যান্ডকে ডিজিটালি এগিয়ে নিতে সাহায্য করি।' },
    nf: { title: 'পেজ পাওয়া যায়নি', text: 'আপনি যে পেজটি খুঁজছেন তা নেই।', back: 'হোমে ফিরে যান' }
  }
}
