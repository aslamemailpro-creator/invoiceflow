import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Invoice } from "@/types/invoice";

export function generateInvoicePDF(
  invoice: Invoice,
  options: { isPro?: boolean } = {}
): jsPDF {
  const doc = new jsPDF();
  const { isPro = false } = options;

  // Header
  doc.setFontSize(28);
  doc.setTextColor(99, 102, 241); // primary color
  doc.text("INVOICE", 20, 30);

  // Invoice details
  doc.setFontSize(10);
  doc.setTextColor(107, 114, 128);
  doc.text(`Invoice #: ${invoice.invoice_number}`, 20, 42);
  doc.text(`Date: ${invoice.date}`, 20, 48);
  doc.text(`Due Date: ${invoice.due_date}`, 20, 54);

  // Status badge
  const statusColors: Record<string, [number, number, number]> = {
    draft: [107, 114, 128],
    sent: [59, 130, 246],
    paid: [34, 197, 94],
  };
  const statusColor = statusColors[invoice.status] || statusColors.draft;
  doc.setTextColor(...statusColor);
  doc.setFontSize(12);
  doc.text(invoice.status.toUpperCase(), 170, 30);

  // From section
  doc.setFontSize(10);
  doc.setTextColor(55, 65, 81);
  doc.setFont("helvetica", "bold");
  doc.text("From", 20, 70);
  doc.setFont("helvetica", "normal");
  doc.text(invoice.from_name, 20, 77);
  doc.setTextColor(107, 114, 128);
  doc.text(invoice.from_email, 20, 83);
  const fromLines = doc.splitTextToSize(invoice.from_address, 70);
  doc.text(fromLines, 20, 89);

  // To section
  doc.setTextColor(55, 65, 81);
  doc.setFont("helvetica", "bold");
  doc.text("Bill To", 120, 70);
  doc.setFont("helvetica", "normal");
  doc.text(invoice.to_name, 120, 77);
  doc.setTextColor(107, 114, 128);
  doc.text(invoice.to_email, 120, 83);
  const toLines = doc.splitTextToSize(invoice.to_address, 70);
  doc.text(toLines, 120, 89);

  // Items table
  const subtotal = invoice.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );
  const taxAmount = subtotal * (invoice.tax_rate / 100);
  const total = subtotal + taxAmount;

  const tableBody = invoice.items.map((item) => [
    item.description,
    item.quantity.toString(),
    `${invoice.currency}${item.unitPrice.toFixed(2)}`,
    `${invoice.currency}${(item.quantity * item.unitPrice).toFixed(2)}`,
  ]);

  autoTable(doc, {
    startY: 110,
    head: [["Description", "Qty", "Unit Price", "Amount"]],
    body: tableBody,
    theme: "grid",
    headStyles: {
      fillColor: [99, 102, 241],
      textColor: 255,
      fontStyle: "bold",
    },
    styles: {
      fontSize: 10,
      cellPadding: 6,
    },
    columnStyles: {
      0: { cellWidth: 80 },
      1: { halign: "center", cellWidth: 25 },
      2: { halign: "right", cellWidth: 35 },
      3: { halign: "right", cellWidth: 35 },
    },
  });

  // Totals
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const finalY = (doc as any).lastAutoTable.finalY + 10;

  doc.setFontSize(10);
  doc.setTextColor(107, 114, 128);
  doc.text("Subtotal:", 130, finalY);
  doc.text(`${invoice.currency}${subtotal.toFixed(2)}`, 175, finalY, {
    align: "right",
  });

  if (invoice.tax_rate > 0) {
    doc.text(`Tax (${invoice.tax_rate}%):`, 130, finalY + 7);
    doc.text(`${invoice.currency}${taxAmount.toFixed(2)}`, 175, finalY + 7, {
      align: "right",
    });
  }

  doc.setDrawColor(229, 231, 235);
  doc.line(130, finalY + 12, 190, finalY + 12);

  doc.setFontSize(14);
  doc.setTextColor(17, 24, 39);
  doc.setFont("helvetica", "bold");
  doc.text("Total:", 130, finalY + 22);
  doc.text(`${invoice.currency}${total.toFixed(2)}`, 190, finalY + 22, {
    align: "right",
  });

  // Notes
  if (invoice.notes) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(107, 114, 128);
    doc.text("Notes:", 20, finalY + 40);
    const noteLines = doc.splitTextToSize(invoice.notes, 170);
    doc.text(noteLines, 20, finalY + 47);
  }

  // Footer — watermark for free users, clean for Pro
  if (!isPro) {
    // Diagonal watermark across the page
    doc.saveGraphicsState();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const GState = (doc as any).GState;
    doc.setGState(new GState({ opacity: 0.06 }));
    doc.setFontSize(60);
    doc.setTextColor(99, 102, 241);
    doc.text("InvoiceFlow.com", 105, 160, {
      align: "center",
      angle: 35,
    });
    doc.restoreGraphicsState();

    // Footer branding
    doc.setFontSize(9);
    doc.setTextColor(99, 102, 241);
    doc.setFont("helvetica", "bold");
    doc.text("Created with InvoiceFlow.com — Free Invoice Generator", 105, 282, {
      align: "center",
    });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(156, 163, 175);
    doc.text("Upgrade to Pro to remove branding", 105, 288, {
      align: "center",
    });
  } else {
    doc.setFontSize(8);
    doc.setTextColor(156, 163, 175);
    doc.text("Generated with InvoiceFlow", 105, 285, { align: "center" });
  }

  return doc;
}
