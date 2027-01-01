"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  Package,
  IndianRupee,
  Clock,
  ShieldCheck,
  X,
  MapPin,
  CreditCard,
  CheckCircle2,
  Loader2,
  Eye,
} from "lucide-react";
import { formatINR } from "@/lib/pricing";

export interface AdminOrderItem {
  id: string;
  productName: string;
  sku: string;
  sizeLabel: string | null;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface AdminOrderRecord {
  id: string;
  orderNumber: string;
  customerId: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  paymentId: string | null;
  subtotal: number;
  gstAmount: number;
  shippingAmount: number;
  totalAmount: number;
  shippingAddressJson: string;
  createdAt: string;
  user: {
    name: string;
    email: string;
    phone: string;
    customerId: string;
  };
  items: AdminOrderItem[];
}

interface AdminOrdersClientProps {
  initialOrders: AdminOrderRecord[];
  initialSummary: {
    totalOrders: number;
    totalSales: number;
    ordersToday: number;
  };
}

const STATUS_OPTIONS = ["Placed", "Confirmed", "Dispatched", "Delivered"] as const;
const FILTER_TABS = ["ALL", ...STATUS_OPTIONS] as const;

interface ParsedShippingAddress {
  fullName?: string;
  companyName?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  pinCode?: string;
}

function parseShippingAddress(json: string): ParsedShippingAddress {
  try {
    return JSON.parse(json) as ParsedShippingAddress;
  } catch {
    return {};
  }
}

function orderStatusBadgeClass(status: string): string {
  switch (status) {
    case "Delivered":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Dispatched":
      return "bg-sky-50 text-[#0980ae] border-sky-200";
    case "Confirmed":
      return "bg-amber-50 text-amber-700 border-amber-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

function paymentBadgeClass(status: string): string {
  switch (status) {
    case "PAID":
      return "bg-emerald-50 text-emerald-700";
    case "FAILED":
      return "bg-rose-50 text-rose-700";
    default:
      return "bg-amber-50 text-amber-700";
  }
}

export function AdminOrdersClient({
  initialOrders,
  initialSummary,
}: AdminOrdersClientProps) {
  const [orders, setOrders] = useState<AdminOrderRecord[]>(initialOrders);
  const [summary, setSummary] = useState(initialSummary);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (statusFilter !== "ALL" && order.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        order.orderNumber.toLowerCase().includes(q) ||
        order.customerId.toLowerCase().includes(q) ||
        order.user.name.toLowerCase().includes(q) ||
        order.user.email.toLowerCase().includes(q)
      );
    });
  }, [orders, searchQuery, statusFilter]);

  const selectedOrder = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) ?? null,
    [orders, selectedOrderId]
  );

  const handleStatusUpdate = async (orderId: string, nextStatus: string) => {
    setUpdatingOrderId(orderId);
    setErrorMsg(null);
    setFeedback(null);

    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        order?: AdminOrderRecord;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.order) {
        setErrorMsg(data.error ?? "Unable to update order status.");
        return;
      }

      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId ? { ...o, status: data.order!.status } : o
        )
      );
      setSummary((prev) => ({ ...prev }));
      setFeedback(
        `Order ${data.order.orderNumber} updated to "${data.order.status}".`
      );
    } catch {
      setErrorMsg("Network error while updating order status.");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  return (
    <div className="bg-slate-50/70 py-10 sm:py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0a192f] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0da0d8]" />
              R. K. Irrigation Admin
            </div>
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Customer Orders Console
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              View all customer orders, verify payment status, and update dispatch progress.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500">
            Showing {filteredOrders.length} of {orders.length} total orders
          </p>
        </div>

        {/* Summary Bar */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_6px_24px_rgba(15,23,42,0.04)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Orders
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#e6f6fc] text-[#0980ae]">
                <Package className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900">
              {summary.totalOrders}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_6px_24px_rgba(15,23,42,0.04)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Sales (Demo)
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <IndianRupee className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900">
              {formatINR(summary.totalSales)}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_6px_24px_rgba(15,23,42,0.04)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Orders Today
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
                <Clock className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900">
              {summary.ordersToday}
            </p>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_6px_24px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center sm:px-5">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search order no., customer name, or JF-C ID..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-xs text-slate-900 outline-none transition focus:border-[#0da0d8] focus:bg-white focus:ring-2 focus:ring-[#0da0d8]/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {FILTER_TABS.map((tab) => {
              const active = statusFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#0a192f] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                  }`}
                >
                  {tab === "ALL" ? "All Statuses" : tab}
                </button>
              );
            })}
          </div>
        </div>

        {feedback && (
          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
            {errorMsg}
          </div>
        )}

        {/* Orders Table */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.04)]">
          {filteredOrders.length === 0 ? (
            <div className="p-12 text-center">
              <Package className="mx-auto h-9 w-9 text-slate-400" />
              <p className="mt-3 text-sm font-semibold text-slate-800">
                No matching orders found
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try clearing your search or status filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
                <thead className="bg-slate-50 font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3.5">Order No.</th>
                    <th className="px-5 py-3.5">Customer</th>
                    <th className="px-5 py-3.5">Date</th>
                    <th className="px-5 py-3.5">Items</th>
                    <th className="px-5 py-3.5 text-right">Total</th>
                    <th className="px-5 py-3.5">Payment</th>
                    <th className="px-5 py-3.5">Order Status</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {filteredOrders.map((order) => {
                    const totalUnits = order.items.reduce(
                      (sum, item) => sum + item.quantity,
                      0
                    );
                    const isUpdating = updatingOrderId === order.id;

                    return (
                      <tr
                        key={order.id}
                        className="transition hover:bg-slate-50/80"
                      >
                        <td className="px-5 py-4 font-mono font-bold text-slate-900">
                          {order.orderNumber}
                        </td>
                        <td className="px-5 py-4">
                          <p className="font-semibold text-slate-900">
                            {order.user.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-[#0980ae]">
                            {order.customerId}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {new Date(order.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td className="px-5 py-4 text-slate-700">
                          {order.items.length} lines ({totalUnits} units)
                        </td>
                        <td className="px-5 py-4 text-right text-sm font-bold tabular-nums text-slate-900">
                          {formatINR(order.totalAmount)}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${paymentBadgeClass(
                              order.paymentStatus
                            )}`}
                          >
                            {order.paymentStatus}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <select
                              aria-label={`Update status for ${order.orderNumber}`}
                              value={order.status}
                              disabled={isUpdating}
                              onChange={(e) =>
                                handleStatusUpdate(order.id, e.target.value)
                              }
                              className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-bold outline-none transition focus:ring-2 focus:ring-[#0da0d8]/25 ${orderStatusBadgeClass(
                                order.status
                              )}`}
                            >
                              {STATUS_OPTIONS.map((statusOption) => (
                                <option key={statusOption} value={statusOption}>
                                  {statusOption}
                                </option>
                              ))}
                            </select>
                            {isUpdating && (
                              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0da0d8]" />
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedOrderId(order.id)}
                            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 font-semibold text-[#0980ae] transition hover:border-[#0da0d8] hover:bg-[#e6f6fc]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Inspect
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Order Detail Drawer */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Order details for ${selectedOrder.orderNumber}`}
        >
          <div className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0da0d8]">
                  Order Inspection
                </p>
                <h2 className="font-mono text-lg font-bold text-slate-900">
                  {selectedOrder.orderNumber}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrderId(null)}
                aria-label="Close order details"
                className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              {/* Customer & Status */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {selectedOrder.user.name}
                    </p>
                    <p className="font-mono text-xs text-[#0980ae]">
                      {selectedOrder.customerId}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {selectedOrder.user.email}
                      {selectedOrder.user.phone ? ` • ${selectedOrder.user.phone}` : ""}
                    </p>
                  </div>
                  <div>
                    <label
                      htmlFor="drawer-status-select"
                      className="block text-[11px] font-semibold text-slate-500"
                    >
                      Fulfilment Stage
                    </label>
                    <select
                      id="drawer-status-select"
                      value={selectedOrder.status}
                      disabled={updatingOrderId === selectedOrder.id}
                      onChange={(e) =>
                        handleStatusUpdate(selectedOrder.id, e.target.value)
                      }
                      className={`mt-1 rounded-xl border px-3 py-1.5 text-xs font-bold outline-none ${orderStatusBadgeClass(
                        selectedOrder.status
                      )}`}
                    >
                      {STATUS_OPTIONS.map((statusOption) => (
                        <option key={statusOption} value={statusOption}>
                          {statusOption}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Dispatch Address */}
              {(() => {
                const addr = parseShippingAddress(
                  selectedOrder.shippingAddressJson
                );
                return (
                  <div className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-[#0da0d8]" />
                      Dispatch Destination
                    </div>
                    <p className="mt-2 text-xs font-semibold text-slate-900">
                      {addr.fullName || selectedOrder.user.name}
                    </p>
                    {addr.companyName && (
                      <p className="text-xs text-slate-600">{addr.companyName}</p>
                    )}
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {addr.address}
                      {addr.city ? `, ${addr.city}` : ""}
                      {addr.state ? `, ${addr.state}` : ""}
                      {addr.pinCode ? ` — ${addr.pinCode}` : ""}
                    </p>
                  </div>
                );
              })()}

              {/* Line Items */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Order Items ({selectedOrder.items.length})
                </h3>
                <div className="mt-2.5 divide-y divide-slate-200 rounded-2xl border border-slate-200">
                  {selectedOrder.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 px-4 py-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">
                          {item.productName}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {item.sizeLabel || "Standard"} • SKU: {item.sku} • Qty{" "}
                          {item.quantity} × {formatINR(item.unitPrice)}
                        </p>
                      </div>
                      <span className="shrink-0 font-bold tabular-nums text-slate-900">
                        {formatINR(item.lineTotal)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Financial Summary */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <CreditCard className="h-3.5 w-3.5 text-[#0da0d8]" />
                  Payment Breakdown
                </div>
                <dl className="mt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <dt>Payment Status</dt>
                    <dd className="font-bold text-slate-900">
                      {selectedOrder.paymentStatus} (
                      {selectedOrder.paymentMethod.replace("_", " ").toUpperCase()})
                    </dd>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums text-slate-900">
                      {formatINR(selectedOrder.subtotal)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <dt>GST (18%)</dt>
                    <dd className="tabular-nums text-slate-900">
                      {formatINR(selectedOrder.gstAmount)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <dt>Freight</dt>
                    <dd className="tabular-nums text-slate-900">
                      {selectedOrder.shippingAmount === 0
                        ? "Free"
                        : formatINR(selectedOrder.shippingAmount)}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-slate-900">
                    <dt>Total</dt>
                    <dd className="tabular-nums text-[#0980ae]">
                      {formatINR(selectedOrder.totalAmount)}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
