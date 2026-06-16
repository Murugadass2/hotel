import React from 'react';

interface ReceiptData {
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  roomType: string;
  numRooms: number;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  totalTariff: number;
  advance: number;
  balanceDue: number;
  checkInTime: string;
  checkOutTime: string;
}

interface ReservationReceiptProps {
  data: ReceiptData;
}

const formatDate = (dateStr: string) => {
  if (!dateStr) return '--';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' });
};

const ReservationReceipt: React.FC<ReservationReceiptProps> = ({ data }) => {
  return (
    <div
      id="reservation-receipt"
      className="bg-white max-w-[720px] mx-auto shadow-2xl print:shadow-none font-sans text-gray-800 border border-gray-200"
      style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
    >
      {/* Header Bar */}
      <div className="bg-[#3d5166] text-white text-center py-5 px-6">
        <h1 className="text-2xl font-extrabold tracking-widest uppercase">Reservation Receipt</h1>
      </div>

      {/* Body */}
      <div className="px-10 pt-8 pb-6">

        {/* Dear Guest + Logo Row */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-base font-normal text-gray-700">
              Dear <span className="font-bold text-gray-900">{data.guestName || 'Guest'}</span> ,
            </p>
            {data.guestEmail && (
              <p className="text-xs text-gray-500 mt-1">{data.guestEmail}</p>
            )}
          </div>
          {/* Logo */}
          <div className="text-right flex flex-col items-end">
            <div className="flex items-center gap-2">
              <div>
                <p className="text-lg font-extrabold text-[#3d5166] leading-none">
                  Drizzle<span className="text-[#2a6049]">Drop</span>
                </p>
                <p className="text-lg font-extrabold text-[#3d5166] leading-none">INN</p>
                <p className="text-[8px] text-gray-400 italic">A place to find serenity</p>
              </div>
              {/* Tree icon as SVG */}
              <svg width="36" height="44" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 2 L4 20 L10 20 L6 32 L16 32 L16 42 L20 42 L20 32 L30 32 L26 20 L32 20 Z" fill="#2a6049"/>
                <path d="M18 8 L7 22 L12 22 L9 30 L16 30 L16 28 L20 28 L20 30 L27 30 L24 22 L29 22 Z" fill="#3a7a5c"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Thanks line */}
        <p className="text-sm text-gray-700 mb-4">
          Thanks for choosing <strong>DrizzleDrop Inn.</strong>
        </p>

        {/* Advance & Confirmation */}
        {data.advance > 0 && (
          <p className="text-[#d97706] font-bold text-sm mb-1">
            Received Rs.{data.advance.toLocaleString()}/- as advance
          </p>
        )}
        <h2 className="text-2xl font-extrabold text-[#2a4d3a] mb-5">
          Your booking is confirmed.
        </h2>

        {/* Guest Phone + Tariff Info */}
        <div className="mb-5 space-y-1">
          <div className="flex justify-between items-center border-b border-gray-100 pb-1">
            <span className="text-sm font-bold text-gray-800">Guest Phone No.:</span>
            <span className="text-sm text-gray-700">{data.guestPhone || '--'}</span>
          </div>
          <p className="text-sm font-bold text-gray-800 pt-1">
            Total Tariff: <span className="font-normal">Rs.{data.totalTariff.toLocaleString()}/-</span>
          </p>
          <p className="text-base font-extrabold text-blue-600">
            Balance Amount: Rs.{data.balanceDue.toLocaleString()}/-
          </p>
        </div>

        {/* Divider */}
        <hr className="border-gray-200 my-5" />

        {/* Room Type */}
        <div className="mb-5">
          <div className="flex items-start gap-6">
            <span className="text-sm font-bold text-gray-800 min-w-[120px]">Room Type:</span>
            <div>
              <p className="text-sm font-bold text-gray-900">{data.numRooms} x {data.roomType}</p>
              <p className="text-sm text-[#2a6049] font-semibold mt-0.5">Breakfast</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-200 my-5" />

        {/* Check-in / Check-out Dates */}
        <div className="mb-5 space-y-2">
          <div className="flex justify-between">
            <span className="text-sm font-bold text-gray-800">Check-In Date:</span>
            <span className="text-sm text-gray-700">{formatDate(data.checkIn)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm font-bold text-gray-800">Check-Out Date:</span>
            <span className="text-sm text-gray-700">{formatDate(data.checkOut)}</span>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-200 my-5" />

        {/* Guest Count */}
        <div className="mb-5 space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-gray-700">Total Number of Guests (Adults)</span>
            <span className="text-sm font-bold text-gray-900">{data.adults}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">
              Total Number of Guests <span className="text-xs">(Kids - Below 10 years)</span>
            </span>
            <span className="text-sm font-bold text-gray-900">{data.children}</span>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-200 my-5" />

        {/* Check-in / Check-out Times */}
        <div className="mb-6 space-y-1">
          <div className="flex gap-6">
            <span className="text-sm text-gray-700 min-w-[130px]">Check-in Time</span>
            <span className="text-sm font-semibold text-gray-800">{data.checkInTime || '12:00 Noon'}</span>
          </div>
          <div className="flex gap-6">
            <span className="text-sm text-gray-700 min-w-[130px]">Check-Out Time</span>
            <span className="text-sm font-semibold text-gray-800">{data.checkOutTime || '11:00 A.M'}</span>
          </div>
        </div>

        {/* Cancellation Policy */}
        <div className="text-center mb-6">
          <h4 className="text-sm font-extrabold text-red-600 underline uppercase tracking-wide mb-2">
            Cancellation Policy
          </h4>
          <p className="text-xs text-gray-600 leading-relaxed">
            The guest can cancel free of charge until 3 days before arrival.<br />
            Cancellations made within 3 days of arrival will be charged for the first night.<br />
            Refunds, if applicable, will be processed within 3 to 6 days
          </p>
        </div>

        {/* Hotel Contact Details */}
        <div className="bg-gray-50 rounded-lg px-6 py-5 text-center space-y-2 border border-gray-100">
          <p className="text-sm font-extrabold text-gray-800">Hotel Contact Details</p>
          <p className="text-xs font-bold text-gray-700">
            Landline: 0423 - 2440551, 0423 - 2440552
          </p>
          <p className="text-sm font-extrabold text-[#d97706]">
            Manager : 9150486153 / Anser : +91 7010396012
          </p>
          <p className="text-xs text-gray-600">E-Mail: stay@drizzledropinn.com</p>
          <p className="text-xs text-gray-600">website: www.drizzledropinn.com</p>
        </div>

      </div>

      {/* Footer */}
      <div className="bg-gray-100 text-center py-4 px-6 border-t border-gray-200">
        <p className="text-xs text-gray-500 font-medium">
          Thank you for choosing  Drizzledrop Inn Ooty
        </p>
        <p className="text-xs text-gray-400">We look forward to your stay.</p>
      </div>
    </div>
  );
};

export default ReservationReceipt;
export type { ReceiptData };
