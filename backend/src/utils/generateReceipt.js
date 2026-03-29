const PDFDocument = require('pdfkit');

/**
 * Generate an 80G donation tax receipt as a PDF buffer.
 * @param {Object} donation - Donation document
 * @param {string} donorName - Name of donor
 * @param {string} donorEmail - Email of donor
 * @returns {Promise<Buffer>} PDF buffer
 */
const generateReceipt = (donation, donorName, donorEmail) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: 'A4',
        margin: 50,
        info: {
          Title: `AnandVan Donation Receipt - ${donation._id}`,
          Author: 'AnandVan Agrotourism & Organic Farm Resort',
        },
      });

      const buffers = [];
      doc.on('data', (chunk) => buffers.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', reject);

      const gold = '#C9932F';
      const dark = '#0D2818';
      const receiptId = donation._id.toString().slice(-8).toUpperCase();

      // ─── Header ───────────────────────────
      doc.fontSize(24).fillColor(dark).text('AnandVan', { align: 'center' });
      doc.fontSize(10).fillColor('#666').text('Agrotourism & Organic Farm Resort', { align: 'center' });
      doc.fontSize(9).text('Nagpur, Maharashtra, India', { align: 'center' });
      doc.moveDown(0.5);

      // Divider
      doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor(gold).lineWidth(2).stroke();
      doc.moveDown(1);

      // ─── Title ────────────────────────────
      doc.fontSize(18).fillColor(dark).text('DONATION RECEIPT', { align: 'center' });
      doc.fontSize(10).fillColor('#666').text('(Under Section 80G of the Income Tax Act, 1961)', { align: 'center' });
      doc.moveDown(1.5);

      // ─── Receipt Details ──────────────────
      const leftCol = 50;
      const rightCol = 300;
      let y = doc.y;

      const addRow = (label, value) => {
        doc.fontSize(10).fillColor('#888').text(label, leftCol, y);
        doc.fontSize(11).fillColor(dark).text(value, rightCol, y);
        y += 22;
      };

      addRow('Receipt No.', `AV-${receiptId}`);
      addRow('Date', new Date(donation.createdAt).toLocaleDateString('en-IN', {
        day: '2-digit', month: 'long', year: 'numeric',
      }));
      addRow('Donor Name', donorName);
      addRow('Donor Email', donorEmail);
      addRow('Donation Cause', donation.cause || 'General');
      addRow('Donation Type', donation.frequency === 'monthly' ? 'Monthly Recurring' : 'One-Time');

      doc.moveDown(1);

      // ─── Amount Box ───────────────────────
      const boxY = doc.y;
      doc.roundedRect(50, boxY, 495, 60, 8).fillAndStroke('#F8F5EE', gold);
      doc.fontSize(14).fillColor('#888').text('Amount Received', 70, boxY + 12);
      doc.fontSize(22).fillColor(dark).font('Helvetica-Bold').text(
        `₹ ${donation.amount.toLocaleString('en-IN')}`,
        70,
        boxY + 30
      );
      doc.font('Helvetica');
      doc.moveDown(3);

      // ─── Payment Details ──────────────────
      y = doc.y;
      doc.fontSize(12).fillColor(dark).text('Payment Details', leftCol, y);
      y += 20;
      if (donation.razorpayPaymentId) {
        addRow('Payment ID', donation.razorpayPaymentId);
      }
      addRow('Payment Method', 'Online (Razorpay)');
      addRow('Payment Status', 'Successful');

      doc.moveDown(2);

      // ─── Certification ────────────────────
      doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#ddd').lineWidth(0.5).stroke();
      doc.moveDown(1);

      doc.fontSize(9).fillColor('#666').text(
        'This receipt is issued for the purpose of claiming deduction under Section 80G of the Income Tax Act, 1961. ' +
        'AnandVan Agrotourism & Organic Farm Resort is a registered charitable organization. ' +
        'This is a computer-generated receipt and does not require a physical signature.',
        50,
        doc.y,
        { width: 495, align: 'justify', lineGap: 3 }
      );

      doc.moveDown(2);

      // ─── Signature ───────────────────────
      doc.fontSize(10).fillColor(dark).text('Authorized Signatory', 350, doc.y);
      doc.fontSize(9).fillColor('#888').text('AnandVan Trust', 350);

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};

module.exports = { generateReceipt };
