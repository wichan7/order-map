"use client";

import type { Order } from "@/services/orders/types";

interface InfoWindowContentProps {
  order: Order;
}

const InfoItem: React.FC<{
  label: string;
  value: React.ReactNode;
  highlight?: boolean;
}> = ({ label, value, highlight = false }) => (
  <div className="flex justify-between items-start py-0.5 border-b border-gray-100 last:border-b-0">
    <span
      className={`${highlight ? "font-bold" : "font-medium"} text-gray-500 min-w-[60px] pr-2`}
    >
      {label}
    </span>
    <span
      className={`${highlight ? "font-bold" : ""} text-gray-800 text-right break-words`}
    >
      {value}
    </span>
  </div>
);

const openMessageComposer = (order: Order) => {
  const phone = order.phone?.replace(/[^\d+]/g, "");
  if (phone) {
    window.location.href = `sms:${phone}`;
  }
};

export default function InfoWindowContent({ order }: InfoWindowContentProps) {
  return (
    <>
      <div className="p-4 space-y-2">
        {order.quantity && (
          <InfoItem label="개수" value={order.quantity} highlight />
        )}
        {order.customer_price && (
          <InfoItem label="총액" value={order.customer_price} highlight />
        )}
        {order.customer_name && (
          <InfoItem label="이름" value={order.customer_name} />
        )}
        {order.phone && (
          <InfoItem
            label="전화번호"
            value={
              <button
                type="button"
                className="text-blue-600 underline underline-offset-2 hover:text-blue-800"
                onClick={() => openMessageComposer(order)}
              >
                {order.phone}
              </button>
            }
          />
        )}
        {order.delivery_day && (
          <InfoItem
            label="배송 요일"
            value={<span className="font-bold text-base">{order.delivery_day}</span>}
          />
        )}
        {order.address && <InfoItem label="주소" value={order.address} />}
        {order.address_detail && (
          <InfoItem label="상세 주소" value={order.address_detail} />
        )}
        {order.entrance_password && (
          <InfoItem label="현관 출입 번호" value={order.entrance_password} />
        )}
      </div>
      {order.memo && (
        <div className="px-4 pt-2 pb-4 border-t border-gray-100">
          <div className="text-gray-600 bg-gray-50 p-2 rounded max-h-20 overflow-y-auto whitespace-pre-wrap">
            {order.memo}
          </div>
        </div>
      )}
    </>
  );
}
