/* =========================================================================
   COPPER VALLEY CLUB — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "Copper Valley Club",
    shortName: "CV",
    tagline: "Red Clay & Pickleball in Cheshire",
  },

  contact: {
    venueName: "Copper Valley Club",
    address: "5 Copper Valley Ct., Cheshire, CT",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Copper+Valley+Club+Cheshire+CT",
    phone: "203-439-6360",
    phoneHref: "tel:+12034396360",
    email: "thecoppervalleyclub@gmail.com",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.copper-valley-club.example/schedule",
      title: "Book a Court",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}],
      fallbackEmail: {
        to: "thecoppervalleyclub@gmail.com",
        subject: "Book a Court",
        body: "Hi Copper Valley Club,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    pickleball: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.copper-valley-club.example/schedule",
      title: "Pickleball Play",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}],
      fallbackEmail: {
        to: "thecoppervalleyclub@gmail.com",
        subject: "Pickleball Play",
        body: "Hi,\n\nI'd like to register for Pickleball Play.\n\nThank you!",
      },
    },

    camp: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.copper-valley-club.example/schedule",
      title: "Register for Camp",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}],
      fallbackEmail: {
        to: "thecoppervalleyclub@gmail.com",
        subject: "Register for Camp",
        body: "Hi,\n\nI'd like to register for Register for Camp.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.copper-valley-club.example/schedule",
      title: "Come See the Club",
      subtitle: "Have a look around, meet whoever is on that day, and decide from there. No pressure either way.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}],
      fallbackEmail: {
        to: "thecoppervalleyclub@gmail.com",
        subject: "Come See the Club",
        body: "Hi Copper Valley Club,\n\nI'm interested in Come See the Club.\n\nThank you!",
      },
    },
  },
};
