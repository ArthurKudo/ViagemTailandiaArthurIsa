// Data do embarque: 07/02/2027 (mês em índice 0 -> 1 = fevereiro)
export const TRIP_DATE = new Date(2027, 1, 7)

export const DEFAULT_CATEGORIES = [
  'Passagem',
  'Hospedagem',
  'Seguro',
  'Vistos',
  'Transporte',
  'Alimentação',
  'Passeios',
  'Preparativos',
  'Presentes',
]

// Guias (etapas da viagem), em ordem cronológica. `startDate` é usado pra preencher
// a data dos itens pré-carregados — não parseamos `dateRange` (é só texto de exibição).
export const GUIAS = [
  {
    key: 'bangkok-chegada',
    label: 'Bangkok (chegada)',
    dateRange: '08/02 – 09/02',
    nights: 2,
    startDate: new Date(2027, 1, 8),
  },
  {
    key: 'phuket',
    label: 'Phuket',
    dateRange: '10/02 – 12/02',
    nights: 3,
    startDate: new Date(2027, 1, 10),
  },
  {
    key: 'koh-phi-phi',
    label: 'Koh Phi Phi',
    dateRange: '13/02 – 19/02',
    nights: 7,
    startDate: new Date(2027, 1, 13),
  },
  {
    key: 'krabi',
    label: 'Krabi',
    dateRange: '20/02 – 22/02',
    nights: 3,
    startDate: new Date(2027, 1, 20),
  },
  {
    key: 'chiang-mai',
    label: 'Chiang Mai',
    dateRange: '23/02 – 26/02',
    nights: 4,
    startDate: new Date(2027, 1, 23),
  },
  {
    key: 'bangkok-volta',
    label: 'Bangkok (volta)',
    dateRange: '27/02 – 01/03',
    nights: 3,
    startDate: new Date(2027, 1, 27),
  },
  {
    key: 'geral',
    label: 'Geral',
    dateRange: null,
    nights: null,
    startDate: null,
  },
]

export const DEFAULT_GUIA = 'geral'

// Itens-base sugeridos por guia (valor em branco — o casal preenche depois).
export const SEED_ITEMS = {
  'bangkok-chegada': [
    { name: 'Hospedagem (2 noites)', category: 'Hospedagem' },
    { name: 'Transporte aeroporto→hotel', category: 'Transporte' },
    { name: 'Passeio Grande Palácio/Wat Pho', category: 'Passeios' },
    { name: 'Alimentação (2 dias)', category: 'Alimentação' },
    { name: 'Voo Bangkok→Phuket', category: 'Passagem' },
  ],
  phuket: [
    { name: 'Hospedagem (3 noites)', category: 'Hospedagem' },
    { name: 'Transporte aeroporto→hotel', category: 'Transporte' },
    { name: 'Passeio praias/ilhas', category: 'Passeios' },
    { name: 'Alimentação (3 dias)', category: 'Alimentação' },
    { name: 'Barco Phuket→Koh Phi Phi', category: 'Transporte' },
  ],
  'koh-phi-phi': [
    { name: 'Hospedagem (7 noites)', category: 'Hospedagem' },
    { name: 'Tour de barco Ilhas Phi Phi/Maya Bay', category: 'Passeios' },
    { name: 'Snorkeling', category: 'Passeios' },
    { name: 'Alimentação (7 dias)', category: 'Alimentação' },
    { name: 'Barco Koh Phi Phi→Krabi', category: 'Transporte' },
  ],
  krabi: [
    { name: 'Hospedagem (3 noites)', category: 'Hospedagem' },
    { name: 'Passeio Railay Beach', category: 'Passeios' },
    { name: 'Alimentação (3 dias)', category: 'Alimentação' },
    { name: 'Krabi→Chiang Mai (voo c/ conexão)', category: 'Passagem' },
  ],
  'chiang-mai': [
    { name: 'Hospedagem (4 noites)', category: 'Hospedagem' },
    { name: 'Templos (Doi Suthep)', category: 'Passeios' },
    { name: 'Elephant Sanctuary', category: 'Passeios' },
    { name: 'Alimentação (4 dias)', category: 'Alimentação' },
    { name: 'Voo Chiang Mai→Bangkok', category: 'Passagem' },
  ],
  'bangkok-volta': [
    { name: 'Hospedagem (3 noites)', category: 'Hospedagem' },
    { name: 'Mercado flutuante ou Chinatown', category: 'Passeios' },
    { name: 'Vida noturna/Rooftop bar', category: 'Passeios' },
    { name: 'Alimentação (3 dias)', category: 'Alimentação' },
    { name: 'Transporte hotel→aeroporto', category: 'Transporte' },
  ],
  geral: [
    { name: 'Voo internacional ida', category: 'Passagem' },
    { name: 'Voo internacional volta', category: 'Passagem' },
    { name: 'Visto (se aplicável)', category: 'Vistos' },
    { name: 'Seguro viagem', category: 'Seguro' },
    { name: 'Chip/eSIM', category: 'Preparativos' },
  ],
}

export const PEOPLE = {
  arthur: { key: 'arthur', label: 'Arthur', color: '#0F5C52' },
  isa: { key: 'isa', label: 'Isa', color: '#E0604C' },
}

export const SAVINGS_ENTRY_TYPES = {
  monthly: { key: 'monthly', label: 'Economia mensal' },
  thirteenth: { key: 'thirteenth', label: '13º salário' },
  other: { key: 'other', label: 'Outro extra' },
}
