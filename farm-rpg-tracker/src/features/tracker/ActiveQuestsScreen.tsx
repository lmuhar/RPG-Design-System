import { sampleQuestlines } from './data';
import { QuestlineCard } from './QuestlineCard';

export function ActiveQuestsScreen() {
  return (
    <div className="grid grid-cols-2 gap-4 p-5">
      {sampleQuestlines.map((ql) => (
        <QuestlineCard key={ql.name} ql={ql} />
      ))}
    </div>
  );
}
