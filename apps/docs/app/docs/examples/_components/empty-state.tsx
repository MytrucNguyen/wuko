"use client";

import { useState } from "react";
import { Inbox } from "lucide-react";

import { Button } from "@/registry/default/ui/button";
import {
  DataTable,
  type DataTableColumnDef,
} from "@/registry/default/ui/data-table";
import { EmptyState } from "@/registry/default/ui/empty-state";

type Invoice = { number: string; customer: string; amount: string };

const columns: DataTableColumnDef<Invoice>[] = [
  { accessorKey: "number", header: "Invoice" },
  { accessorKey: "customer", header: "Customer" },
  { accessorKey: "amount", header: "Amount" },
];

const sample: Invoice[] = [
  { number: "INV-1001", customer: "Northwind", amount: "$1,200.00" },
  { number: "INV-1002", customer: "Globex", amount: "$860.00" },
];

export function EmptyStateExample() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  return (
    <div className="space-y-3 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-wuko-heading">Invoices</h2>
        {invoices.length > 0 && (
          <Button variant="ghost" size="sm" onClick={() => setInvoices([])}>
            Clear all
          </Button>
        )}
      </div>
      <DataTable
        columns={columns}
        data={invoices}
        emptyState={
          <EmptyState
            className="border-0"
            icon={<Inbox />}
            title="No invoices yet"
            description="Invoices you send will be listed here with their status."
          >
            <Button size="sm" onClick={() => setInvoices(sample)}>
              Create invoice
            </Button>
          </EmptyState>
        }
      />
    </div>
  );
}
