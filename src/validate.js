// Checks one booking. Returns a list of problems (empty list = OK).
function validateBooking({ name, date }, now = new Date()) {
  const errors = [];

  // Rule 1: name required, max 50 letters
  if (!name || !name.trim()) errors.push('Name is required');
  else if (name.trim().length > 50) errors.push('Name must be 50 characters or less');

  // Rule 2: date required, valid, in the future
  if (!date) errors.push('Date is required');
  else {
    const d = new Date(date);
    if (isNaN(d.getTime())) errors.push('Date is not valid');
    else if (d <= now) errors.push('Date must be in the future');
  }
  return errors;
}
module.exports = { validateBooking };