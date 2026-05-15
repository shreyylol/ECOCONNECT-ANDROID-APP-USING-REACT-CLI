const buildPickupMessage = ({user, wasteType, quantityKg, notes, location, industryName}) => {
  const safeNotes = notes || 'None';
  const safeAddress = location.address || 'Shared from device GPS';
  return [
    'EcoConnect pickup request',
    `Industry: ${industryName}`,
    `User: ${user.fullName}`,
    `Phone: ${user.phone || 'Not provided'}`,
    `Waste: ${wasteType}`,
    `Quantity: ${quantityKg} kg`,
    `Notes: ${safeNotes}`,
    `Pickup location: ${location.latitude}, ${location.longitude}`,
    `Address hint: ${safeAddress}`,
  ].join('\n');
};

const buildWhatsappUrl = (number, message) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

module.exports = {
  buildPickupMessage,
  buildWhatsappUrl,
};
