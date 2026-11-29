/* Business details, in ONE place. About, Contact, Trip delivery, Booking terms and Privacy all read this file (via biz.js).
   Anything left '' shows on the site as a soft "to come" placeholder, so fill a value here and every page picks it up.
   Razorpay's website check and India's e-commerce rules need: legal name, registered address, phone, email, grievance officer.
   Keep the phone and WhatsApp numbers with the country code, digits only (e.g. '919876543210'). */
window.BIZ = {
  brand: 'Unbucketlist',
  legalName: '',            // e.g. 'Unbucketlist Travels Private Limited' (as on the PAN / GST certificate)
  entity: '',               // e.g. 'Private limited company' / 'LLP' / 'Proprietorship'
  cin: '',                  // company or LLP number, if registered
  gstin: '',
  address: '',              // registered office, one line
  city: '',                 // where trips depart from / where we sit, e.g. 'New Delhi'
  email: '',                // bookings and questions, e.g. 'hello@unbucketlist.co'
  phone: '',                // digits with country code
  whatsapp: '',             // digits with country code; leave '' to use the phone number
  hours: '',                // e.g. 'Mon to Sat, 10 am to 7 pm IST'
  grievance: { name: '', email: '', phone: '' },   // grievance officer (consumer complaints and privacy requests)
  social: { instagram: '', linkedin: '' },        // full links
  // The people behind the trips (About page). Names and photos only once each person has said yes.
  founders: [
    { name: '', role: 'Co-founder · trip host', line: '', photo: '' },
    { name: '', role: 'Co-founder · routes and on-ground', line: '', photo: '' },
  ],
};
