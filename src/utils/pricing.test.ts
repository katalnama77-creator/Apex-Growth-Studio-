import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatINR,
  calculatePackageTotal,
  buildWhatsAppUrl,
  buildQuoteMessage,
  normalizeIndianPhone,
  validateLeadForm,
  buildLeadBookingMessage,
  formatReadableDate,
} from './pricing';

test('formatINR formats Indian Rupees correctly', () => {
  assert.equal(formatINR(0), '₹0');
  assert.equal(formatINR(3000), '₹3,000');
  assert.equal(formatINR(5000), '₹5,000');
  assert.equal(formatINR(10000), '₹10,000');
  assert.equal(formatINR(14497), '₹14,497');
});

test('calculatePackageTotal sums updated plans and add-ons accurately', () => {
  const baseNormal = calculatePackageTotal('normal', []);
  assert.equal(baseNormal.plan.name, 'Normal Website');
  assert.equal(baseNormal.addonsTotal, 0);
  assert.equal(baseNormal.grandTotal, 3000);

  const customWithTwo = calculatePackageTotal('custom', ['domain', 'seo']);
  assert.equal(customWithTwo.plan.price, 5000);
  assert.equal(customWithTwo.addonsTotal, 2498);
  assert.equal(customWithTwo.grandTotal, 7498);

  const appAll = calculatePackageTotal('app', ['domain', 'seo', 'whatsapp', 'seo']);
  assert.equal(appAll.selectedAddons.length, 3);
  assert.equal(appAll.addonsTotal, 4497);
  assert.equal(appAll.grandTotal, 14497);
});

test('buildWhatsAppUrl encodes text cleanly with new number 917973520937', () => {
  const url = buildWhatsAppUrl('Hello Apex & Team ₹5,000', '+91 79735 20937');
  assert.ok(url.startsWith('https://wa.me/917973520937?text='));
  assert.ok(url.includes(encodeURIComponent('Hello Apex & Team ₹5,000')));
});

test('buildQuoteMessage includes plan, add-ons, delivery terms, and formatted INR total', () => {
  const breakdown = calculatePackageTotal('custom', ['whatsapp']);
  const msg = buildQuoteMessage(breakdown);
  assert.ok(msg.includes('Custom Website (₹5,000)'));
  assert.ok(msg.includes('3-Day Guaranteed Delivery'));
  assert.ok(msg.includes('Pay After Delivery (₹0 Advance)'));
  assert.ok(msg.includes('WhatsApp Automation (+₹1,999)'));
  assert.ok(msg.includes('Estimated Total: ₹6,999'));
});

test('normalizeIndianPhone accepts 10-digit, +91, and 0-prefixed Indian mobiles', () => {
  assert.equal(normalizeIndianPhone('7973520937'), '7973520937');
  assert.equal(normalizeIndianPhone('+91 79735 20937'), '7973520937');
  assert.equal(normalizeIndianPhone('07973520937'), '7973520937');
  assert.equal(normalizeIndianPhone('1234567890'), null);
  assert.equal(normalizeIndianPhone('79735'), null);
});

test('validateLeadForm catches missing name, invalid phone, and past dates', () => {
  const emptyErrors = validateLeadForm(
    { fullName: '', phone: '', packageId: 'custom', preferredDate: '' },
    '2026-12-23'
  );
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.preferredDate);

  const pastDateErrors = validateLeadForm(
    {
      fullName: 'Amanpreet Singh',
      phone: '7973520937',
      packageId: 'normal',
      preferredDate: '2026-12-20',
    },
    '2026-12-23'
  );
  assert.equal(pastDateErrors.fullName, undefined);
  assert.equal(pastDateErrors.phone, undefined);
  assert.ok(pastDateErrors.preferredDate);

  const validErrors = validateLeadForm(
    {
      fullName: 'Amanpreet Singh',
      phone: '+91 79735 20937',
      packageId: 'app',
      preferredDate: '2027-01-15',
    },
    '2026-12-23'
  );
  assert.deepEqual(validErrors, {});
});

test('buildLeadBookingMessage and formatReadableDate render neatly', () => {
  assert.equal(formatReadableDate('2027-01-15'), '15 Jan 2027');
  const message = buildLeadBookingMessage(
    {
      fullName: 'Amanpreet Singh',
      phone: '7973520937',
      packageId: 'app',
      preferredDate: '2027-01-15',
    },
    ['domain']
  );
  assert.ok(message.includes('Full Name: Amanpreet Singh'));
  assert.ok(message.includes('Phone Number: +91 7973520937'));
  assert.ok(message.includes('Selected Package: Full Custom Website + App (₹10,000)'));
  assert.ok(message.includes('Custom Domain (+₹999)'));
  assert.ok(message.includes('Estimated Total: ₹10,999'));
  assert.ok(message.includes('Preferred Date: 15 Jan 2027'));
  assert.ok(message.includes('Pay After Delivery (₹0 Advance)'));
});
