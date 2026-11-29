"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";
import { Button } from "@/components/server/Button";
import { Select } from "@/components/server/Select";
import type { Order } from "@/services/orders/types";
import InfoWindowContent from "./InfoWindowContent";

interface InfoWindowContainerProps {
  orderList: Order[];
  className?: string;
  onClickClose?: () => void;
  onClickLink?: (order: Order) => void;
  onStatusChange?: (order: Order) => void;
}

export default function InfoWindowContainer({
  orderList,
  className,
  onClickClose,
  onClickLink,
  onStatusChange,
}: InfoWindowContainerProps) {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const hasMultipleOrders = orderList.length > 1;
  const currentOrder = orderList.find((order) => order.id === selectedOrderId);
  const orderKey = orderList.map((order) => order.id).join(",");
  const firstOrderId = orderList[0]?.id ?? null;

  useEffect(() => {
    setSelectedOrderId(hasMultipleOrders && orderKey ? null : firstOrderId);
  }, [firstOrderId, hasMultipleOrders, orderKey]);

  if (orderList.length === 0) return null;

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (!currentOrder) return;
    onStatusChange?.({
      ...currentOrder,
      status: e.target.value as "registered" | "completed",
    });
  };

  const statusOptions = [
    { value: "registered", label: "대기" },
    { value: "completed", label: "완료" },
  ];

  return (
    <div
      className={`max-w-xs bg-white shadow-xl rounded-xl border border-gray-100 text-sm overflow-hidden ${className}`}
    >
      <div className="flex justify-between items-center p-2 border-b border-gray-100">
        <div className="flex items-center gap-2">
          {hasMultipleOrders && currentOrder && (
            <button
              type="button"
              className="text-gray-400 hover:text-gray-600 transition-colors p-1"
              onClick={() => setSelectedOrderId(null)}
              aria-label="주소 목록으로 돌아가기"
            >
              <span aria-hidden="true">←</span>
            </button>
          )}
          <span className="text-sm font-semibold text-gray-700">
            {hasMultipleOrders && !currentOrder ? "배송지 목록" : "주문 상세"}
          </span>
        </div>
        <button
          type="button"
          className="text-gray-400 hover:text-gray-600 transition-colors"
          onClick={onClickClose}
          aria-label="닫기"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <title>Close Icon</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {hasMultipleOrders && !currentOrder ? (
        <div className="p-2 space-y-1">
          {orderList.map((order) => (
            <button
              key={order.id}
              type="button"
              className="flex w-full items-start gap-2 rounded-lg px-3 py-2 text-left transition-colors hover:bg-gray-50"
              onClick={() => order.id && setSelectedOrderId(order.id)}
            >
              <span className="min-w-0 text-gray-800">
                <span className="flex items-start gap-2 break-words">
                  <span
                    className={clsx(
                      "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                      order.status === "completed"
                        ? "bg-yellow-500"
                        : "bg-slate-300",
                    )}
                  />
                  <span>{order.address || "주소 없음"}</span>
                </span>
                {order.address_detail && (
                  <span className="mt-0.5 block break-words text-xs text-gray-500">
                    {order.address_detail}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>
      ) : currentOrder ? (
        <InfoWindowContent order={currentOrder} />
      ) : null}

      {currentOrder && onStatusChange && (
        <div className="px-4 py-3 border-t border-gray-100">
          <Select
            value={currentOrder.status || "registered"}
            options={statusOptions}
            onChange={handleStatusChange}
            className={clsx(
              "w-full",
              currentOrder.status === "completed" && "bg-yellow-300",
            )}
          />
        </div>
      )}
      {currentOrder && onClickLink && (
        <div className="p-3 border-t border-gray-100">
          <Button
            className="w-full text-base font-semibold"
            onClick={() => onClickLink(currentOrder)}
          >
            주문 상세 보기
          </Button>
        </div>
      )}
    </div>
  );
}
