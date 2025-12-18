import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { FileText, Users, Package, Shield } from "lucide-react";

interface Activity {
  id: string;
  type: "invoice" | "customer" | "product" | "warranty";
  description: string;
  timestamp: string;
}

interface ActivityFeedProps {
  activities: Activity[];
}

const icons = {
  invoice: FileText,
  customer: Users,
  product: Package,
  warranty: Shield,
};

const colors = {
  invoice: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  customer: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  product: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
  warranty: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
};

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No recent activity
          </p>
        ) : (
          activities.map((activity) => {
            const Icon = icons[activity.type];
            return (
              <div
                key={activity.id}
                className="flex items-start gap-3"
                data-testid={`activity-${activity.id}`}
              >
                <Avatar className="h-8 w-8">
                  <AvatarFallback className={colors[activity.type]}>
                    <Icon className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">{activity.description}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {activity.timestamp}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
