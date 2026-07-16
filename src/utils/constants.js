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

export const PEOPLE = {
  arthur: { key: 'arthur', label: 'Arthur', color: '#0F5C52' },
  isa: { key: 'isa', label: 'Isa', color: '#E0604C' },
}

export const SAVINGS_ENTRY_TYPES = {
  monthly: { key: 'monthly', label: 'Economia mensal' },
  thirteenth: { key: 'thirteenth', label: '13º salário' },
  other: { key: 'other', label: 'Outro extra' },
}
