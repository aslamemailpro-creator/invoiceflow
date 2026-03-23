export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Invoice {
  id?: string;
  user_id?: string;
  invoice_number: string;
  date: string;
  due_date: string;
  from_name: string;
  from_email: string;
  from_address: string;
  to_name: string;
  to_email: string;
  to_address: string;
  items: InvoiceItem[];
  notes: string;
  tax_rate: number;
  currency: string;
  status: "draft" | "sent" | "paid";
  created_at?: string;
}
