interface Props {
  events: any[];
}

export default function Timeline({ events }: Props) {
  return (
    <ul className="space-y-2">
      {events.map((e) => (
        <li key={e.id} className="text-sm">
          <span className="font-mono text-gray-500 mr-2">
            {new Date(e.created_at).toLocaleString()}
          </span>
          {e.type}
        </li>
      ))}
    </ul>
  );
}
