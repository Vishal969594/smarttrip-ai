import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import Shell from '../components/layout/Shell';
import Sidebar from '../components/layout/Sidebar';
import TopNavbar from '../components/layout/TopNavbar';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import StateBanner from '../components/ui/StateBanner';
import Spinner from '../components/ui/Spinner';
import TextField from '../components/ui/TextField';
import SelectField from '../components/ui/SelectField';
import ForecastLineChart from '../components/flights/ForecastLineChart';
import PredictionSummary from '../components/flights/PredictionSummary';
import { predictPrice, searchFlights } from '../api/flights';
import type { CabinClass, FlightSearchRequest, PredictPriceResponse } from '../types/flights';

const CABIN_OPTIONS: Array<{ value: CabinClass; label: string }> = [
  { value: 'Economy', label: 'Economy' },
  { value: 'Premium Economy', label: 'Premium Economy' },
  { value: 'Business', label: 'Business' },
  { value: 'First', label: 'First' }
];

const AIRLINE_OPTIONS = [
  { value: 'Any', label: 'Any airline' },
  { value: 'Delta', label: 'Delta' },
  { value: 'United', label: 'United' },
  { value: 'Emirates', label: 'Emirates' },
  { value: 'Lufthansa', label: 'Lufthansa' }
] as const;

type Airline = (typeof AIRLINE_OPTIONS)[number]['value'];

interface FlightSearchFormValues {
  source: string;
  destination: string;
  departureDate: string;
  airline: Airline;
  cabinClass: CabinClass;
}

function todayIso() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

export default function FlightSearchPage() {
  const [error, setError] = useState<string | null>(null);
  const [marketPriceUsd, setMarketPriceUsd] = useState<number | null>(null);
  const [prediction, setPrediction] = useState<PredictPriceResponse | null>(null);

  const form = useForm<FlightSearchFormValues>({
    defaultValues: {
      source: 'SFO',
      destination: 'JFK',
      departureDate: todayIso(),
      airline: 'Any',
      cabinClass: 'Economy'
    },
    mode: 'onTouched'
  });

  const airlineOptions = useMemo(
    () => AIRLINE_OPTIONS.map((o) => ({ value: o.value, label: o.label })),
    []
  );

  async function onSubmit(values: FlightSearchFormValues) {
    setError(null);
    setPrediction(null);
    setMarketPriceUsd(null);

    const searchPayload: FlightSearchRequest = {
      source: values.source.trim().toUpperCase(),
      destination: values.destination.trim().toUpperCase(),
      departureDate: values.departureDate,
      airline: values.airline === 'Any' ? '' : values.airline,
      cabinClass: values.cabinClass
    };

    try {
      const searchRes = await searchFlights(searchPayload);
      setMarketPriceUsd(searchRes.marketPriceUsd);

      const predictRes = await predictPrice({
        ...searchRes.route,
        marketPriceUsd: searchRes.marketPriceUsd
      });

      setPrediction(predictRes);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Flight search failed';
      setError(message);
    }
  }

  const submitting = form.formState.isSubmitting;

  return (
    <Shell
      sidebar={<Sidebar activeItem="intel" />}
      topbar={
        <TopNavbar
          title="Flight Search"
          subtitle="Search flights and get a 30-day AI price forecast"
          userName="SmartTrip User"
          userEmail="user@smarttrip.ai"
          plan="Pro"
        />
      }
    >
      {error ? (
        <StateBanner tone="error" title="Request failed" description={error} />
      ) : null}

      <GlassCard className="p-5">
        <form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={form.handleSubmit(onSubmit)}>
          <TextField
            label="Source"
            placeholder="SFO"
            autoComplete="off"
            error={form.formState.errors.source?.message}
            {...form.register('source', {
              required: 'Source is required',
              minLength: { value: 3, message: 'Use IATA code (e.g., SFO)' },
              maxLength: { value: 3, message: 'Use IATA code (e.g., SFO)' }
            })}
          />

          <TextField
            label="Destination"
            placeholder="JFK"
            autoComplete="off"
            error={form.formState.errors.destination?.message}
            {...form.register('destination', {
              required: 'Destination is required',
              minLength: { value: 3, message: 'Use IATA code (e.g., JFK)' },
              maxLength: { value: 3, message: 'Use IATA code (e.g., JFK)' }
            })}
          />

          <TextField
            label="Departure date"
            type="date"
            error={form.formState.errors.departureDate?.message}
            {...form.register('departureDate', {
              required: 'Departure date is required'
            })}
          />

          <SelectField
            label="Airline"
            error={form.formState.errors.airline?.message}
            options={airlineOptions}
            {...form.register('airline', { required: 'Airline is required' })}
          />

          <SelectField
            label="Class type"
            error={form.formState.errors.cabinClass?.message}
            options={CABIN_OPTIONS}
            {...form.register('cabinClass', { required: 'Class type is required' })}
          />

          <div className="flex items-end">
            <Button type="submit" variant="primary" disabled={submitting} className="w-full">
              <span className="inline-flex items-center justify-center gap-2">
                {submitting ? <Spinner size="sm" /> : null}
                {submitting ? 'Analyzing…' : 'Search & Predict'}
              </span>
            </Button>
          </div>
        </form>
      </GlassCard>

      {marketPriceUsd != null && prediction ? (
        <>
          <PredictionSummary
            marketPriceUsd={marketPriceUsd}
            predictedFuturePriceUsd={prediction.predictedFuturePriceUsd}
            recommendedBookingDate={prediction.recommendedBookingDate}
            confidence={prediction.confidence}
          />
          <ForecastLineChart data={prediction.forecast30d} />
        </>
      ) : null}
    </Shell>
  );
}
