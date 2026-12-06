/**
 * HTML email templates for AnandVan
 * All templates use inline styles for maximum email client compatibility.
 */

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

const brandColors = {
  forestDark: '#0D2818',
  warmBrown: '#3B1F0A',
  gold: '#C9932F',
  ivory: '#F5EFE0',
  bgDark: '#070E0A',
};

const baseLayout = (content) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;font-family:'Segoe UI',Arial,sans-serif;background-color:${brandColors.bgDark};color:${brandColors.ivory};">
  <div style="max-width:600px;margin:0 auto;padding:40px 20px;">
    <!-- Logo -->
    <div style="text-align:center;margin-bottom:30px;">
      <h1 style="font-size:28px;color:${brandColors.gold};margin:0;">🌿 AnandVan</h1>
      <p style="font-size:12px;color:rgba(245,239,224,0.6);margin:5px 0 0;">Maharogi Sewa Samiti · Artisan Community</p>
    </div>
    <!-- Content -->
    <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:30px;">
      ${content}
    </div>
    <!-- Footer -->
    <div style="text-align:center;margin-top:30px;font-size:12px;color:rgba(245,239,224,0.4);">
      <p>Anandwan, Tal. Warora, Dist. Chandrapur, Maharashtra 442914</p>
      <p>Crafted with purpose. Worn with pride.</p>
    </div>
  </div>
</body>
</html>
`;

/**
 * Welcome email for new users
 */
const welcomeEmail = (userName) => ({
  subject: 'Welcome to AnandVan 🌿',
  html: baseLayout(`
    <h2 style="color:${brandColors.gold};margin-top:0;">Namaste, ${userName}! 🙏</h2>
    <p style="line-height:1.6;">Welcome to the AnandVan community. We're so glad you're here.</p>
    <p style="line-height:1.6;">AnandVan is a living community of extraordinary individuals who craft beauty from the earth. Every handmade garment you purchase directly supports our residents' healthcare, nutrition, and dignified living.</p>
    <div style="text-align:center;margin:25px 0;">
      <a href="${FRONTEND_URL}/shop" style="display:inline-block;padding:12px 30px;background:${brandColors.gold};color:${brandColors.bgDark};text-decoration:none;border-radius:8px;font-weight:bold;">Explore Our Collection</a>
    </div>
    <p style="line-height:1.6;font-size:14px;color:rgba(245,239,224,0.7);">Have questions? Simply reply to this email - we'd love to hear from you.</p>
  `),
});

/**
 * Order confirmation email
 */
const orderConfirmationEmail = (order, userName) => {
  const itemsHtml = order.items
    .map(
      (item) => `
    <tr>
      <td style="padding:8px;border-bottom:1px solid rgba(255,255,255,0.1);">${item.product?.name || item.productName || 'Product'}</td>
      <td style="padding:8px;border-bottom:1px solid rgba(255,255,255,0.1);text-align:center;">${item.quantity}</td>
      <td style="padding:8px;border-bottom:1px solid rgba(255,255,255,0.1);text-align:right;">₹${item.price.toLocaleString('en-IN')}</td>
    </tr>
  `
    )
    .join('');

  const orderLabel = order.orderNumber
    ? String(order.orderNumber).padStart(4, '0')
    : order._id.toString().slice(-8).toUpperCase();

  return {
    subject: `Order Confirmed - #${orderLabel} ✨`,
    html: baseLayout(`
      <h2 style="color:${brandColors.gold};margin-top:0;">Thank you, ${userName}!</h2>
      <p style="line-height:1.6;">Your order has been confirmed and is being prepared with love by our artisans.</p>
      
      <table style="width:100%;border-collapse:collapse;margin:20px 0;">
        <thead>
          <tr style="border-bottom:2px solid ${brandColors.gold};">
            <th style="padding:8px;text-align:left;color:${brandColors.gold};">Item</th>
            <th style="padding:8px;text-align:center;color:${brandColors.gold};">Qty</th>
            <th style="padding:8px;text-align:right;color:${brandColors.gold};">Price</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
      </table>
      
      <div style="text-align:right;margin-top:15px;">
        <p style="font-size:18px;color:${brandColors.gold};font-weight:bold;">Total: ₹${order.total.toLocaleString('en-IN')}</p>
        ${order.roundUpDonation > 0 ? `<p style="font-size:13px;color:rgba(245,239,224,0.6);">Including ₹${order.roundUpDonation} round-up donation 💛</p>` : ''}
      </div>
      
      <div style="text-align:center;margin:25px 0;">
        <a href="${FRONTEND_URL}/dashboard" style="display:inline-block;padding:12px 30px;background:${brandColors.gold};color:${brandColors.bgDark};text-decoration:none;border-radius:8px;font-weight:bold;">Track Your Order</a>
      </div>
    `),
  };
};

/**
 * Donation thank you email
 */
const donationThankYouEmail = (donorName, amount, cause) => ({
  subject: `Thank you for your generous donation of ₹${amount.toLocaleString('en-IN')} 💛`,
  html: baseLayout(`
    <h2 style="color:${brandColors.gold};margin-top:0;">You've made a difference, ${donorName}! 🙏</h2>
    <p style="line-height:1.6;">Your generous donation of <strong style="color:${brandColors.gold};">₹${amount.toLocaleString('en-IN')}</strong> towards <strong>${cause}</strong> will directly impact the lives of our residents at AnandVan.</p>
    
    <div style="background:rgba(201,147,47,0.1);border-left:4px solid ${brandColors.gold};padding:15px;margin:20px 0;border-radius:0 8px 8px 0;">
      <p style="margin:0;font-style:italic;line-height:1.5;">"Every contribution, no matter how small, brings a smile to someone who thought they were forgotten."</p>
      <p style="margin:8px 0 0;font-size:13px;color:rgba(245,239,224,0.6);">- A resident of AnandVan</p>
    </div>
    
    <p style="line-height:1.6;">Your 80G tax exemption receipt is attached to this email. You can also download it from your dashboard at any time.</p>
    
    <div style="text-align:center;margin:25px 0;">
      <a href="${FRONTEND_URL}/community" style="display:inline-block;padding:12px 30px;background:${brandColors.gold};color:${brandColors.bgDark};text-decoration:none;border-radius:8px;font-weight:bold;">Meet Our Community</a>
    </div>
  `),
});

/**
 * Shipping update email
 */
const shippingUpdateEmail = (userName, orderId, status) => {
  const statusMessages = {
    confirmed: 'Your order has been confirmed and is being prepared.',
    shipped: 'Your order is on its way! 🚚',
    delivered: 'Your order has been delivered. Enjoy your handmade treasure! ✨',
    cancelled: 'Your order has been cancelled. If this was unexpected, please contact us.',
  };

  return {
    subject: `Order Update - #${orderId.toString().slice(-8).toUpperCase()} ${status === 'shipped' ? '🚚' : '📦'}`,
    html: baseLayout(`
      <h2 style="color:${brandColors.gold};margin-top:0;">Order Update</h2>
      <p style="line-height:1.6;">Hi ${userName},</p>
      <p style="line-height:1.6;">${statusMessages[status] || `Your order status has been updated to: ${status}`}</p>
      <div style="text-align:center;margin:25px 0;">
        <a href="${FRONTEND_URL}/dashboard" style="display:inline-block;padding:12px 30px;background:${brandColors.gold};color:${brandColors.bgDark};text-decoration:none;border-radius:8px;font-weight:bold;">View Order Details</a>
      </div>
    `),
  };
};

module.exports = {
  welcomeEmail,
  orderConfirmationEmail,
  donationThankYouEmail,
  shippingUpdateEmail,
};
