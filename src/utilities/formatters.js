export function formatPrice(amount, currency = 'PHP') {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(value) {
  if (!value) {
    return '-'
  }

  return new Date(`${value}T00:00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function countNights(checkIn, checkOut) {
  const millisecondsPerDay = 24 * 60 * 60 * 1000
  const nights = Math.round((new Date(checkOut) - new Date(checkIn)) / millisecondsPerDay)

  if (Number.isNaN(nights)) {
    return 1
  }

  return Math.max(nights, 1)
}