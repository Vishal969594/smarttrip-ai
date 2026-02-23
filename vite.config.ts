import { defineConfig } from 'vite';
import type { ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import type { NextFunction } from 'connect';
import type { IncomingMessage, ServerResponse } from 'http';

function readJson(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk: any) => {
      body += typeof chunk === 'string' ? chunk : chunk?.toString?.() ?? String(chunk);
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'smarttrip-ai-api-mock',
      configureServer(server: ViteDevServer) {
        server.middlewares.use((req: IncomingMessage, res: ServerResponse, next: NextFunction) => {
          if (!req.url) return next();

          if (req.method === 'GET' && req.url.startsWith('/api/dashboard')) {
            const body = {
              summary: {
                activeTrips: 3,
                upcomingTrips: 5,
                savedDestinations: 18,
                avgDealScore: 8.6
              },
              tripsOverTime: [
                { date: '2026-02-05', trips: 1 },
                { date: '2026-02-08', trips: 2 },
                { date: '2026-02-12', trips: 3 },
                { date: '2026-02-16', trips: 2 },
                { date: '2026-02-19', trips: 4 },
                { date: '2026-02-23', trips: 5 }
              ],
              spendBreakdown: [
                { category: 'Flights', valueUsd: 1850 },
                { category: 'Stay', valueUsd: 2320 },
                { category: 'Food', valueUsd: 820 },
                { category: 'Local Travel', valueUsd: 410 },
                { category: 'Activities', valueUsd: 690 },
                { category: 'Other', valueUsd: 240 }
              ],
              topInsights: [
                {
                  id: 'ins_1',
                  destination: 'Tokyo, Japan',
                  startDate: '2026-04-08',
                  endDate: '2026-04-16',
                  confidence: 0.92,
                  estBudgetUsd: 3450,
                  riskLevel: 'low'
                },
                {
                  id: 'ins_2',
                  destination: 'Lisbon, Portugal',
                  startDate: '2026-03-14',
                  endDate: '2026-03-20',
                  confidence: 0.86,
                  estBudgetUsd: 2140,
                  riskLevel: 'low'
                },
                {
                  id: 'ins_3',
                  destination: 'Bali, Indonesia',
                  startDate: '2026-06-03',
                  endDate: '2026-06-12',
                  confidence: 0.79,
                  estBudgetUsd: 2680,
                  riskLevel: 'medium'
                },
                {
                  id: 'ins_4',
                  destination: 'Reykjavík, Iceland',
                  startDate: '2026-10-05',
                  endDate: '2026-10-11',
                  confidence: 0.73,
                  estBudgetUsd: 3890,
                  riskLevel: 'high'
                }
              ]
            };

            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(body));
            return;
          }

          if (req.method === 'GET' && req.url.startsWith('/api/user/dashboard')) {
            const body = {
              user: {
                id: 'u_1',
                name: 'SmartTrip User',
                email: 'user@smarttrip.ai',
                plan: 'Pro'
              },
              travelType: {
                cluster: 'City Hopper',
                confidence: 0.84
              },
              kpis: [
                {
                  key: 'activeTrips',
                  label: 'Active Trips',
                  value: '3',
                  deltaLabel: '+1 this month'
                },
                {
                  key: 'avgFlightPrice',
                  label: 'Avg Flight Price',
                  value: '$428',
                  deltaLabel: '-6% WoW'
                },
                {
                  key: 'predictedSavings',
                  label: 'Predicted Savings',
                  value: '$312',
                  deltaLabel: 'Next 14 days'
                },
                {
                  key: 'riskScore',
                  label: 'Risk Score',
                  value: 'Low',
                  deltaLabel: 'Stable'
                }
              ],
              priceTrend: [
                { date: '2026-02-17', predictedUsd: 470, actualUsd: 495 },
                { date: '2026-02-18', predictedUsd: 455, actualUsd: 472 },
                { date: '2026-02-19', predictedUsd: 448, actualUsd: 451 },
                { date: '2026-02-20', predictedUsd: 438, actualUsd: 440 },
                { date: '2026-02-21', predictedUsd: 430 },
                { date: '2026-02-22', predictedUsd: 424 },
                { date: '2026-02-23', predictedUsd: 418 }
              ],
              demandAnalysis: [
                { market: 'NYC', demandIndex: 78 },
                { market: 'LON', demandIndex: 71 },
                { market: 'DXB', demandIndex: 65 },
                { market: 'SIN', demandIndex: 59 },
                { market: 'TYO', demandIndex: 76 }
              ],
              upcomingTrips: [
                {
                  id: 't_1',
                  destination: 'London, UK',
                  startDate: '2026-03-18',
                  endDate: '2026-03-24',
                  status: 'Monitoring',
                  estBudgetUsd: 2100
                },
                {
                  id: 't_2',
                  destination: 'New York, USA',
                  startDate: '2026-04-10',
                  endDate: '2026-04-14',
                  status: 'Booked',
                  estBudgetUsd: 1780
                },
                {
                  id: 't_3',
                  destination: 'Tokyo, Japan',
                  startDate: '2026-05-06',
                  endDate: '2026-05-15',
                  status: 'Draft',
                  estBudgetUsd: 3450
                }
              ]
            };

            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(body));
            return;
          }

          if (req.method === 'POST' && req.url.startsWith('/api/auth/login')) {
            readJson(req)
              .then((payload) => {
                const p = payload as { email?: string; password?: string };
                if (!p.email || !p.password) {
                  res.statusCode = 400;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ message: 'Email and password are required' }));
                  return;
                }

                if (p.password === 'wrong') {
                  res.statusCode = 401;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ message: 'Invalid credentials' }));
                  return;
                }

                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(
                  JSON.stringify({
                    token: 'dummy.jwt.token',
                    user: { id: 'u_1', email: p.email, name: 'SmartTrip User' }
                  })
                );
              })
              .catch((err: unknown) => {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                const message = err instanceof Error ? err.message : 'Bad request';
                res.end(JSON.stringify({ message }));
              });
            return;
          }

          if (req.method === 'POST' && req.url.startsWith('/api/auth/register')) {
            readJson(req)
              .then((payload) => {
                const p = payload as { name?: string; email?: string; password?: string };
                if (!p.name || !p.email || !p.password) {
                  res.statusCode = 400;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ message: 'Name, email, and password are required' }));
                  return;
                }

                if (p.email.toLowerCase().includes('taken')) {
                  res.statusCode = 409;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ message: 'Email already registered' }));
                  return;
                }

                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(
                  JSON.stringify({
                    token: 'dummy.jwt.token',
                    user: { id: 'u_2', email: p.email, name: p.name }
                  })
                );
              })
              .catch((err: unknown) => {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                const message = err instanceof Error ? err.message : 'Bad request';
                res.end(JSON.stringify({ message }));
              });
            return;
          }

          if (req.method === 'POST' && req.url.startsWith('/api/flights/search')) {
            readJson(req)
              .then((payload) => {
                const p = payload as {
                  source?: string;
                  destination?: string;
                  departureDate?: string;
                  airline?: string;
                  cabinClass?: string;
                };

                if (!p.source || !p.destination || !p.departureDate || !p.cabinClass) {
                  res.statusCode = 400;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ message: 'Missing required fields' }));
                  return;
                }

                const base = 420;
                const cabinBoost =
                  p.cabinClass === 'First'
                    ? 900
                    : p.cabinClass === 'Business'
                      ? 520
                      : p.cabinClass === 'Premium Economy'
                        ? 180
                        : 0;
                const airlineBoost = p.airline ? 35 : 0;
                const routeBoost = p.destination === 'JFK' ? 40 : p.destination === 'LHR' ? 120 : 0;
                const noise = Math.round((Math.sin(Date.now() / 500000) + 1) * 18);
                const marketPriceUsd = base + cabinBoost + airlineBoost + routeBoost + noise;

                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(
                  JSON.stringify({
                    marketPriceUsd,
                    currency: 'USD',
                    route: {
                      source: String(p.source).toUpperCase(),
                      destination: String(p.destination).toUpperCase(),
                      airline: p.airline ?? '',
                      cabinClass: p.cabinClass,
                      departureDate: p.departureDate
                    }
                  })
                );
              })
              .catch((err: unknown) => {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                const message = err instanceof Error ? err.message : 'Bad request';
                res.end(JSON.stringify({ message }));
              });
            return;
          }

          if (req.method === 'POST' && req.url.startsWith('/api/predict-price')) {
            readJson(req)
              .then((payload) => {
                const p = payload as { marketPriceUsd?: number; departureDate?: string };
                if (p.marketPriceUsd == null || !p.departureDate) {
                  res.statusCode = 400;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ message: 'marketPriceUsd and departureDate are required' }));
                  return;
                }

                const marketPriceUsd = p.marketPriceUsd;

                const start = new Date();
                const forecast30d = Array.from({ length: 30 }, (_, i) => {
                  const d = new Date(start);
                  d.setDate(d.getDate() + i);
                  const t = i / 29;
                  const drift = -28 * t;
                  const seasonality = 16 * Math.sin((i / 30) * Math.PI * 2);
                  const jitter = 6 * Math.sin(i * 1.7);
                  const priceUsd = Math.max(120, Math.round(marketPriceUsd + drift + seasonality + jitter));
                  return { date: d.toISOString().slice(0, 10), priceUsd };
                });

                const minPoint = forecast30d.reduce(
                  (acc, cur) => (cur.priceUsd < acc.priceUsd ? cur : acc),
                  forecast30d[0]
                );

                const predictedFuturePriceUsd = forecast30d[Math.min(14, forecast30d.length - 1)]!.priceUsd;
                const confidence = 0.82;

                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(
                  JSON.stringify({
                    predictedFuturePriceUsd,
                    recommendedBookingDate: minPoint.date,
                    confidence,
                    forecast30d
                  })
                );
              })
              .catch((err: unknown) => {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                const message = err instanceof Error ? err.message : 'Bad request';
                res.end(JSON.stringify({ message }));
              });
            return;
          }

          next();
        });
      }
    }
  ],
  server: {
    port: 5173,
    strictPort: true
  }
});
