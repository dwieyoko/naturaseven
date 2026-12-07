"use client";

import { Award, Crown, Gem, TrendingUp, UserPlus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  LEADERBOARD_SNAPSHOT,
  type LeaderboardTabKey,
} from "@/data/natura-seven";

const TABS: ReadonlyArray<{
  key: LeaderboardTabKey;
  label: string;
  kind: "count" | "joined";
  unitLabel: string;
  icon: typeof Crown;
}> = [
  {
    key: "top-sponsors",
    label: "Top Sponsor",
    kind: "count",
    unitLabel: "Sponsor",
    icon: Crown,
  },
  {
    key: "top-titik",
    label: "Top Titik",
    kind: "count",
    unitLabel: "Titik",
    icon: Award,
  },
  {
    key: "top-tutup-poin",
    label: "Top Tutup Poin",
    kind: "count",
    unitLabel: "Poin",
    icon: TrendingUp,
  },
  {
    key: "new-members",
    label: "Mitra Baru",
    kind: "joined",
    unitLabel: "Bergabung",
    icon: UserPlus,
  },
  {
    key: "new-vip-members",
    label: "VIP Baru",
    kind: "joined",
    unitLabel: "Aktivasi VIP",
    icon: Gem,
  },
];

function formatJoinedDate(iso?: string): string {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "—";
  }
}

export function LeaderboardTabs() {
  return (
    <Tabs defaultValue="top-sponsors" className="w-full">
      <TabsList className="h-auto w-full flex-wrap justify-start gap-1.5 p-2 sm:w-fit">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <TabsTrigger key={tab.key} value={tab.key}>
              <Icon className="size-3.5" />
              {tab.label}
            </TabsTrigger>
          );
        })}
      </TabsList>

      {TABS.map((tab) => {
        const rows = LEADERBOARD_SNAPSHOT[tab.key];
        return (
          <TabsContent key={tab.key} value={tab.key} className="mt-4">
            <Card>
              <CardContent className="p-0">
                {rows.length === 0 ? (
                  <div className="p-10 text-center">
                    <p className="text-base font-bold text-foreground">
                      Belum ada data untuk kategori {tab.label}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Data peringkat diperbarui secara berkala sesuai aktivitas
                      mitra di sistem Natura Seven.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-border/70">
                    {rows.map((row) => (
                      <div
                        key={`${tab.key}-${row.rank}-${row.member_id}`}
                        className="flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-white/45"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <span
                            className={
                              row.rank <= 3
                                ? "flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-primary text-xs font-extrabold text-primary-foreground"
                                : "flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-secondary text-xs font-bold text-foreground"
                            }
                          >
                            {row.rank}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-foreground">
                              {row.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              ID Mitra #{row.member_id}
                            </p>
                          </div>
                        </div>

                        {tab.kind === "count" ? (
                          <Badge variant="mint" className="tabular-nums">
                            {row.count ?? 0} {tab.unitLabel}
                          </Badge>
                        ) : (
                          <span className="shrink-0 text-xs font-semibold text-muted-foreground">
                            {formatJoinedDate(row.joined_at)}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
