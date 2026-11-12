'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import SubdomainNavbar from '@/components/subdomain-navbar';
import {
  cancelPublicExternalAppointment,
  getAvailableTimeSlots,
  getBookableDates,
  getPublicExternalAppointment,
  reschedulePublicExternalAppointment,
} from '@/lib/api';
import {
  formatLocalDateYmd,
  formatWallClockWhen,
  parseLocalYmd,
  slotLabelToWallClockDateTime,
  wallClockDateYmd,
} from '@/lib/wall-clock';

function monthBounds(month: Date): { from: string; to: string } {
  const start = new Date(month.getFullYear(), month.getMonth(), 1);
  const end = new Date(month.getFullYear(), month.getMonth() + 1, 0);
  return {
    from: formatLocalDateYmd(start),
    to: formatLocalDateYmd(end),
  };
}

type ExternalAppointment = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  dateTime: string;
  status: string;
  price: number | string;
  depositAmount?: number | string | null;
  remainingBalance?: number | string | null;
  depositPaid?: boolean;
  stylistName?: string | null;
  clientNoPreference?: boolean;
  servicesData?: Array<{
    serviceId: string;
    serviceName: string;
    price: number;
    addOns?: Array<{ title: string; price: number }>;
  }>;
  marketplace?: {
    id: string;
    businessName?: string;
    address?: string;
    customLink?: string;
  };
};

function money(n: number | string | null | undefined): string {
  return `$${Number(n || 0).toFixed(2)}`;
}

export default function ManageAppointmentPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const subdomain = params.subdomain as string;
  const appointmentId = params.id as string;
  const action = (searchParams.get('action') || '').toLowerCase();

  const [appointment, setAppointment] = useState<ExternalAppointment | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [emailConfirm, setEmailConfirm] = useState('');
  const [showReschedule, setShowReschedule] = useState(action === 'reschedule');
  const [showCancel, setShowCancel] = useState(action === 'cancel');
  const [dateYmd, setDateYmd] = useState('');
  const [slots, setSlots] = useState<string[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [bookableDates, setBookableDates] = useState<Set<string>>(new Set());
  const [loadingDates, setLoadingDates] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const data = await getPublicExternalAppointment(appointmentId);
        if (cancelled) return;
        setAppointment(data);
        setEmailConfirm(data.email || '');
        const ymd = wallClockDateYmd(data.dateTime);
        if (ymd) {
          setDateYmd(ymd);
          const d = parseLocalYmd(ymd);
          setCurrentMonth(new Date(d.getFullYear(), d.getMonth(), 1));
        }
      } catch (e: any) {
        if (!cancelled) setError(e?.message || 'Appointment not found');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [appointmentId]);

  const serviceId = appointment?.servicesData?.[0]?.serviceId;
  const marketplaceId = appointment?.marketplace?.id;

  // Same bookable-date source as custom booking calendar.
  useEffect(() => {
    if (!showReschedule || !marketplaceId) return;
    let cancelled = false;
    (async () => {
      try {
        setLoadingDates(true);
        const { from, to } = monthBounds(currentMonth);
        const dates = await getBookableDates(marketplaceId, from, to);
        if (!cancelled) setBookableDates(new Set(dates));
      } catch {
        if (!cancelled) setBookableDates(new Set());
      } finally {
        if (!cancelled) setLoadingDates(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [showReschedule, marketplaceId, currentMonth]);

  useEffect(() => {
    if (!showReschedule || !marketplaceId || !serviceId || !dateYmd) return;

    // Only gate against the current month's bookable set (month nav replaces that set).
    const selected = parseLocalYmd(dateYmd);
    const selectedInViewedMonth =
      selected.getFullYear() === currentMonth.getFullYear() &&
      selected.getMonth() === currentMonth.getMonth();
    if (
      selectedInViewedMonth &&
      !loadingDates &&
      bookableDates.size > 0 &&
      !bookableDates.has(dateYmd)
    ) {
      setSlots([]);
      setSelectedSlot(null);
      setDateYmd('');
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        setLoadingSlots(true);
        const list = await getAvailableTimeSlots(
          marketplaceId,
          serviceId,
          dateYmd
        );
        if (!cancelled) {
          setSlots(Array.isArray(list) ? list : []);
          setSelectedSlot(null);
        }
      } catch {
        if (!cancelled) {
          setSlots([]);
          setSelectedSlot(null);
        }
      } finally {
        if (!cancelled) setLoadingSlots(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [
    showReschedule,
    marketplaceId,
    serviceId,
    dateYmd,
    bookableDates,
    currentMonth,
    loadingDates,
  ]);

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const days = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDayOfWeek = firstDay.getDay();
    const result: (Date | null)[] = [];
    for (let i = 0; i < startingDayOfWeek; i++) result.push(null);
    for (let day = 1; day <= lastDay.getDate(); day++) {
      result.push(new Date(year, month, day));
    }
    return result;
  }, [currentMonth]);

  const monthLabel = currentMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const canGoPrevMonth = (() => {
    const prev = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() - 1,
      1
    );
    const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    return prev >= thisMonth;
  })();

  const servicesLabel = useMemo(() => {
    if (!appointment?.servicesData?.length) return 'Service';
    return appointment.servicesData.map((s) => s.serviceName).join(', ');
  }, [appointment]);

  const addOnsLabel = useMemo(() => {
    if (!appointment?.servicesData?.length) return null;
    const names = appointment.servicesData.flatMap((s) =>
      (s.addOns || []).map((a) => a.title)
    );
    return names.length ? names.join(', ') : null;
  }, [appointment]);

  const total = Number(appointment?.price || 0);
  const deposit = appointment?.depositPaid
    ? Number(appointment?.depositAmount || 0)
    : 0;
  const due =
    appointment?.remainingBalance != null
      ? Number(appointment.remainingBalance)
      : Math.max(total - deposit, 0);

  async function onCancel() {
    if (!appointment) return;
    try {
      setBusy(true);
      setMessage(null);
      const updated = await cancelPublicExternalAppointment(
        appointment.id,
        emailConfirm.trim()
      );
      setAppointment({ ...appointment, ...updated });
      setShowCancel(false);
      setMessage('Your appointment has been canceled.');
    } catch (e: any) {
      setMessage(e?.message || 'Failed to cancel');
    } finally {
      setBusy(false);
    }
  }

  async function onReschedule() {
    if (!appointment || !selectedSlot || !dateYmd) return;
    try {
      setBusy(true);
      setMessage(null);
      const iso = slotLabelToWallClockDateTime(dateYmd, selectedSlot);
      const updated = await reschedulePublicExternalAppointment(
        appointment.id,
        emailConfirm.trim(),
        iso
      );
      setAppointment({ ...appointment, ...updated });
      setShowReschedule(false);
      setMessage('Your appointment has been rescheduled.');
    } catch (e: any) {
      setMessage(e?.message || 'Failed to reschedule');
    } finally {
      setBusy(false);
    }
  }

  const businessName = appointment?.marketplace?.businessName || subdomain;
  const isCanceled = (appointment?.status || '').toLowerCase() === 'canceled';

  return (
    <div className="min-h-screen bg-[#F2F2F2] flex flex-col">
      <SubdomainNavbar businessName={businessName} />

      <div className="flex-1 flex justify-center px-4 py-10">
        <div className="w-full max-w-[560px] bg-white rounded-2xl shadow-sm p-6 sm:p-8">
          {loading && (
            <p className="text-center text-gray-500">Loading appointment…</p>
          )}
          {error && (
            <p className="text-center text-red-600">{error}</p>
          )}

          {!loading && !error && appointment && (
            <>
              <div className="text-center">
                <div className="font-serif text-lg font-bold text-gray-900">
                  {businessName}
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
                  {isCanceled
                    ? 'Appointment canceled'
                    : `You're booked, ${appointment.firstName || 'there'}!`}
                </h1>
              </div>

              <div className="mt-5 rounded-xl bg-[#E8F1F9] px-4 py-4 text-center">
                <div className="text-[15px] font-bold text-[#3B629B]">
                  {formatWallClockWhen(appointment.dateTime)}
                </div>
                {appointment.marketplace?.address ? (
                  <div className="text-sm text-[#5B82C2] mt-1">
                    {appointment.marketplace.address}
                  </div>
                ) : null}
              </div>

              <div className="mt-4 divide-y divide-gray-200">
                <div className="flex justify-between gap-4 py-3 text-sm">
                  <span className="text-gray-500">Services</span>
                  <span className="font-bold text-right text-gray-900">
                    {servicesLabel}
                  </span>
                </div>
                {addOnsLabel ? (
                  <div className="flex justify-between gap-4 py-3 text-sm">
                    <span className="text-gray-500">Add-on</span>
                    <span className="font-bold text-right text-gray-900">
                      {addOnsLabel}
                    </span>
                  </div>
                ) : null}
                <div className="flex justify-between gap-4 py-3 text-sm">
                  <span className="text-gray-500">Stylist</span>
                  <span className="font-bold text-right text-gray-900">
                    {appointment.stylistName ||
                      (appointment.clientNoPreference
                        ? 'No preference'
                        : '—')}
                  </span>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-gray-100 px-4 py-3 text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-500">Total Price</span>
                  <span className="font-semibold">{money(total)}</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-500">Deposit Paid</span>
                  <span className="font-semibold">– {money(deposit)}</span>
                </div>
                <div className="flex justify-between font-bold text-[15px] pt-1">
                  <span>Amount Due at Appointment</span>
                  <span>{money(due)}</span>
                </div>
              </div>

              {message ? (
                <p className="mt-4 text-center text-sm text-[#3B629B]">
                  {message}
                </p>
              ) : null}

              {!isCanceled && (
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowReschedule(true);
                      setShowCancel(false);
                    }}
                    className="rounded-[10px] bg-[#759CC9] text-white font-bold text-sm py-3"
                  >
                    Reschedule
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCancel(true);
                      setShowReschedule(false);
                    }}
                    className="rounded-[10px] bg-white text-red-600 font-bold text-sm py-3 border border-red-200"
                  >
                    Cancel
                  </button>
                </div>
              )}

              {(showReschedule || showCancel) && !isCanceled && (
                <div className="mt-5 rounded-xl border border-gray-200 p-4 space-y-3">
                  <label className="block text-sm text-gray-600">
                    Confirm email on this booking
                    <input
                      type="email"
                      value={emailConfirm}
                      onChange={(e) => setEmailConfirm(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900"
                    />
                  </label>

                  {showReschedule && (
                    <>
                      <div>
                        <div className="text-sm text-gray-600 mb-3">
                          New date
                        </div>
                        <div className="flex items-center justify-between mb-3">
                          <button
                            type="button"
                            onClick={() =>
                              canGoPrevMonth &&
                              setCurrentMonth(
                                new Date(
                                  currentMonth.getFullYear(),
                                  currentMonth.getMonth() - 1,
                                  1
                                )
                              )
                            }
                            disabled={!canGoPrevMonth}
                            className={`p-2 rounded-full ${
                              canGoPrevMonth
                                ? 'hover:bg-gray-100 text-gray-800'
                                : 'text-gray-300 cursor-not-allowed'
                            }`}
                            aria-label="Previous month"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 19l-7-7 7-7"
                              />
                            </svg>
                          </button>
                          <h3 className="text-sm font-semibold text-gray-900">
                            {monthLabel}
                          </h3>
                          <button
                            type="button"
                            onClick={() =>
                              setCurrentMonth(
                                new Date(
                                  currentMonth.getFullYear(),
                                  currentMonth.getMonth() + 1,
                                  1
                                )
                              )
                            }
                            className="p-2 rounded-full hover:bg-gray-100 text-gray-800"
                            aria-label="Next month"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </button>
                        </div>

                        <div className="grid grid-cols-7 gap-1 mb-1">
                          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                            <div
                              key={`${day}-${i}`}
                              className="text-center text-xs font-medium text-gray-400 py-1"
                            >
                              {day}
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-7 gap-1">
                          {days.map((date, index) => {
                            if (!date) {
                              return (
                                <div key={`empty-${index}`} className="h-9" />
                              );
                            }
                            const ymd = formatLocalDateYmd(date);
                            const isPast = date < today;
                            const isBookable =
                              bookableDates.has(ymd) && !isPast;
                            const isSelected = dateYmd === ymd;
                            return (
                              <button
                                key={ymd}
                                type="button"
                                disabled={!isBookable}
                                onClick={() => {
                                  if (!isBookable) return;
                                  setDateYmd(ymd);
                                  setSelectedSlot(null);
                                  setSlots([]);
                                }}
                                className={`h-9 w-9 mx-auto rounded-full flex items-center justify-center text-sm transition-colors ${
                                  isSelected
                                    ? 'bg-[#759CC9] text-white font-semibold'
                                    : isBookable
                                      ? 'border border-[#759CC9] text-gray-900 font-medium hover:bg-[#E8F1F9]'
                                      : 'text-gray-300 cursor-not-allowed'
                                }`}
                              >
                                {date.getDate()}
                              </button>
                            );
                          })}
                        </div>

                        {loadingDates ? (
                          <p className="text-center text-xs text-gray-400 mt-3">
                            Loading available dates…
                          </p>
                        ) : bookableDates.size === 0 ? (
                          <p className="text-center text-xs text-gray-400 mt-3">
                            No available dates this month.
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <div className="text-sm text-gray-600 mb-2">
                          Available times
                        </div>
                        {!dateYmd ? (
                          <p className="text-sm text-gray-400">
                            Choose an available date above.
                          </p>
                        ) : loadingSlots ? (
                          <p className="text-sm text-gray-400">Loading…</p>
                        ) : slots.length === 0 ? (
                          <p className="text-sm text-gray-400">
                            No slots for this date.
                          </p>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {slots.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setSelectedSlot(slot)}
                                className={`px-3 py-1.5 rounded-lg text-sm border ${
                                  selectedSlot === slot
                                    ? 'bg-[#759CC9] text-white border-[#759CC9]'
                                    : 'bg-white text-gray-800 border-gray-300'
                                }`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        disabled={
                          busy ||
                          !selectedSlot ||
                          !dateYmd ||
                          !emailConfirm.trim()
                        }
                        onClick={onReschedule}
                        className="w-full rounded-[10px] bg-[#759CC9] text-white font-bold text-sm py-3 disabled:opacity-50"
                      >
                        {busy ? 'Saving…' : 'Confirm new time'}
                      </button>
                    </>
                  )}

                  {showCancel && (
                    <button
                      type="button"
                      disabled={busy || !emailConfirm.trim()}
                      onClick={onCancel}
                      className="w-full rounded-[10px] bg-white text-red-600 font-bold text-sm py-3 border border-red-200 disabled:opacity-50"
                    >
                      {busy ? 'Canceling…' : 'Confirm cancellation'}
                    </button>
                  )}
                </div>
              )}

              <p className="mt-8 text-center text-xs text-gray-400">
                Powered by <strong className="text-gray-500">Booqly</strong>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
