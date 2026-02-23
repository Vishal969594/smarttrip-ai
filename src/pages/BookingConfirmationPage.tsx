import { useState } from 'react';
import Shell from '../components/layout/Shell';
import Sidebar from '../components/layout/Sidebar';
import TopNavbar from '../components/layout/TopNavbar';
import FlightDetailsCard from '../components/flights/FlightDetailsCard';
import PriceBreakdownCard from '../components/flights/PriceBreakdownCard';
import BookingModal from '../components/flights/BookingModal';
import Button from '../components/ui/Button';
import StateBanner from '../components/ui/StateBanner';
import Spinner from '../components/ui/Spinner';
import { createBooking } from '../api/booking';
import type { FlightDetails, BookingResponse } from '../types/booking';

// In a real app, these would come from router state or previous step
const mockFlight: FlightDetails = {
  source: 'SFO',
  destination: 'JFK',
  departureDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  airline: 'Delta',
  cabinClass: 'Economy',
  flightNumber: 'DL1234'
};

const predictedPriceUsd = 428;
const bookingFeeUsd = 22;
const totalUsd = predictedPriceUsd + bookingFeeUsd;

export default function BookingConfirmationPage() {
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState<'loading' | 'success' | 'failure'>('loading');
  const [booking, setBooking] = useState<BookingResponse | null>(null);

  async function handlePay() {
    setError(null);
    setModalOpen(true);
    setModalStatus('loading');
    setBooking(null);

    try {
      const res = await createBooking({
        flight: mockFlight,
        predictedPriceUsd,
        bookingFeeUsd,
        totalUsd
      });
      setBooking(res);
      setModalStatus(res.status === 'confirmed' ? 'success' : 'failure');
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Booking failed';
      setError(message);
      setModalStatus('failure');
    }
  }

  function handleCloseModal() {
    setModalOpen(false);
    setModalStatus('loading');
  }

  return (
    <Shell
      sidebar={<Sidebar activeItem="intel" />}
      topbar={
        <TopNavbar
          title="Booking Confirmation"
          subtitle="Review your flight details and complete payment"
          userName="SmartTrip User"
          userEmail="user@smarttrip.ai"
          plan="Pro"
        />
      }
    >
      {error ? (
        <StateBanner tone="error" title="Booking failed" description={error} />
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <FlightDetailsCard flight={mockFlight} />
        <PriceBreakdownCard
          predictedPriceUsd={predictedPriceUsd}
          bookingFeeUsd={bookingFeeUsd}
          totalUsd={totalUsd}
        />
      </div>

      <div className="mt-8 flex justify-center">
        <Button
          variant="primary"
          onClick={handlePay}
          className="min-w-[200px]"
        >
          <span className="inline-flex items-center gap-2">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 10h18M7 15h1l4-4 4 4h1m-6-4h12a2 2 0 012 2v4a2 2 0 01-2 2H7a2 2 0 01-2-2v-4a2 2 0 012-2z"
              />
            </svg>
            Pay with Stripe (Test)
          </span>
        </Button>
      </div>

      <BookingModal
        open={modalOpen}
        onClose={handleCloseModal}
        status={modalStatus}
        booking={booking ?? undefined}
      />
    </Shell>
  );
}
