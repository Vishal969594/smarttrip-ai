import { Check, X } from 'lucide-react';
import Modal from '../ui/Modal';
import type { BookingResponse } from '../../types/booking';

export interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  status: 'loading' | 'success' | 'failure';
  booking?: BookingResponse;
}

export default function BookingModal({ open, onClose, status, booking }: BookingModalProps) {
  const isSuccess = status === 'success';
  const isFailure = status === 'failure';
  const isLoading = status === 'loading';

  return (
    <Modal open={open} onClose={onClose} size="sm">
      <div className="text-center">
        {isLoading && (
          <div className="my-6">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/15 border-t-indigo-400/90" />
            <p className="mt-4 text-sm font-medium text-slate-300">Processing payment…</p>
          </div>
        )}

        {isSuccess && (
          <div className="my-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20">
              <Check className="h-6 w-6 text-green-400" />
            </div>
            <p className="mt-4 text-base font-semibold text-slate-50">Booking Confirmed!</p>
            <p className="mt-1 text-sm text-slate-300">
              Booking ID: <span className="font-mono text-indigo-300">{booking?.bookingId}</span>
            </p>
          </div>
        )}

        {isFailure && (
          <div className="my-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-500/20">
              <X className="h-6 w-6 text-red-400" />
            </div>
            <p className="mt-4 text-base font-semibold text-slate-50">Payment Failed</p>
            <p className="mt-1 text-sm text-slate-300">
              Something went wrong. Please try again or use a different payment method.
            </p>
          </div>
        )}

        {!isLoading && (
          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            {isSuccess ? 'View Booking' : 'Try Again'}
          </button>
        )}
      </div>
    </Modal>
  );
}
