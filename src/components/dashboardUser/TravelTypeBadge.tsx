import Badge from '../ui/Badge';
import type { TravelTypeCluster } from '../../types/userDashboard';

export interface TravelTypeBadgeProps {
  travelType: TravelTypeCluster;
}

function tone(cluster: TravelTypeCluster['cluster']) {
  if (cluster === 'Budget Explorer') return 'emerald';
  if (cluster === 'City Hopper') return 'slate';
  if (cluster === 'Luxury Planner') return 'amber';
  return 'rose';
}

export default function TravelTypeBadge({ travelType }: TravelTypeBadgeProps) {
  const label = `${travelType.cluster} · ${(travelType.confidence * 100).toFixed(0)}%`;
  return <Badge label={label} tone={tone(travelType.cluster)} />;
}
