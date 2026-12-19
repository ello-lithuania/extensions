import { List } from "@raycast/api";
import { fold, relativeLabel, upcomingDays } from "./lib/data";
import { NameActions } from "./lib/ui";

export default function Command() {
  const days = upcomingDays(8);
  return (
    <List searchBarPlaceholder="Filter by name or date">
      <List.Section title="Today and next 7 days (Vilnius time)">
        {days.map((day, i) => (
          <List.Item
            key={day.key}
            title={relativeLabel(i, day)}
            subtitle={day.label}
            keywords={[day.label, ...day.names.flatMap((n) => [n, fold(n)])]}
            accessories={[{ text: day.names.join(", ") }]}
            actions={<NameActions names={day.names} extra={day.label} />}
          />
        ))}
      </List.Section>
    </List>
  );
}
