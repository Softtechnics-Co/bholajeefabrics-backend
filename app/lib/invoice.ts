export function buildInvoiceHtml(order: any, customerName: string): string {
  const esc = (v: any) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" } as any)[c]);
  const money = (n: number) => `Rs. ${Number(n || 0).toLocaleString("en-PK")}`;
  const addr = order.shippingAddress || {};
  const date = new Date(order.createdAt || Date.now()).toLocaleString("en-PK", { timeZone: "Asia/Karachi" });
  const subtotal = (order.items || []).reduce((s: number, i: any) => s + i.price * i.quantity, 0);

  const rows = (order.items || []).map((i: any) => {
    const variant = [i.size, i.colour || i.color].filter(Boolean).join(" / ");
    return `<tr>
      <td style="padding:10px 8px;border-bottom:1px solid #eee">${esc(i.name)}${variant ? `<br><span style="color:#888;font-size:12px">${esc(variant)}</span>` : ""}</td>
      <td style="padding:10px 8px;border-bottom:1px solid #eee;text-align:center">${i.quantity}</td>
      <td style="padding:10px 8px;border-bottom:1px solid #eee;text-align:right">${money(i.price)}</td>
      <td style="padding:10px 8px;border-bottom:1px solid #eee;text-align:right">${money(i.price * i.quantity)}</td>
    </tr>`;
  }).join("");

  const payLabel = order.paymentMethod === "bank_transfer" ? "Bank Transfer" : "Cash on Delivery";

  return `<!doctype html><html><body style="margin:0;background:#f6f4f8;font-family:Arial,Helvetica,sans-serif;color:#222">
  <div style="max-width:620px;margin:0 auto;background:#fff">
    <div style="background:#3F2A56;color:#fff;padding:24px">
      <h1 style="margin:0;font-size:22px">Bhola Jee Fabrics</h1>
      <p style="margin:4px 0 0;font-size:13px;opacity:.85">Invoice / Order Confirmation</p>
    </div>
    <div style="padding:24px">
      <p>Assalam o Alaikum ${esc(customerName || addr.fullName)},</p>
      <p>Aapka order place ho gaya hai. Shukriya!</p>
      <table style="width:100%;font-size:13px;margin:16px 0">
        <tr><td style="color:#888">Invoice / Tracking</td><td style="text-align:right"><b>${esc(order.trackingNumber)}</b></td></tr>
        <tr><td style="color:#888">Date</td><td style="text-align:right">${esc(date)}</td></tr>
        <tr><td style="color:#888">Payment</td><td style="text-align:right">${payLabel}</td></tr>
      </table>

      <p style="margin:18px 0 6px;font-weight:bold">Delivery address</p>
      <p style="margin:0;font-size:13px;line-height:1.5">${esc(addr.fullName)}<br>${esc(addr.address)}<br>${esc(addr.city)} ${esc(addr.postalCode)}<br>Phone: ${esc(addr.phone)}</p>

      <table style="width:100%;border-collapse:collapse;margin-top:20px;font-size:13px">
        <thead><tr style="background:#f6f4f8">
          <th style="padding:10px 8px;text-align:left">Item</th>
          <th style="padding:10px 8px;text-align:center">Qty</th>
          <th style="padding:10px 8px;text-align:right">Price</th>
          <th style="padding:10px 8px;text-align:right">Total</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>

      <table style="width:100%;margin-top:14px;font-size:13px">
        <tr><td style="padding:4px 8px;color:#888">Subtotal</td><td style="text-align:right;padding:4px 8px">${money(subtotal)}</td></tr>
        ${order.discount ? `<tr><td style="padding:4px 8px;color:#888">Discount${order.couponCode ? ` (${esc(order.couponCode)})` : ""}</td><td style="text-align:right;padding:4px 8px">- ${money(order.discount)}</td></tr>` : ""}
        <tr><td style="padding:4px 8px;color:#888">Delivery</td><td style="text-align:right;padding:4px 8px">${order.deliveryCharge ? money(order.deliveryCharge) : "Free"}</td></tr>
        <tr><td style="padding:10px 8px;font-weight:bold;font-size:15px;border-top:2px solid #3F2A56">Grand Total</td><td style="text-align:right;padding:10px 8px;font-weight:bold;font-size:15px;border-top:2px solid #3F2A56">${money(order.totalAmount)}</td></tr>
      </table>

      <p style="margin-top:24px;font-size:12px;color:#888">Koi sawal ho to reply karein. Shukriya, Bhola Jee Fabrics.</p>
    </div>
  </div>
</body></html>`;
}
