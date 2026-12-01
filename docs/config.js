const config = {
  pollId: 'ferienwohnungen',
  supabaseUrl: 'https://qlnvkqedfahzqeiveydf.supabase.co',
  supabasePublishableKey: 'sb_publishable_wFFdqea92rKFT00JFaWJyw_8XuFY3_s',
  voters: ['Lea', 'Lorena', 'Tobias', 'Michelle', 'Fabian'],
  options: [
    {
      id: 'bellissima-casetta-mare',
      title: 'Bellissima Casetta Mare',
      description: 'Kačana bei Vodnjan',
      url: 'https://www.booking.com/hotel/hr/bellissima-casetta-mare.de.html?checkin=2027-06-19&checkout=2027-06-26&group_adults=5&group_children=0&no_rooms=1',
      price: 1290,
      photos: [
        ['./images/bellissima-1.jpg', 'Pool der Bellissima Casetta Mare'],
        ['./images/bellissima-2.jpg', 'Schlafzimmer der Bellissima Casetta Mare'],
        ['./images/bellissima-3.jpg', 'Wohnbereich der Bellissima Casetta Mare'],
      ],
      details: [
        'Ganzes Ferienhaus',
        '120 m² Wohnfläche',
        'Privater Pool',
        {
          text: '17 Minuten zum Meer',
          routeUrl: 'https://www.google.com/maps/dir/?api=1&origin=Ka%C4%8Dana+11b%2C+Vodnjan%2C+Croatia&destination=Beach+Fa%C5%BEana%2C+Croatia&travelmode=driving',
        },
        'Billard, Tischtennis, Spielplatz, Sommerküche',
      ],
    },
    {
      id: 'apartment-kata',
      title: 'Apartment Kata with Private Pool',
      description: 'Radetići',
      url: 'https://www.booking.com/hotel/hr/apartment-kata-with-private-pool.de.html?checkin=2027-06-19&checkout=2027-06-26&group_adults=5&group_children=0&no_rooms=1',
      price: 1266,
      photos: [
        ['./images/kata-1.jpg', 'Privater Pool von Apartment Kata'],
        ['./images/kata-2.jpg', 'Schlafzimmer von Apartment Kata'],
        ['./images/kata-3.jpg', 'Wohnzimmer von Apartment Kata'],
      ],
      details: [
        'Ganzes Apartment',
        '110 m² Wohnfläche',
        'Privater Pool',
        {
          text: '19 Minuten zum Meer',
          routeUrl: 'https://www.google.com/maps/dir/?api=1&origin=Radeti%C4%87i+75c%2C+Croatia&destination=Restaurant+Viking%2C+Limski+kanal%2C+Croatia&travelmode=driving',
        },
        {
          text: '32 Minuten zum Badestrand',
          routeUrl: 'https://www.google.com/maps/dir/?api=1&origin=Radeti%C4%87i+75c%2C+Croatia&destination=Pla%C5%BEa+Puntica%2C+Funtana%2C+Croatia&travelmode=driving',
        },
        'Umzäunter Garten',
        'Terrasse und Grill',
      ],
    },
    {
      id: 'villa-sunrise',
      title: 'Villa Sunrise',
      description: 'Medulin-Seve',
      url: 'https://www.istriensonne.de/ferienwohnung/is0767.html?beginDay=19&beginMonth=06%2C2027&endDay=26&endMonth=06%2C2027&beds=&beds=5&calc=Preis+berechnen#price',
      price: 1435,
      photos: [
        ['./images/sunrise-1.jpg', 'Pool und Außenansicht der Villa Sunrise'],
        ['./images/sunrise-2.jpg', 'Überdachte Terrasse der Villa Sunrise am Abend'],
        ['./images/sunrise-3.jpg', 'Essplatz und Außenküche der Villa Sunrise'],
      ],
      details: [
        'Ganze Villa',
        'Ca. 90 m² Wohnfläche',
        'Privater Pool mit Hydromassage',
        {
          text: '10 Minuten zum Meer',
          routeUrl: 'https://www.google.com/maps/dir/?api=1&origin=44.857183%2C13.914972&destination=Pla%C5%BEa+Mukalba%2C+Medulin%2C+Croatia&travelmode=driving',
        },
        'Komplett eingezäunter Garten',
        'Außenküche, zwei Grills, zwei Terrassen',
      ],
    },
    {
      id: 'villa-korin',
      title: 'Villa Korin',
      description: 'Svetvinčenat',
      url: 'https://www.fewo-direkt.de/ferienwohnung-ferienhaus/p2950213?chkin=2027-06-19&chkout=2027-06-26&adults=5',
      price: 1600,
      photos: [
        ['./images/korin-1.jpg', 'Pool der Villa Korin'],
        ['./images/korin-2.jpg', 'Spielzimmer der Villa Korin'],
        ['./images/korin-3.jpg', 'Außenbereich der Villa Korin'],
      ],
      details: [
        'Ganze Villa',
        '130 m² Wohnfläche',
        'Privater Pool',
        {
          text: '20 Minuten zum Meer',
          routeUrl: 'https://www.google.com/maps/dir/?api=1&origin=Haus+Korin%2C+Svetvin%C4%8Denat%2C+Croatia&destination=Restaurant+Viking%2C+Limski+kanal%2C+Croatia&travelmode=driving',
        },
        {
          text: '31 Minuten zum Badestrand',
          routeUrl: 'https://www.google.com/maps/dir/?api=1&origin=Haus+Korin%2C+Svetvin%C4%8Denat%2C+Croatia&destination=Barbariga+Beach%2C+Croatia&travelmode=driving',
        },
        'Komplett eingezäunter Garten',
        'Billard, Fahrräder, Badminton, Grill',
      ],
    },
    {
      id: 'villa-speranza',
      title: 'Villa Speranza',
      description: 'Raponji bei Svetvinčenat',
      url: 'https://www.fewo-direkt.de/ferienwohnung-ferienhaus/p2388916?chkin=2027-06-19&chkout=2027-06-26&adults=5',
      price: 1309,
      photos: [
        ['./images/speranza-1.jpg', 'Pool der Villa Speranza'],
        ['./images/speranza-2.jpg', 'Schlafzimmer der Villa Speranza'],
        ['./images/speranza-3.jpg', 'Essplatz im Freien der Villa Speranza'],
      ],
      details: [
        'Ganze Villa',
        '200 m² Wohnfläche',
        'Privater Pool',
        {
          text: '21 Minuten zum Meer',
          routeUrl: 'https://www.google.com/maps/dir/?api=1&origin=Villa+Speranza%2C+Raponji%2C+Croatia&destination=Restaurant+Viking%2C+Limski+kanal%2C+Croatia&travelmode=driving',
        },
        {
          text: '29 Minuten zum Badestrand',
          routeUrl: 'https://www.google.com/maps/dir/?api=1&origin=Villa+Speranza%2C+Raponji%2C+Croatia&destination=Barbariga+Beach%2C+Croatia&travelmode=driving',
        },
        'Komplett eingezäunter Garten',
        'Überdachte Terrasse, Grill, vier Bäder',
      ],
    },
  ],
};
