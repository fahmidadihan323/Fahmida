// ====== EDIT HERE: central site settings ======
export const site = {
  name: 'Fahmida Begum',
  email: 'fahmidaetu@gmail.com',
  whatsappDisplay: '01825945405',
  whatsappIntl: '8801825945405', // Bangladesh country code 880 + number without leading 0
  location: 'Lakshmipur, Bangladesh',
  logo: '/logo.svg',               // placeholder monogram: replace public/logo.svg with the real logo
  profileImage: '/profile.png',
  driveFolder: 'https://drive.google.com/drive/u/0/folders/1SNFtQ8MNq6OAISHXJPcWixtZC_mc7S8Q',
  cvFile: '',                      // e.g. '/Fahmida-Begum-CV.pdf' (put the file in /public). Empty = CV button hidden
  certificateImage: '',            // e.g. '/certificate.jpg' (put the file in /public). Empty = upload placeholder
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
  plausibleDomain: import.meta.env.VITE_PLAUSIBLE_DOMAIN || '',
  hiddenServices: []               // e.g. ['s7'] to hide "Website Development" if not offered
}
export const whatsappLink = (text = 'Hello Fahmida, I found your portfolio and would like to discuss a project.') =>
  `https://wa.me/${site.whatsappIntl}?text=${encodeURIComponent(text)}`
