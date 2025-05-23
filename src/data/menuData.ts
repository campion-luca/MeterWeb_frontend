export const menuItems = [
    { id: 1, title: 'Lavorazioni', description: 'Gestione contatori acqua', path: '/dettagli/lavorazioni' },
    { id: 2, title: 'Carichi', description: 'Gestione carichi', path: '/dettagli/carichi' },
    { id: 3, title: 'Operatori', description: 'Gestione letturisti', path: '/dettagli/operatori' },
    { id: 4, title: 'Visite', description: 'Gestione letturisti', path: '/dettagli/visite' },
    // aggiungi altre voci...
  ];
  
  export const contenutiPerTitle: Record<string, Array<{ id: string; title: string; description: string; path: string  }>> = {
    lavorazioni: [
      { id: 'a', title: 'Importazione Lavorioni', description: 'Contenuto di dettaglio A1', path: '/dettagli/lavorazioni' },
      { id: 'b', title: 'Stato Avanzamento Lavorazioni', description: 'Contenuto di dettaglio A2', path: '/dettagli/lavorazioni' },
      { id: 'c', title: 'Esportazione Lavorazioni', description: 'Contenuto di dettaglio A2', path: '/dettagli/lavorazioni' },
    ],
    carichi: [
      { id: 'a', title: 'Creazione Carichi', description: 'Contenuto di dettaglio B1', path: '/dettagli/carichi' },
      { id: 'b', title: 'Assegnazione Carichi', description: 'Contenuto di dettaglio B2', path: '/dettagli/carichi' },
      { id: 'c', title: 'Modifica Carichi', description: 'Contenuto di dettaglio B2', path: '/dettagli/carichi' },
      { id: 'd', title: 'Stato Avanazamento Carichi', description: 'Contenuto di dettaglio B2', path: '/dettagli/carichi' },
    ],
    operatori: [
        { id: 'a', title: 'Ruoli', description: 'Lista e descrizione dei ruoli', path: '/dettagli/operatori'},
        { id: 'b', title: 'Lista Operatori', description: 'Lista tutti gli operatori, crea, modifica ed elimina gli operatori', path: '/dettagli/operatori/lista-operatori'},
        { id: 'c', title: 'Operatori Per Commessa', description: 'Lista di tutti gli operatori', path: '/dettagli/operatori'},
        { id: 'd', title: 'Contratti', description: 'Lista di tutti i contratti, crea, modifica ed elimina i contratti', path: '/dettagli/operatori'}
    ],
    visite: [
      { id: 'a', title: 'Visualizza Visite', description: 'Contenuto di dettaglio C1', path: '/dettagli/visite'},
      { id: 'b', title: 'Storico Visite', description: 'Lista di tutti gli operatori', path: '/dettagli/operatori/visite'},
      { id: 'c', title: 'Visite Extra', description: 'Lista di tutti gli operatori', path: '/dettagli/visite'},
  ],
  "configurazione-generale": [
    { id: 'a', title: 'Adiende Di Lettura', description: 'Contenuto di dettaglio C1', path: '/dettagli/configurazione-generale/aziende' },
    { id: 'b', title: 'Enti E Commesse', description: 'Lista di tutti gli Operatori', path: '/dettagli/configurazione-generale/enti' }
  ]
  };
  