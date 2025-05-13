export const menuItems = [
    { id: 1, title: 'Lavorazioni', description: 'Gestione contatori acqua', path: '/dettagli/lavorazioni' },
    { id: 2, title: 'Carichi', description: 'Gestione carichi', path: '/dettagli/carichi' },
    { id: 3, title: 'Operatori', description: 'Gestione letturisti', path: '/dettagli/operatori' },
    // aggiungi altre voci...
  ];
  
  export const contenutiPerTitle: Record<string, Array<{ id: string; title: string; description: string; path: string  }>> = {
    lavorazioni: [
      { id: 'a', title: 'Dettaglio A1', description: 'Contenuto di dettaglio A1', path: '/dettagli/lavorazioni' },
      { id: 'b', title: 'Dettaglio A2', description: 'Contenuto di dettaglio A2', path: '/dettagli/lavorazioni' },
    ],
    carichi: [
      { id: 'a', title: 'Dettaglio B1', description: 'Contenuto di dettaglio B1', path: '/dettagli/carichi' },
      { id: 'b', title: 'Dettaglio B2', description: 'Contenuto di dettaglio B2', path: '/dettagli/carichi' },
    ],
    operatori: [
        { id: 'a', title: 'Ruoli', description: 'Contenuto di dettaglio C1', path: '/dettagli/operatori'},
        { id: 'b', title: 'Lista Operatori', description: 'Lista di tutti gli operatori', path: '/dettagli/operatori/lista-operatori'},
        { id: 'c', title: 'Operatori Per Commessa', description: 'Lista di tutti gli operatori', path: '/dettagli/operatori'},
        { id: 'd', title: 'Contratti', description: 'Lista di tutti gli operatori', path: '/dettagli/operatori'}
    ]
  };
  