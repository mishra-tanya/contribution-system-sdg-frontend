import { Users } from 'lucide-react';
import Placeholder from './Placeholder';

export default function Community() {
  return (
    <Placeholder
      title="Student Community"
      description="Connect with fellow students, join SDG-focused groups, participate in discussions, and collaborate on projects. This will be the social hub of the platform."
      icon={Users}
      suggestedAction="The community features will include user profiles, discussion forums, project collaboration tools, and peer networking. Should I prioritize building this next?"
    />
  );
}
